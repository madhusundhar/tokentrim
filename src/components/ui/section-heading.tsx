interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}

export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-2.5 text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.025em] text-[var(--foreground)]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-base leading-relaxed text-[var(--foreground-secondary)] sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
