/** Renders `text` with the `accent` phrase wearing the orange ink underline. */
export function AccentText({ text, accent }: { text: string; accent?: string }) {
  if (!accent || !text.includes(accent)) return <>{text}</>;
  const [before, after] = text.split(accent);
  return (
    <>
      {before}
      <span className="ink">{accent}</span>
      {after}
    </>
  );
}
