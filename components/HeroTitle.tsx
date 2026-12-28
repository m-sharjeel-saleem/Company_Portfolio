/**
 * Headline lines rise out of a mask one after another. Done in CSS so the
 * headline shows as soon as the styles load, without waiting for JavaScript.
 */
export default function HeroTitle() {
  const lines: { text: string; red?: boolean }[] = [{ text: "Less admin." }, { text: "More leads." }, { text: "Numbers you trust.", red: true }];
  return (
    <h1 aria-label="Less admin. More leads. Numbers you trust.">
      {lines.map((l, i) => (
        <span className="ln" key={l.text} aria-hidden="true">
          <span style={{ animationDelay: `${0.1 + i * 0.1}s` }}>{l.red ? <em>{l.text}</em> : l.text}</span>{" "}
        </span>
      ))}
    </h1>
  );
}
