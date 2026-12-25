import { describe, expect, it } from 'vitest';
import { buildGraph, wouldCreateCycle } from '../graph';
import { link, task } from './helpers';

const tasksOf = (keys: string) => [...keys].map((key) => task(key, '2026-12-21', '2026-12-22'));
const orderOf = (keys: string, links: ReturnType<typeof link>[]) => {
  const tasks = tasksOf(keys);
  const graph = buildGraph(tasks, links);
  return { graph, order: [...graph.order].map((i) => tasks[i]!.key).join('') };
};

describe('buildGraph', () => {
  it('puts predecessors first', () => {
    const { order } = orderOf('DCBA', [link('A', 'B'), link('B', 'C'), link('A', 'D')]);
    expect(order.indexOf('A')).toBeLessThan(order.indexOf('B'));
    expect(order.indexOf('B')).toBeLessThan(order.indexOf('C'));
    expect(order).toHaveLength(4);
  });
  it('ignores links to issues that are not loaded', () => {
    const { graph } = orderOf('AB', [link('A', 'X'), link('X', 'B')]);
    expect(graph.successors.nodes).toHaveLength(0);
  });
  it('isolates a two-task cycle', () => {
    const { graph, order } = orderOf('AB', [link('A', 'B'), link('B', 'A')]);
    expect(graph.cycleEdges.map((e) => e.linkId)).toEqual(['A>B', 'B>A']);
    expect(order).toHaveLength(2);
  });
  it('isolates a three-task cycle but keeps the links into and out of it', () => {
    const links = [link('S', 'A'), link('A', 'B'), link('B', 'C'), link('C', 'A'), link('C', 'T'), link('T', 'U')];
    const { graph, order } = orderOf('UTCBAS', links);
    expect(graph.cycleEdges.map((e) => e.linkId).sort()).toEqual(['A>B', 'B>C', 'C>A']);
    expect(graph.successors.nodes).toHaveLength(3);
    expect(order).toHaveLength(6);
    expect(order.indexOf('T')).toBeLessThan(order.indexOf('U'));
  });
  it('isolates a self link', () => {
    expect(orderOf('A', [link('A', 'A')]).graph.cycleEdges).toHaveLength(1);
  });
  it('survives a 20,000-task chain without recursion', () => {
    const tasks = Array.from({ length: 20_000 }, (_, i) => task(`T-${i}`, null, null));
    const links = tasks.map((t, i) => link(t.key, `T-${(i + 1) % 20_000}`));
    expect(buildGraph(tasks, links).cycleEdges).toHaveLength(20_000);
  });
});

describe('wouldCreateCycle', () => {
  const { graph } = orderOf('ABC', [link('A', 'B'), link('B', 'C')]);
  it('spots direct, indirect and self loops', () => {
    expect(wouldCreateCycle(graph, 'B', 'A')).toBe(true);
    expect(wouldCreateCycle(graph, 'C', 'A')).toBe(true);
    expect(wouldCreateCycle(graph, 'A', 'A')).toBe(true);
  });
  it('allows a shortcut', () => {
    expect(wouldCreateCycle(graph, 'A', 'C')).toBe(false);
  });
});
