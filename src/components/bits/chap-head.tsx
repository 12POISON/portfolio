// Chapter running head: number, name, a rule the director draws, and one fact.
// Pure server markup; the rule line is animated via [data-rule].

export default function ChapHead({ num, title, note }: { num: string; title: string; note?: string }) {
  return (
    <header className="chap-head">
      <span className="chap-num" data-reveal>
        {num}
      </span>
      <span className="chap-name" data-reveal>
        {title}
      </span>
      <span className="chap-rule" data-rule aria-hidden="true" />
      {note ? (
        <span className="chap-note" data-reveal>
          {note}
        </span>
      ) : null}
    </header>
  );
}
