export function RoutingVisual() {
  return (
    <svg
      viewBox="0 0 460 200"
      role="img"
      aria-label="Illustration showing incoming requests routed between a compact model and a flagship model"
      className="h-auto w-full"
    >
      <title>Complexity-based request routing split</title>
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
        DIFFICULTY-AWARE REQUEST SPLIT
      </text>

      {/* Router node */}
      <rect
        x="24"
        y="78"
        width="116"
        height="54"
        rx="6"
        fill="var(--surface)"
        stroke="var(--secondary-accent)"
        strokeWidth="1.4"
      />
      <text
        x="82"
        y="101"
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize="11.5"
        fontWeight="600"
      >
        Policy router
      </text>
      <text
        x="82"
        y="119"
        textAnchor="middle"
        fill="var(--secondary-accent)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Explicit split
      </text>

      {/* Connectors */}
      <path
        d="M140 94 C180 94, 180 72, 224 72"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.75"
      />
      <path
        d="M140 116 C180 116, 180 138, 224 138"
        fill="none"
        stroke="var(--border-strong)"
        strokeWidth="1.75"
      />

      {/* Easy path */}
      <rect
        x="224"
        y="46"
        width="212"
        height="52"
        rx="6"
        fill="var(--accent-tint)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <text x="238" y="68" fill="var(--foreground)" fontSize="11.5" fontWeight="600">
        Compact model lane
      </text>
      <text
        x="238"
        y="85"
        fill="var(--accent)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Routine / unambiguous prompts
      </text>

      {/* Hard path */}
      <rect
        x="224"
        y="114"
        width="212"
        height="52"
        rx="6"
        fill="var(--surface)"
        stroke="var(--border-strong)"
      />
      <text x="238" y="136" fill="var(--foreground)" fontSize="11.5" fontWeight="600">
        Primary model lane
      </text>
      <text
        x="238"
        y="153"
        fill="var(--foreground-muted)"
        fontSize="9.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Complex / escalated prompts
      </text>
    </svg>
  );
}
