import type { SVGProps } from "react";

interface TokenTrimSymbolProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  monochrome?: boolean;
}

/**
 * Geometric TokenTrim mark: three stacked token layers intersected by a
 * clean diagonal reduction cut representing trimmed inference spend.
 */
export function TokenTrimSymbol({
  monochrome = false,
  className = "h-6 w-6",
  ...props
}: TokenTrimSymbolProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M3 4.75C3 4.33579 3.33579 4 3.75 4H19.75L17.9 7.75H3.75C3.33579 7.75 3 7.41421 3 7V4.75Z"
        fill="currentColor"
      />
      <path
        d="M3 10.875C3 10.4608 3.33579 10.125 3.75 10.125H16.6L14.75 13.875H3.75C3.33579 13.875 3 13.5392 3 13.125V10.875Z"
        fill="currentColor"
        fillOpacity={monochrome ? 0.72 : 0.78}
      />
      <path
        d="M3 17C3 16.5858 3.33579 16.25 3.75 16.25H13.45L11.6 20H3.75C3.33579 20 3 19.6642 3 19.25V17Z"
        fill={monochrome ? "currentColor" : "var(--accent)"}
        fillOpacity={monochrome ? 0.48 : 1}
      />
      <path
        d="M21 3.5L13 20.5"
        stroke={monochrome ? "currentColor" : "var(--accent)"}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
