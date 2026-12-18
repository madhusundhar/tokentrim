"use client";

import { useId, useState, type CSSProperties, type KeyboardEvent } from "react";
import { formatInteger } from "@/lib/format";

interface AccessibleSliderProps {
  label: string;
  value: number;
  min: number;
  sliderMax: number;
  inputMax: number;
  step: number;
  unitLabel?: string;
  helperText?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  onChange: (nextValue: number) => void;
}

export function AccessibleSlider({
  label,
  value,
  min,
  sliderMax,
  inputMax,
  step,
  unitLabel,
  helperText,
  inputRef,
  onChange,
}: AccessibleSliderProps) {
  const sliderId = useId();
  const numberId = useId();
  const helperId = useId();

  const [isFocused, setIsFocused] = useState(false);
  const [draftText, setDraftText] = useState(() => String(value));

  const clampedSliderValue = Math.min(Math.max(value, min), sliderMax);
  const progressPercent =
    sliderMax > min ? ((clampedSliderValue - min) / (sliderMax - min)) * 100 : 0;

  const displayValue = isFocused ? draftText : formatInteger(value);

  const handleFocus = () => {
    setDraftText(String(value));
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    const cleaned = draftText.replace(/[,_\s]/g, "").trim();
    if (cleaned === "") {
      onChange(min);
      return;
    }
    const parsed = Number(cleaned);
    if (!Number.isFinite(parsed)) {
      return;
    }
    const clamped = Math.min(Math.max(Math.round(parsed), min), inputMax);
    onChange(clamped);
  };

  const handleTextChange = (rawValue: string) => {
    const cleaned = rawValue.replace(/[,_\s]/g, "");
    if (!/^\d*$/.test(cleaned)) {
      return;
    }
    setDraftText(cleaned);

    if (cleaned === "") {
      if (!isFocused) {
        onChange(min);
      }
      return;
    }

    const parsed = Number(cleaned);
    if (!Number.isFinite(parsed)) {
      return;
    }
    const clamped = Math.min(Math.max(Math.round(parsed), min), inputMax);
    onChange(clamped);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const next = Math.min(value + step, inputMax);
      setDraftText(String(next));
      onChange(next);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = Math.max(value - step, min);
      setDraftText(String(next));
      onChange(next);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={numberId} className="text-sm font-medium text-[var(--foreground)]">
          {label}
        </label>
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            id={numberId}
            type="text"
            inputMode="numeric"
            role="spinbutton"
            aria-label={label}
            aria-valuemin={min}
            aria-valuemax={inputMax}
            aria-valuenow={value}
            aria-valuetext={formatInteger(value)}
            aria-describedby={helperText ? helperId : undefined}
            value={displayValue}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={(event) => handleTextChange(event.target.value)}
            onKeyDown={handleKeyDown}
            className="h-9 w-32 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--background-subtle)] px-2.5 text-right font-mono text-sm font-medium tabular-nums text-[var(--foreground)] transition-colors duration-[var(--duration-fast)] focus:border-[var(--accent)]"
          />
          {unitLabel && (
            <span className="font-mono text-xs text-[var(--foreground-muted)]">{unitLabel}</span>
          )}
        </div>
      </div>

      <input
        id={sliderId}
        type="range"
        min={min}
        max={sliderMax}
        step={step}
        value={clampedSliderValue}
        aria-label={`${label} slider`}
        aria-valuemin={min}
        aria-valuemax={sliderMax}
        aria-valuenow={clampedSliderValue}
        aria-valuetext={`${formatInteger(value)}${unitLabel ? ` ${unitLabel}` : ""}`}
        onChange={(event) => {
          const next = Number(event.target.value);
          setDraftText(String(next));
          onChange(next);
        }}
        style={{ "--slider-progress": `${progressPercent}%` } as CSSProperties}
        className="tt-range"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tabular-nums text-[var(--foreground-muted)]">
        <span>{formatInteger(min)}</span>
        <span>{formatInteger(Math.round(sliderMax / 2))}</span>
        <span>
          {formatInteger(sliderMax)} slider cap
          {value > sliderMax ? ` · active: ${formatInteger(value)}` : ""}
        </span>
      </div>

      {helperText && (
        <p id={helperId} className="text-[11px] text-[var(--foreground-muted)]">
          {helperText}
        </p>
      )}
    </div>
  );
}
