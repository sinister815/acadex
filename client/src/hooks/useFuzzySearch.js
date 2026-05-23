import { useMemo } from 'react';
import Fuse from 'fuse.js';

export function useFuzzySearch(items, search, keys = ['title', 'description', 'subject', 'branch', 'tags']) {
  const fuse = useMemo(
    () =>
      new Fuse(items, {
        keys,
        threshold: 0.4,
        includeMatches: true,
      }),
    [items, keys]
  );

  return useMemo(() => {
    if (!search?.trim()) return { results: items, matches: {} };
    const fuzzyResults = fuse.search(search);
    return {
      results: fuzzyResults.map((r) => r.item),
      matches: Object.fromEntries(
        fuzzyResults.map((r) => [r.item._id, r.matches])
      ),
    };
  }, [search, items, fuse]);
}
