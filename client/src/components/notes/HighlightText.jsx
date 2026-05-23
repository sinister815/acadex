export function HighlightText({ text, search }) {
  if (!search?.trim() || !text) return text;

  const regex = new RegExp(`(${search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="rounded bg-amber-200 px-0.5 dark:bg-amber-500/30">
        {part}
      </mark>
    ) : (
      part
    )
  );
}
