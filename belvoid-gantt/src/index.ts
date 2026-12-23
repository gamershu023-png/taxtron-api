// Forge resolver. KVS persistence only: every Jira REST call runs in the Custom UI through
// @forge/bridge requestJira (CLAUDE.md, invariants 4 and 5).
import Resolver from '@forge/resolver';
import * as store from './kvs';
import type { KvsApi, KvsResponse } from './types';
import { KvsError, MAX_NAME_LENGTH, asConfigId, asObject, asSavedView, asSiteConfig, asText, asTuples } from './validate';

type Handlers = { [K in keyof KvsApi]: (payload: unknown) => Promise<KvsApi[K]['result']> };

const viewIdOf = (payload: unknown) => asConfigId(asObject(payload, 'payload', ['viewId']).viewId, 'viewId');

const handlers: Handlers = {
  'config.get': () => store.getConfig(),
  'config.set': (payload) => store.setConfig(asSiteConfig(asObject(payload, 'payload', ['config']).config)),

  'views.list': () => store.listViews(),
  'views.save': (payload) => store.saveView(asSavedView(asObject(payload, 'payload', ['view']).view)),
  'views.delete': (payload) => store.deleteView(asConfigId(asObject(payload, 'payload', ['id']).id, 'id')),

  'baseline.list': (payload) => store.listBaselines(viewIdOf(payload)),
  'baseline.save': (payload) => {
    const raw = asObject(payload, 'payload', ['viewId', 'id', 'name', 'tuples']);
    return store.saveBaseline(
      asConfigId(raw.viewId, 'viewId'),
      asConfigId(raw.id, 'id'),
      asText(raw.name, 'name', MAX_NAME_LENGTH),
      asTuples(raw.tuples),
    );
  },
  'baseline.get': (payload) => {
    const raw = asObject(payload, 'payload', ['viewId', 'id']);
    return store.getBaseline(asConfigId(raw.viewId, 'viewId'), asConfigId(raw.id, 'id'));
  },
  'baseline.delete': (payload) => {
    const raw = asObject(payload, 'payload', ['viewId', 'id']);
    return store.deleteBaseline(asConfigId(raw.viewId, 'viewId'), asConfigId(raw.id, 'id'));
  },

  'undo.save': (payload) => {
    const raw = asObject(payload, 'payload', ['viewId', 'tuples']);
    return store.saveUndo(asConfigId(raw.viewId, 'viewId'), asTuples(raw.tuples));
  },
  'undo.get': (payload) => store.getUndo(viewIdOf(payload)),
  'undo.clear': (payload) => store.clearUndo(viewIdOf(payload)),
};

async function respond<T>(name: string, run: () => Promise<T>): Promise<KvsResponse<T>> {
  try {
    return { ok: true, data: await run() };
  } catch (error) {
    if (error instanceof KvsError) return { ok: false, error: { code: error.code, message: error.message } };
    console.error(`${name} failed`, error);
    return { ok: false, error: { code: 'STORAGE_ERROR', message: 'Belvoid Gantt could not reach its storage. Try again.' } };
  }
}

const resolver = new Resolver();
for (const [name, handle] of Object.entries(handlers)) {
  // The async wrapper turns a validation error thrown synchronously into a rejection.
  resolver.define(name, ({ payload }: { payload?: unknown }) => respond<unknown>(name, async () => handle(payload)));
}

export const handler = resolver.getDefinitions();
