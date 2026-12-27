
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";

function ProjectShowcase({ project, language }) {
  const isArabic = language === "ar";
  const reduce = useReducedMotion();

  const ref = useRef(null);
  const slider = useRef(null);
  const dragged = useRef(false);

  const [imageFailed, setImageFailed] = useState(false);

  const title =
    project.title?.[language] || project.title?.en || "";

  const description =
    project.description?.[language] || project.description?.en || "";

  const technologies = project.technologies || [];

  const code =
    project.code ||
    `import React from "react";

function Project() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ContentSection />
      <Footer />
    </main>
  );
}

export default Project;`;

  // Comparison position
  const position = useMotionValue(reduce ? 50 : 5);

  const codeClip = useTransform(
    position,
    (value) => `inset(0 0 0 ${value}%)`
  );

  const lineLeft = useTransform(
    position,
    (value) => `${value}%`
  );

  // Scroll-based comparison animation
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "center 45%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (!dragged.current && !reduce) {
      position.set(5 + value * 95);
    }
  });

  // Sync slider with comparison position
  useEffect(() => {
    const unsubscribe = position.on("change", (value) => {
      if (slider.current) {
        slider.current.value = value;
      }
    });

    return unsubscribe;
  }, [position]);

  // Reset when project changes
  useEffect(() => {
    setImageFailed(false);
    dragged.current = false;
    position.set(reduce ? 50 : 5);
  }, [project.id, position, reduce]);

  const links = [
    {
      label: "GitHub",
      href: project.githubUrl,
      variant: "outline",
    },
    {
      label: isArabic ? "معاينة المشروع" : "Live Preview",
      href: project.liveUrl,
      variant: "primary",
    },
  ];

  return (
    <article
      ref={ref}
      dir={isArabic ? "rtl" : "ltr"}
      className="
        w-full min-w-0 overflow-hidden
        rounded-2xl sm:rounded-3xl
        border border-[var(--border-primary)]
        bg-[var(--bg-card)]
        shadow-xl
      "
    >
      {/* IMAGE COMPARISON AREA */}
      <div
        dir="ltr"
        className="
          relative isolate
          aspect-[4/3] sm:aspect-[16/9]
          w-full overflow-hidden
          bg-[#170C10]
        "
      >
        {/* Original Project Image */}
        {project.image && !imageFailed ? (
          <img
            src={project.image}
            alt={title}
            loading="lazy"
            onError={() => setImageFailed(true)}
            draggable="false"
            className="
              absolute inset-0
              block h-full w-full
              object-cover object-top
              select-none
            "
          />
        ) : (
          <div
            className="
              absolute inset-0
              flex items-center justify-center
              bg-gradient-to-br
              from-[#E3CDD5] to-[#A87C8F]
              px-5 text-center
              font-display text-3xl
              text-[#3A1020]
              sm:text-5xl
            "
          >
            {title}
          </div>
        )}

        {/* CODE CURTAIN */}
        <motion.div
          style={{ clipPath: codeClip }}
          className="
            absolute inset-0 z-10
            h-full w-full
            overflow-hidden
            bg-[#170C10]
            will-change-[clip-path]
          "
        >
          {/* Code Editor Background */}
          <div className="absolute inset-0 overflow-hidden bg-[#170C10]">

            {/* Editor Header */}
            <div
              className="
                absolute inset-x-0 top-0 z-10
                flex h-8 items-center
                gap-1.5
                border-b border-white/10
                bg-[#211219]
                px-3
                sm:h-10 sm:px-5
              "
            >
              <span className="size-2 rounded-full bg-[#E56B75]" />
              <span className="size-2 rounded-full bg-[#E6B75A]" />
              <span className="size-2 rounded-full bg-[#79B68A]" />

              <div className="ms-2 flex items-center gap-1.5 text-[8px] text-[#C9A0B0] sm:text-[10px]">
                <Code2 size={11} />
                <span>project.jsx</span>
              </div>

              <span className="ms-auto text-[7px] text-white/30 sm:text-[9px]">
                JSX
              </span>
            </div>

            {/* Dense Code */}
            <pre
              className="
                absolute inset-0
                m-0 box-border
                h-full w-full
                overflow-hidden
                whitespace-pre
                px-3 pb-3 pt-10
                font-mono
                text-[7px]
                leading-[1.35]
                text-[#D9B6C3]
                sm:px-5 sm:pb-5 sm:pt-12
                sm:text-[9px]
                sm:leading-[1.45]
                md:text-[10px]
                md:leading-[1.5]
              "
            >
              <code>{code}</code>
            </pre>
          </div>
        </motion.div>

        {/* COMPARISON LINE */}
        <motion.div
          aria-hidden="true"
          style={{ left: lineLeft }}
          className="
            pointer-events-none
            absolute inset-y-0 z-20
            w-0.5
            -translate-x-1/2
            bg-[#A65F7D]
            shadow-[0_0_12px_rgba(166,95,125,0.6)]
          "
        >
          <span
            className="
              absolute left-1/2 top-1/2
              flex size-9
              -translate-x-1/2
              -translate-y-1/2
              items-center justify-center
              rounded-full
              border-2 border-[#FAF6F4]
              bg-[#542334]
              text-sm font-semibold
              text-white
              shadow-lg
              sm:size-11 sm:text-base
            "
          >
            ‹›
          </span>
        </motion.div>

        {/* DRAG SLIDER */}
        <input
          ref={slider}
          type="range"
          min="0"
          max="100"
          step="0.5"
          defaultValue={position.get()}
          onChange={(event) => {
            dragged.current = true;
            position.set(Number(event.target.value));
          }}
          aria-label={
            isArabic
              ? "قارن بين الكود والواجهة"
              : "Compare code and interface"
          }
          className="
            absolute inset-0 z-30
            m-0 h-full w-full
            cursor-ew-resize
            touch-pan-y
            opacity-0
          "
        />

        {/* IMAGE LABELS */}
        <div
          className="
            pointer-events-none
            absolute bottom-3 left-3 z-20
            rounded-full
            bg-black/50
            px-3 py-1
            text-[8px] font-medium
            text-white backdrop-blur-md
            sm:bottom-4 sm:left-4
            sm:text-[10px]
          "
        >
          CODE
        </div>

        <div
          className="
            pointer-events-none
            absolute bottom-3 right-3 z-20
            rounded-full
            bg-black/50
            px-3 py-1
            text-[8px] font-medium
            text-white backdrop-blur-md
            sm:bottom-4 sm:right-4
            sm:text-[10px]
          "
        >
          PREVIEW
        </div>
      </div>

      {/* PROJECT DETAILS */}
      <div className="min-w-0 p-5 sm:p-7 md:p-9">
        <div
          className="
            flex flex-col gap-5
            lg:flex-row
            lg:items-end
            lg:justify-between
          "
        >
          {/* Project Information */}
          <div className="min-w-0 max-w-2xl">
            <p
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.2em]
                text-[var(--accent-secondary)]
                sm:text-xs
              "
            >
              {project.category}
            </p>

            <h3
              className="
                mt-2 break-words
                font-display
                text-2xl
                text-[var(--heading-primary)]
                sm:text-3xl md:text-4xl
              "
            >
              {title}
            </h3>

            <p
              className="
                mt-3
                text-xs leading-6
                text-[var(--text-secondary)]
                sm:text-sm sm:leading-7
              "
            >
              {description}
            </p>

            {/* Technologies */}
            <div className="mt-4 flex flex-wrap gap-2">
              {technologies.map((item) => (
                <span
                  key={item}
                  className="
                    rounded-full
                    border border-[var(--border-primary)]
                    bg-[var(--bg-secondary)]
                    px-3 py-1.5
                    text-[10px]
                    text-[var(--text-secondary)]
                    sm:text-xs
                  "
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Project Links */}
          <div
            className="
              flex w-full flex-wrap gap-2
              border-t border-[var(--border-primary)]
              pt-5
              lg:w-auto lg:shrink-0
              lg:border-t-0 lg:pt-0
            "
          >
            {links.map((link) => {
              const isPrimary = link.variant === "primary";

              return (
                <a
                  key={link.label}
                  href={link.href || undefined}
                  target={link.href ? "_blank" : undefined}
                  rel={link.href ? "noopener noreferrer" : undefined}
                  aria-disabled={!link.href}
                  tabIndex={link.href ? 0 : -1}
                  className={`
                    inline-flex min-w-0
                    items-center justify-center gap-2
                    rounded-full
                    px-4 py-2.5
                    text-xs font-medium
                    transition-all duration-300
                    sm:px-5 sm:py-3 sm:text-sm
                    ${
                      isPrimary
                        ? "bg-[var(--accent-primary)] text-white hover:brightness-110"
                        : "border border-[var(--accent-primary)] text-[var(--accent-primary)] hover:bg-[var(--accent-soft)]"
                    }
                    ${
                      link.href
                        ? "hover:-translate-y-0.5"
                        : "cursor-not-allowed opacity-40"
                    }
                  `}
                >
                  {link.label}
                  <ArrowUpRight size={15} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectShowcase;
