export function ModelSelectionVisual() {
  return (
    <svg
      viewBox="0 0 460 200"
      role="img"
      aria-label="Illustration showing quality threshold filtering across three model tiers"
      className="h-auto w-full"
    >
      <title>Model selection quality constraint filter</title>
      <rect
        x="8"
        y="8"
        width="444"
        height="184"
        rx="10"
        fill="var(--background-subtle)"
        stroke="var(--border)"
      />

      <text
        x="24"
        y="34"
        fill="var(--foreground-muted)"
        fontSize="10"
        fontFamily="var(--font-geist-mono), monospace"
      >
        TASK QUALITY BAR: &quot;GOOD ENOUGH IS FINE&quot;
      </text>

      {/* Quality threshold horizontal line */}
      <line
        x1="24"
        y1="118"
        x2="436"
        y2="118"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <text
        x="24"
        y="134"
        fill="var(--accent)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Minimum task quality floor
      </text>

      {/* Flagship */}
      <rect
        x="24"
        y="50"
        width="124"
        height="54"
        rx="6"
        fill="var(--surface)"
        stroke="var(--border-strong)"
      />
      <text
        x="86"
        y="73"
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize="11.5"
        fontWeight="600"
      >
        Flagship
      </text>
      <text
        x="86"
        y="91"
        textAnchor="middle"
        fill="var(--foreground-muted)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Higher rate
      </text>

      {/* Selected candidate */}
      <rect
        x="166"
        y="56"
        width="140"
        height="48"
        rx="6"
        fill="var(--accent-tint)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <text
        x="236"
        y="76"
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize="11.5"
        fontWeight="600"
      >
        Selected tier
      </text>
      <text
        x="236"
        y="93"
        textAnchor="middle"
        fill="var(--accent)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Meets quality bar
      </text>

      {/* Below floor */}
      <rect
        x="324"
        y="130"
        width="112"
        height="46"
        rx="6"
        fill="var(--surface)"
        stroke="var(--border)"
        opacity="0.75"
      />
      <text
        x="380"
        y="150"
        textAnchor="middle"
        fill="var(--foreground-secondary)"
        fontSize="11"
        fontWeight="500"
      >
        Ultra-small
      </text>
      <text
        x="380"
        y="166"
        textAnchor="middle"
        fill="var(--warning)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Below floor
      </text>
    </svg>
  );
}
