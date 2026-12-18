export function BatchingVisual() {
  return (
    <svg
      viewBox="0 0 460 200"
      role="img"
      aria-label="Illustration splitting real-time traffic from 24-hour deferred batch processing"
      className="h-auto w-full"
    >
      <title>Synchronous versus 24-hour batch queue traffic split</title>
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
        TRAFFIC LATENCY SEPARATION
      </text>

      {/* Real-time lane */}
      <rect
        x="24"
        y="52"
        width="196"
        height="52"
        rx="6"
        fill="var(--surface)"
        stroke="var(--border-strong)"
      />
      <text x="38" y="74" fill="var(--foreground)" fontSize="11.5" fontWeight="600">
        Interactive lane
      </text>
      <text
        x="38"
        y="92"
        fill="var(--foreground-muted)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Immediate · standard rate
      </text>

      <path d="M226 78H258" stroke="var(--border-strong)" strokeWidth="1.5" />
      <path d="M24 134H232" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Batch lane */}
      <rect
        x="240"
        y="112"
        width="196"
        height="58"
        rx="6"
        fill="var(--accent-tint)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <text x="254" y="135" fill="var(--foreground)" fontSize="11.5" fontWeight="600">
        Async batch queue
      </text>
      <text
        x="254"
        y="153"
        fill="var(--accent)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Up to 24h · batch pricing
      </text>

      <text
        x="24"
        y="153"
        fill="var(--foreground-secondary)"
        fontSize="10"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Deferrable jobs only
      </text>
    </svg>
  );
}
