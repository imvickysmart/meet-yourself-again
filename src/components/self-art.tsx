export function SelfArt({ small = false }: { small?: boolean }) {
  return (
    <svg
      className={small ? "self-art small-art" : "self-art"}
      viewBox="0 0 520 540"
      fill="none"
      role="img"
      aria-label="Geometric sun, moon and orbital paths, a reflection of many sides of you"
    >
      <path d="M90 462V215a170 170 0 0 1 340 0v247" fill="var(--sage)" />
      <path d="M90 462h340" stroke="var(--ink)" strokeWidth="1" />
      <circle cx="260" cy="279" r="148" stroke="var(--ink)" strokeWidth="1" />
      <ellipse
        cx="260"
        cy="279"
        rx="73"
        ry="148"
        stroke="var(--ink)"
        strokeWidth="1"
        transform="rotate(42 260 279)"
      />
      <ellipse
        cx="260"
        cy="279"
        rx="73"
        ry="148"
        stroke="var(--ink)"
        strokeWidth="1"
        transform="rotate(-42 260 279)"
      />
      <path d="M108 279h304M260 127v303" stroke="var(--ink)" strokeWidth="1" />
      <circle cx="260" cy="279" r="63" fill="var(--sand)" stroke="var(--ink)" />
      <path
        d="M260 216a63 63 0 0 0 0 126c-37-38-37-87 0-126Z"
        fill="var(--clay)"
        stroke="var(--ink)"
      />
      <circle cx="369" cy="180" r="26" fill="var(--lilac)" stroke="var(--ink)" />
      <circle cx="150" cy="379" r="14" fill="var(--clay)" stroke="var(--ink)" />
      <path
        d="m99 112 5 14 14 5-14 5-5 14-5-14-14-5 14-5 5-14ZM423 335l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z"
        fill="var(--ink)"
      />
      <path d="M234 484h52M245 493h30" stroke="var(--ink)" />
      <text x="260" y="519" textAnchor="middle" fill="var(--ink)" fontSize="10" letterSpacing="3">
        AS ABOVE. SO WITHIN.
      </text>
    </svg>
  );
}

export function TopicArt({ topic }: { topic: number }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className="topic-art">
      <circle cx="50" cy="50" r="36" stroke="currentColor" />
      {topic % 3 === 0 ? (
        <>
          <ellipse
            cx="50"
            cy="50"
            rx="18"
            ry="36"
            stroke="currentColor"
            transform="rotate(35 50 50)"
          />
          <ellipse
            cx="50"
            cy="50"
            rx="18"
            ry="36"
            stroke="currentColor"
            transform="rotate(-35 50 50)"
          />
          <circle cx="50" cy="50" r="10" fill="currentColor" />
        </>
      ) : topic % 3 === 1 ? (
        <>
          <path d="M50 14v72M14 50h72M25 25l50 50M25 75l50-50" stroke="currentColor" />
          <circle cx="50" cy="50" r="19" fill="var(--background)" stroke="currentColor" />
        </>
      ) : (
        <>
          <circle cx="37" cy="50" r="23" stroke="currentColor" />
          <circle cx="63" cy="50" r="23" stroke="currentColor" />
          <path d="M50 14v72" stroke="currentColor" />
        </>
      )}
    </svg>
  );
}
