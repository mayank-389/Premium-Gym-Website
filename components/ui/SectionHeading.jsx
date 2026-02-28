export function SectionHeading({ eyebrow, title, description, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-4xl font-bold uppercase leading-tight md:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-white/80">{description}</p>}
    </div>
  );
}
