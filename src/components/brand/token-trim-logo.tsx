import { TokenTrimSymbol } from "./token-trim-symbol";

interface TokenTrimLogoProps {
  compact?: boolean;
  showParent?: boolean;
  monochrome?: boolean;
}

export function TokenTrimLogo({
  compact = false,
  showParent = false,
  monochrome = false,
}: TokenTrimLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]">
        <TokenTrimSymbol monochrome={monochrome} className="h-5 w-5" />
      </span>
      {!compact && (
        <span className="flex items-baseline gap-1.5">
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
            TokenTrim
          </span>
          {showParent && (
            <span className="hidden text-xs font-medium text-[var(--foreground-muted)] sm:inline">
              by Meterline
            </span>
          )}
        </span>
      )}
    </span>
  );
}
