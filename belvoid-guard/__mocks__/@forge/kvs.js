// In-memory stand-in for @forge/kvs used by Jest (same method names and semantics we rely on).
const store = new Map();
const secrets = new Map();
const ttls = new Map();

function policyCheck(map, key, options) {
  if (options && options.keyPolicy === 'FAIL_IF_EXISTS' && map.has(key)) {
    const e = new Error(`Key ${key} already exists`);
    e.code = 'KEY_ALREADY_EXISTS';
    throw e;
  }
}

const clone = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));

const kvs = {
  async get(key) { return clone(store.get(key)); },
  async set(key, value, options) { policyCheck(store, key, options); store.set(key, clone(value)); if (options && options.ttl) ttls.set(key, options.ttl); },
  async delete(key) { store.delete(key); ttls.delete(key); },
  async batchSet(items) {
    if (items.length > 25) throw new Error('batchSet accepts at most 25 items');
    for (const it of items) { store.set(it.key, clone(it.value)); if (it.options && it.options.ttl) ttls.set(it.key, it.options.ttl); }
    kvs.__batchCalls += 1;
    return { successfulKeys: items.map((i) => ({ key: i.key })), failedKeys: [] };
  },
  __batchCalls: 0,
  async getSecret(key) { return clone(secrets.get(key)); },
  async setSecret(key, value, options) { policyCheck(secrets, key, options); secrets.set(key, clone(value)); },
  async deleteSecret(key) { secrets.delete(key); },
  query() {
    const state = { prefix: '', limit: 20, cursor: 0 };
    const b = {
      where(_field, cond) { state.prefix = cond.beginsWith; return b; },
      limit(n) { state.limit = n; return b; },
      cursor(c) { state.cursor = Number(c); return b; },
      async getMany() {
        const keys = [...store.keys()].filter((k) => k.startsWith(state.prefix)).sort();
        const slice = keys.slice(state.cursor, state.cursor + state.limit);
        const next = state.cursor + state.limit < keys.length ? String(state.cursor + state.limit) : undefined;
        return { results: slice.map((key) => ({ key, value: clone(store.get(key)) })), nextCursor: next };
      },
    };
    return b;
  },
  __reset() { store.clear(); secrets.clear(); ttls.clear(); kvs.__batchCalls = 0; },
  __store: store,
  __secrets: secrets,
  __ttls: ttls,
};

const WhereConditions = { beginsWith: (p) => ({ beginsWith: p }) };

module.exports = { kvs, default: kvs, WhereConditions, __esModule: true };
