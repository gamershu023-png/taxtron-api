// In-memory @forge/kvs that enforces the platform limits: 240 KiB values, 500-character keys,
// 25 operations and 4 MB per transaction, one operation per key.
const KEY = /^(?!\s+$)[a-zA-Z0-9:._\s\-#]+$/;
const MAX_VALUE = 240 * 1024;

export const data = new Map<string, string>();
export const failure: { next: Error | null } = { next: null };

function checkKey(key: string) {
  if (key.length > 500 || !KEY.test(key)) throw new Error(`KVS: invalid key ${key}`);
}
function encode(value: unknown) {
  const json = JSON.stringify(value);
  if (Buffer.byteLength(json) > MAX_VALUE) throw new Error('KVS: value too large');
  return json;
}
function failIfAsked() {
  const error = failure.next;
  failure.next = null;
  if (error) throw error;
}

export const kvs = {
  async get(key: string) {
    failIfAsked();
    checkKey(key);
    const json = data.get(key);
    return json === undefined ? undefined : JSON.parse(json);
  },
  async set(key: string, value: unknown) {
    failIfAsked();
    checkKey(key);
    data.set(key, encode(value));
  },
  transact() {
    const ops = new Map<string, string | null>();
    const add = (key: string, json: string | null) => {
      checkKey(key);
      if (ops.has(key)) throw new Error(`KVS: ${key} used twice in a transaction`);
      ops.set(key, json);
    };
    const tx = {
      set: (key: string, value: unknown) => (add(key, encode(value)), tx),
      delete: (key: string) => (add(key, null), tx),
      async execute() {
        failIfAsked();
        if (ops.size === 0 || ops.size > 25) throw new Error(`KVS: ${ops.size} operations in a transaction`);
        const bytes = [...ops.values()].reduce((sum, json) => sum + Buffer.byteLength(json ?? ''), 0);
        if (bytes > 4_000_000) throw new Error('KVS: transaction too large');
        for (const [key, json] of ops) json === null ? data.delete(key) : data.set(key, json);
      },
    };
    return tx;
  },
};
