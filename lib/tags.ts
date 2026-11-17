// Tags used by at least `min` rows, most common first, then by name.
export function countTags(lists: string[][], min = 1): [string, number][] {
  const counts = new Map<string, number>();
  for (const tag of lists.flat()) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts]
    .filter(([, count]) => count >= min)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
