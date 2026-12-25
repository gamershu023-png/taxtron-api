import { invoke } from '@forge/bridge';
import type { KvsApi, KvsResponse } from '../../../../src/types';

/** Calls the Forge resolver, which only reads and writes Forge KVS. */
export async function callKvs<K extends keyof KvsApi>(name: K, payload: KvsApi[K]['payload']): Promise<KvsApi[K]['result']> {
  const response = (await invoke(name, payload)) as KvsResponse<KvsApi[K]['result']>;
  if (!response.ok) throw new Error(response.error.message);
  return response.data;
}
