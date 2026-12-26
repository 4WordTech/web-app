/** A sentence that changes in place. Only the words that are new fade in. */
export function Phrase({ children }: { children: string }) {
  const seen: Record<string, number> = {};
  return children.split(" ").map((w) => {
    seen[w] = (seen[w] ?? 0) + 1;
    return (
      <span key={`${w}${seen[w]}`} className="swap">
        {w}{" "}
      </span>
    );
  });
}
