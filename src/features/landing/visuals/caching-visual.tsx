export function CachingVisual() {
  return (
    <svg
      viewBox="0 0 460 200"
      role="img"
      aria-label="Illustration separating a repeated cached prefix from dynamic user input tokens"
      className="h-auto w-full"
    >
      <title>Prompt prefix caching separation</title>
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
        REQUEST TOKEN COMPOSITION
      </text>

      {/* Repeated prefix */}
      <rect
        x="24"
        y="50"
        width="256"
        height="54"
        rx="6"
        fill="var(--accent-tint)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <text x="38" y="73" fill="var(--foreground)" fontSize="11.5" fontWeight="600">
        Repeated system prompt &amp; context
      </text>
      <text
        x="38"
        y="91"
        fill="var(--accent)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Cached prefix · lower read rate
      </text>

      {/* Dynamic suffix */}
      <rect
        x="292"
        y="50"
        width="144"
        height="54"
        rx="6"
        fill="var(--secondary-tint)"
        stroke="var(--secondary-accent)"
        strokeWidth="1.2"
      />
      <text x="306" y="73" fill="var(--foreground)" fontSize="11.5" fontWeight="600">
        User turn
      </text>
      <text
        x="306"
        y="91"
        fill="var(--secondary-accent)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Standard rate
      </text>

      {/* Note box */}
      <rect
        x="24"
        y="122"
        width="412"
        height="52"
        rx="6"
        fill="var(--surface)"
        stroke="var(--border)"
      />
      <text
        x="38"
        y="143"
        fill="var(--foreground-secondary)"
        fontSize="10"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Accounts for write cost, TTL &amp; conservative hit rate
      </text>
      <text
        x="38"
        y="161"
        fill="var(--foreground-muted)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Applied only on retained/target model (no double-count)
      </text>
    </svg>
  );
}
