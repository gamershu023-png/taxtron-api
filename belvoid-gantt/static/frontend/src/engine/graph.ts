// Dependency graph as flat Int32Array adjacency lists. Jira allows circular "blocks" links, so links
// inside a cycle are taken out and reported; everything else keeps a valid topological order.
import type { DepType, DependencyEdge, GanttTask } from './types';

export const DEP_TYPES: readonly DepType[] = ['FS', 'SS', 'FF', 'SF'];

/** Links of task i are the positions offsets[i] to offsets[i + 1]. */
export interface Adjacency {
  offsets: Int32Array;
  /** The task on the other side. */
  nodes: Int32Array;
  /** Index into DEP_TYPES. */
  types: Uint8Array;
  lags: Int32Array;
}

export interface TaskGraph {
  size: number;
  indexOf: Map<string, number>;
  successors: Adjacency;
  predecessors: Adjacency;
  /** Every task, predecessors first. */
  order: Int32Array;
  cycleEdges: DependencyEdge[];
}

export function buildGraph(tasks: readonly GanttTask[], edges: readonly DependencyEdge[]): TaskGraph {
  const size = tasks.length;
  const indexOf = new Map<string, number>();
  for (let i = 0; i < size; i++) indexOf.set(tasks[i]!.key, i);

  // Links to issues that are not loaded cannot be scheduled.
  let kept: DependencyEdge[] = [];
  const from = new Int32Array(edges.length);
  const to = new Int32Array(edges.length);
  for (const edge of edges) {
    const a = indexOf.get(edge.fromKey);
    const b = indexOf.get(edge.toKey);
    if (a === undefined || b === undefined) continue;
    from[kept.length] = a;
    to[kept.length] = b;
    kept.push(edge);
  }

  let successors = adjacency(size, kept, from, to);
  let predecessors = adjacency(size, kept, to, from);
  let order = topologicalOrder(size, successors, predecessors);
  let cycleEdges: DependencyEdge[] = [];
  if (order.length < size) {
    const component = stronglyConnected(size, successors);
    cycleEdges = kept.filter((_, e) => component[from[e]!] === component[to[e]!]);
    const acyclic: DependencyEdge[] = [];
    for (let e = 0; e < kept.length; e++) {
      if (component[from[e]!] === component[to[e]!]) continue;
      from[acyclic.length] = from[e]!;
      to[acyclic.length] = to[e]!;
      acyclic.push(kept[e]!);
    }
    kept = acyclic;
    successors = adjacency(size, kept, from, to);
    predecessors = adjacency(size, kept, to, from);
    order = topologicalOrder(size, successors, predecessors);
  }
  return { size, indexOf, successors, predecessors, order, cycleEdges };
}

/** True when a new link from -> to would close a loop. */
export function wouldCreateCycle(graph: TaskGraph, fromKey: string, toKey: string): boolean {
  const from = graph.indexOf.get(fromKey);
  const to = graph.indexOf.get(toKey);
  if (from === undefined || to === undefined) return false;
  const seen = new Uint8Array(graph.size);
  const stack = [to];
  seen[to] = 1;
  while (stack.length > 0) {
    const node = stack.pop()!;
    if (node === from) return true;
    const { offsets, nodes } = graph.successors;
    for (let e = offsets[node]!; e < offsets[node + 1]!; e++) {
      const next = nodes[e]!;
      if (!seen[next]) {
        seen[next] = 1;
        stack.push(next);
      }
    }
  }
  return false;
}

function adjacency(size: number, edges: DependencyEdge[], from: Int32Array, to: Int32Array): Adjacency {
  const count = edges.length;
  const offsets = new Int32Array(size + 1);
  for (let e = 0; e < count; e++) offsets[from[e]! + 1]!++;
  for (let i = 0; i < size; i++) offsets[i + 1]! += offsets[i]!;
  const next = offsets.slice(0, size);
  const nodes = new Int32Array(count);
  const types = new Uint8Array(count);
  const lags = new Int32Array(count);
  for (let e = 0; e < count; e++) {
    const at = next[from[e]!]!++;
    nodes[at] = to[e]!;
    types[at] = DEP_TYPES.indexOf(edges[e]!.type);
    lags[at] = edges[e]!.lagWorkDays;
  }
  return { offsets, nodes, types, lags };
}

/** Kahn's algorithm. Shorter than `size` when there is a cycle. */
function topologicalOrder(size: number, successors: Adjacency, predecessors: Adjacency): Int32Array {
  const waiting = new Int32Array(size);
  const order = new Int32Array(size);
  let length = 0;
  for (let i = 0; i < size; i++) {
    waiting[i] = predecessors.offsets[i + 1]! - predecessors.offsets[i]!;
    if (waiting[i] === 0) order[length++] = i;
  }
  for (let head = 0; head < length; head++) {
    const node = order[head]!;
    for (let e = successors.offsets[node]!; e < successors.offsets[node + 1]!; e++) {
      const next = successors.nodes[e]!;
      if (--waiting[next]! === 0) order[length++] = next;
    }
  }
  return order.subarray(0, length);
}

/** Tarjan's algorithm without recursion: tasks in the same loop get the same component number. */
function stronglyConnected(size: number, { offsets, nodes }: Adjacency): Int32Array {
  const component = new Int32Array(size).fill(-1);
  const index = new Int32Array(size).fill(-1);
  const low = new Int32Array(size);
  const cursor = offsets.slice(0, size);
  const open: number[] = [];
  let counter = 0;
  let components = 0;
  for (let root = 0; root < size; root++) {
    if (index[root] !== -1) continue;
    const path = [root];
    index[root] = low[root] = counter++;
    open.push(root);
    while (path.length > 0) {
      const node = path[path.length - 1]!;
      if (cursor[node]! < offsets[node + 1]!) {
        const next = nodes[cursor[node]!++]!;
        if (index[next] === -1) {
          index[next] = low[next] = counter++;
          open.push(next);
          path.push(next);
        } else if (component[next] === -1) {
          low[node] = Math.min(low[node]!, index[next]!);
        }
        continue;
      }
      path.pop();
      const parent = path[path.length - 1];
      if (parent !== undefined) low[parent] = Math.min(low[parent]!, low[node]!);
      if (low[node] === index[node]) {
        let member;
        do {
          member = open.pop()!;
          component[member] = components;
        } while (member !== node);
        components++;
      }
    }
  }
  return component;
}
