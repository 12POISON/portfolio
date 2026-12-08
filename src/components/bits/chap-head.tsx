// Chapter running head — numeral + name on the left, a fact from the
// chapter on the right, hairline rule between. Pure server markup; the
// rule line is animated by the director via [data-rule].

export default function ChapHead({ num, title, note }: { num: string; title: string; note?: string }) {
  return (
    <header className="chap-head">
      <span className="mono chap-num" data-reveal>
        {num} / {title}
      </span>
      <span className="chap-rule" data-rule aria-hidden="true" />
      {note ? (
        <span className="mono chap-note" data-reveal>
          {note}
        </span>
      ) : null}
    </header>
  );
}
