export function CommitmentVisual() {
  return (
    <svg
      viewBox="0 0 460 200"
      role="img"
      aria-label="Illustration showing Meterline's 20% committed capacity assumption applied separately after technical levers"
      className="h-auto w-full"
    >
      <title>Meterline fictional 20% committed-capacity assumption</title>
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
        EXPLICIT COMMERCIAL ASSUMPTION (FICTIONAL)
      </text>

      <rect
        x="24"
        y="50"
        width="412"
        height="48"
        rx="6"
        fill="var(--surface)"
        stroke="var(--border-strong)"
      />
      <text x="38" y="71" fill="var(--foreground)" fontSize="11.5" fontWeight="600">
        1. Technical optimisations resolved first
      </text>
      <text
        x="38"
        y="88"
        fill="var(--foreground-muted)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Model selection / routing + compatible cache &amp; batch
      </text>

      <rect
        x="24"
        y="114"
        width="412"
        height="58"
        rx="6"
        fill="var(--accent-tint)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <text x="38" y="138" fill="var(--foreground)" fontSize="11.5" fontWeight="600">
        2. Meterline committed capacity (flat 20% assumption)
      </text>
      <text
        x="38"
        y="156"
        fill="var(--accent)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Shown separately · never stacked on incompatible tiers
      </text>
    </svg>
  );
}
