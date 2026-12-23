/** A system's steps in order. With play, the line draws through the steps when the tab opens. */
export default function Pipeline({ steps, label, play = false }: { steps: { t: string; s: string }[]; label: string; play?: boolean }) {
  return (
    <ol className={`e-pipe${play ? " e-pipe--play" : ""}`} aria-label={label} style={{ ["--n" as string]: steps.length }}>
      {steps.map((st, i) => (
        <li key={st.t} className="e-pipe__step" style={{ ["--i" as string]: i }}>
          <span className="e-pipe__n" aria-hidden="true">{i + 1}</span>
          <span className="e-pipe__t">
            <b>{st.t}</b>
            <small>{st.s}</small>
          </span>
        </li>
      ))}
    </ol>
  );
}
