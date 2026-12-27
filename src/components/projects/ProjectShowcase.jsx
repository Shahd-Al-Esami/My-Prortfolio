import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function ProjectShowcase({ project, language }) {
  const isArabic = language === "ar";
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const slider = useRef(null);
  const dragged = useRef(false);

  const title = project.title?.[language] || project.title?.en || "";
  const description = project.description?.[language] || project.description?.en || "";
  const tech = project.technologies || [];
  const url = project.liveUrl;
  const [imageFailed, setImageFailed] = useState(false);

  // كود تعريفي من بيانات المشروع (أو project.code إذا ضفتيه)
  const code =
    project.code ||
    `function Project() {\n  return (\n    <Showcase\n      name="${project.title?.en || title}"\n      category="${project.category || ""}"\n      stack={${JSON.stringify(tech)}}\n    />\n  );\n}`;

  // position: نسبة الواجهة الظاهرة من 0 لـ 100
  const position = useMotionValue(reduce ? 50 : 5);
  const codeClip = useTransform(position, (p) => `inset(0 0 0 ${p}%)`);
  const lineLeft = useTransform(position, (p) => `${p}%`);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "center 45%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!dragged.current && !reduce) position.set(5 + v * 95);
  });
  useEffect(() => position.on("change", (p) => (slider.current.value = p)), [position]);

  return (
    <article ref={ref} className="overflow-hidden rounded-3xl border border-[var(--border-primary)] bg-[var(--bg-card)] shadow-xl">
      <div dir="ltr" className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] focus-within:ring-2 focus-within:ring-[var(--accent-primary)]">
        {/* الواقع */}
        {project.image && !imageFailed ? (
          <img src={project.image} alt={title} loading="lazy" onError={() => setImageFailed(true)} className="absolute inset-0 size-full object-cover object-top" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#E3CDD5] to-[#A87C8F] px-6 text-center font-display text-4xl text-[#3A1020]">{title}</div>
        )}

        {/* الكود */}
        <motion.pre style={{ clipPath: codeClip }} className="absolute inset-0 m-0 overflow-hidden bg-[#170C10] p-6 font-mono text-[11px] leading-6 text-[#C9A0B0] sm:p-10 sm:text-sm sm:leading-7">
          <code>{code}</code>
        </motion.pre>

        <motion.div aria-hidden="true" style={{ left: lineLeft }} className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-[#8A2B4C]">
          <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FAF6F4] bg-[#6D1F3A] text-sm text-[#FAF6F4]">‹›</span>
        </motion.div>

        <input
          ref={slider}
          type="range"
          min="0"
          max="100"
          defaultValue={position.get()}
          onChange={(e) => {
            dragged.current = true;
            position.set(Number(e.target.value));
          }}
          aria-label={isArabic ? "قارن بين الكود والواجهة" : "Compare code and interface"}
          className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6 p-7 sm:p-9">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[var(--accent-secondary)]">{project.category}</p>
          <h3 className="mt-2 font-display text-3xl text-[var(--heading-primary)] sm:text-4xl">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{description}</p>
          <p className="mt-3 text-xs text-[var(--text-muted)]">{tech.join(" · ")}</p>
        </div>

        {/* الأزرار: تحت كل مشروع */}
        <div className="flex w-full flex-wrap gap-3 border-t border-[var(--border-primary)] pt-5">
          {[
            { label: "GitHub", href: project.githubUrl, style: "border border-[var(--accent-primary)] text-[var(--accent-primary)]" },
            { label: "Live", href: url, style: "bg-[var(--accent-primary)] text-white" },
          ].map(({ label, href, style }) => (
            <a
              key={label}
              href={href || undefined}
              target="_blank"
              rel="noreferrer"
              aria-disabled={!href}
              className={`inline-flex min-w-32 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm ${style} ${href ? "transition-transform hover:-translate-y-0.5" : "cursor-not-allowed opacity-50"}`}
            >
              {label} <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectShowcase;