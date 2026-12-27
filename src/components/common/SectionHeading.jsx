
function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  className = "",
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <div className="mb-5 flex items-center gap-3">
        {number && (
          <span className="font-display text-sm text-mauve-500">
            {number}
          </span>
        )}

        <span className="h-px w-10 bg-mauve-500" />

        {eyebrow && (
          <span className="text-xs uppercase tracking-[0.2em] text-burgundy-800">
            {eyebrow}
          </span>
        )}
      </div>

      <h2 className="font-display text-4xl leading-tight text-burgundy-950 sm:text-5xl lg:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-xl text-base leading-8 text-charcoal/70">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
