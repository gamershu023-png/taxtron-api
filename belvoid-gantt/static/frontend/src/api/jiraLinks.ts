import type { DepType, DependencyEdge } from '../engine/types';
import { jira } from './jiraClient';

export interface LinkType {
  id: string;
  name: string;
  inward: string;
  outward: string;
}

export interface RawIssueLink {
  id: string;
  type: LinkType;
  /** Present when the other issue is the source: "is blocked by" the inward issue. */
  inwardIssue?: { key: string };
  /** Present when the other issue is the destination: "blocks" the outward issue. */
  outwardIssue?: { key: string };
}

export async function loadLinkTypes(): Promise<LinkType[]> {
  return (await jira<{ issueLinkTypes: LinkType[] }>('GET', '/rest/api/3/issueLinkType')).issueLinkTypes;
}

/** Jira creates "Blocks" with this id on every site; admins and translations only rename it. */
const DEFAULT_BLOCKS_ID = '10000';

/** The site's "Blocks" type, whatever its language. */
export function findBlocksType(types: readonly LinkType[], configuredName: string | null): LinkType | null {
  return (
    types.find((type) => type.name === configuredName) ??
    types.find((type) => /^blocks?$/i.test(type.name) || /^blocks$/i.test(type.outward)) ??
    types.find((type) => type.id === DEFAULT_BLOCKS_ID) ??
    null
  );
}

/**
 * Jira has no field for the dependency type. Sites that need more than finish-to-start have link
 * types named after them ("Start to Start", "Finish-to-Finish [FF]"...); those are understood too.
 */
export function dependencyTypeOf(type: LinkType, blocks: LinkType | null): DepType | null {
  if (type.id === blocks?.id) return 'FS';
  const words = /\b(finish|start)\w*[\s-]*(?:to[\s-]*)?(finish|start)/i.exec(type.name);
  if (words) return `${words[1]![0]!.toUpperCase()}${words[2]![0]!.toUpperCase()}` as DepType;
  return (/\b(FS|SS|FF|SF)\b/.exec(type.name)?.[1] as DepType | undefined) ?? null;
}

/** Dependencies seen from one issue. Both ends report the same link, so callers dedupe by linkId. */
export function toEdges(issueKey: string, links: readonly RawIssueLink[], blocks: LinkType | null): DependencyEdge[] {
  return links.flatMap((link) => {
    const type = dependencyTypeOf(link.type, blocks);
    const other = link.outwardIssue?.key ?? link.inwardIssue?.key;
    if (!type || !other) return [];
    const [fromKey, toKey] = link.outwardIssue ? [issueKey, other] : [other, issueKey];
    return [{ linkId: link.id, fromKey, toKey, type, lagWorkDays: 0 }];
  });
}

/** Creates "fromKey blocks toKey" and returns it as Jira stored it. */
export async function createLink(fromKey: string, toKey: string, blocks: LinkType): Promise<DependencyEdge> {
  await jira('POST', '/rest/api/3/issueLink', {
    type: { name: blocks.name },
    inwardIssue: { key: fromKey },
    outwardIssue: { key: toKey },
  });
  // The answer has no body, and the id is needed to remove the link again.
  const issue = await jira<{ fields: { issuelinks: RawIssueLink[] } }>(
    'GET',
    `/rest/api/3/issue/${encodeURIComponent(fromKey)}?fields=issuelinks`,
  );
  const created = toEdges(fromKey, issue.fields.issuelinks, blocks).find(
    (edge) => edge.fromKey === fromKey && edge.toKey === toKey,
  );
  if (!created) throw new Error('Jira did not return the new link. Reload to see the current links.');
  return created;
}

export async function deleteLink(linkId: string): Promise<void> {
  await jira('DELETE', `/rest/api/3/issueLink/${encodeURIComponent(linkId)}`);
}
