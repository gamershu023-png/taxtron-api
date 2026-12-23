// Forge resolver. KVS persistence only: Jira data is read and written by the Custom UI through @forge/bridge
// requestJira. The one Jira call made here asks what the signed-in user may see (access.ts).
import Resolver from '@forge/resolver';
import { isConsentError, requireJiraAdmin, requireVisible } from './access';
import * as store from './kvs';
import { isLapsed, type License } from './license';
import type { KvsApi, KvsResponse } from './types';
import { KvsError, MAX_NAME_LENGTH, asConfigId, asObject, asSavedView, asSiteConfig, asText, asTuples } from './validate';

type Handlers = { [K in keyof KvsApi]: (payload: unknown) => Promise<KvsApi[K]['result']> };

const viewIdOf = (payload: unknown) => asConfigId(asObject(payload, 'payload', ['viewId']).viewId, 'viewId');

const handlers: Handlers = {
  'config.get': () => store.getConfig(),
  'config.set': async (payload) => {
    const config = asSiteConfig(asObject(payload, 'payload', ['config']).config);
    await requireJiraAdmin();
    return store.setConfig(config);
  },

  'views.list': () => store.listViews(),
  'views.save': (payload) => store.saveView(asSavedView(asObject(payload, 'payload', ['view']).view)),
  'views.delete': (payload) => store.deleteView(asConfigId(asObject(payload, 'payload', ['id']).id, 'id')),

  'baseline.list': (payload) => store.listBaselines(viewIdOf(payload)),
  'baseline.save': async (payload) => {
    const raw = asObject(payload, 'payload', ['viewId', 'id', 'name', 'tuples']);
    return store.saveBaseline(
      asConfigId(raw.viewId, 'viewId'),
      asConfigId(raw.id, 'id'),
      asText(raw.name, 'name', MAX_NAME_LENGTH),
      await requireVisible(asTuples(raw.tuples)),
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

  'undo.save': async (payload) => {
    const raw = asObject(payload, 'payload', ['viewId', 'tuples']);
    return store.saveUndo(asConfigId(raw.viewId, 'viewId'), await requireVisible(asTuples(raw.tuples)));
  },
  'undo.get': (payload) => store.getUndo(viewIdOf(payload)),
  'undo.clear': (payload) => store.clearUndo(viewIdOf(payload)),
};

async function respond<T>(name: string, run: () => Promise<T>): Promise<KvsResponse<T>> {
  try {
    return { ok: true, data: await run() };
  } catch (error) {
    if (error instanceof KvsError) return { ok: false, error: { code: error.code, message: error.message } };
    if (isConsentError(error)) throw error;
    console.error(`${name} failed`, error);
    return { ok: false, error: { code: 'STORAGE_ERROR', message: 'Belvoid Gantt could not reach its storage. Try again.' } };
  }
}

const resolver = new Resolver();
for (const [name, handle] of Object.entries(handlers)) {
  resolver.define(name, ({ payload, context }: { payload?: unknown; context?: { license?: License | null } }) =>
    // The async wrapper turns a validation error thrown synchronously into a rejection.
    respond<unknown>(name, async () => {
      // The resolver's context is signed by Forge, so this holds even if someone bypasses the UI.
      if (isLapsed(context?.license)) throw new KvsError('UNLICENSED', 'This site has no active Belvoid Gantt subscription.');
      return handle(payload);
    }),
  );
}

export const handler = resolver.getDefinitions();
