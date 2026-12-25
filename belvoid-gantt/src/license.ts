// Shared by the resolver and the Custom UI. Billing itself is Atlassian's job; the app only asks whether it is paid.

/** `active` replaced `isActive` in 2026; older contexts carry only the old name. */
export interface License {
  active?: boolean;
  isActive?: boolean;
}

/**
 * True only when Atlassian says that the subscription or trial is over. A missing license is not that: development
 * installs have none, and Jira also leaves it out for paying users who are in a guest group (ECO-1731).
 */
export function isLapsed(license: License | null | undefined): boolean {
  return (license?.active ?? license?.isActive) === false;
}
