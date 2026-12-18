// Forge entry points (manifest: index.resolverHandler, index.eventDispatcher, index.retentionJob).
import Resolver from '@forge/resolver';
import { resolvers } from './handlers/adminResolvers';

export { eventDispatcher } from './handlers/eventDispatcher';
export { retentionJob } from './handlers/retentionJob';

const resolver = new Resolver();
for (const [name, fn] of Object.entries(resolvers)) resolver.define(name, fn);

export const resolverHandler = resolver.getDefinitions();
