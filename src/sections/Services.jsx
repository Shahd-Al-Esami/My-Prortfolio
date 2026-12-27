
import { useRef, useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Code2,
  PanelsTopLeft,
  Smartphone,
  Workflow,
} from "lucide-react";

import Container from "../components/common/Container";
import Button from "../components/common/Button";

const icons = [PanelsTopLeft, Code2, Smartphone, Workflow];

const translations = {
  en: {
    title: "My Services",
    cta: "Let's discuss your idea",
    services: [
      [
        "Frontend Development",
        "Creating modern, responsive, and interactive interfaces using React and modern frontend technologies.",
        "React · JavaScript · Tailwind CSS",
      ],
      [
        "Web Development",
        "Building structured web applications with attention to performance, usability, and maintainable code.",
        "Web Apps · Clean Code · Components",
      ],
      [
        "Responsive Design",
        "Making digital experiences feel natural and consistent across mobile, tablet, and desktop screens.",
        "Responsive UI · Accessibility · UX",
      ],
      [
        "API Integration",
        "Connecting frontend interfaces with APIs to display and manage dynamic application data.",
        "REST APIs · JSON · Integration",
      ],
    ],
  },

  ar: {
    title: "خدماتي",
    cta: "لنتحدث عن فكرتك",
    services: [
      [
        "تطوير الواجهات",
        "إنشاء واجهات حديثة ومتجاوبة وتفاعلية باستخدام React وتقنيات الواجهات الحديثة.",
        "React · JavaScript · Tailwind CSS",
      ],
      [
        "تطوير تطبيقات الويب",
        "بناء تطبيقات ويب منظمة مع الاهتمام بالأداء وسهولة الاستخدام وقابلية صيانة الكود.",
        "تطبيقات ويب · كود نظيف · مكونات",
      ],
      [
        "التصميم المتجاوب",
        "تقديم تجربة رقمية متناسقة على شاشات الهواتف والأجهزة اللوحية والحواسيب.",
        "واجهات متجاوبة · سهولة الوصول · تجربة المستخدم",
      ],
      [
        "ربط واجهات API",
        "ربط الواجهات الأمامية مع واجهات API لعرض بيانات التطبيقات الديناميكية وإدارتها.",
        "REST APIs · JSON · تكامل",
      ],
    ],
  },
};

// Starting positions of the cards on the floor
const table = [
  { x: -170, row: -90, rotateZ: -8 },
  { x: 170, row: -90, rotateZ: 6 },
  { x: -170, row: 0, rotateZ: 5 },
  { x: 170, row: 0, rotateZ: -7 },
];

function Services() {
  const language = useSelector((state) => state.language.current);
  const t = translations[language] || translations.en;

  const isArabic = language === "ar";
  const reduce = useReducedMotion();

  const ref = useRef(null);

  // Start animation when the section enters the viewport
  const open = useInView(ref, {
    once: true,
    amount: 0.2,
  });

  // Desktop breakpoint: 1024px and above
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const updateScreen = () => {
      setIsDesktop(mediaQuery.matches);
    };

    updateScreen();
    mediaQuery.addEventListener("change", updateScreen);

    return () => {
      mediaQuery.removeEventListener("change", updateScreen);
    };
  }, []);

  const pitch = 176;
  const spread = isDesktop ? 1 : 0.45;

  return (
    <section
      id="services"
      dir={isArabic ? "rtl" : "ltr"}
      className="
        w-full overflow-hidden
        bg-[var(--bg-primary)]
        py-24 sm:py-32
      "
    >
      <Container>
        {/* Heading */}
        <h2
          className="
            mb-16 text-center
            font-display text-5xl
            text-[var(--heading-primary)]
            sm:text-6xl
          "
        >
          {t.title}
        </h2>

        {/* Services List */}
        <ul
          ref={ref}
          className="
            mx-auto grid w-full
            max-w-2xl grid-cols-1
            gap-4
          "
        >
          {t.services.map(([title, text, tags], i) => {
            const Icon = icons[i];
            const seat = table[i];

            // Cards lying on the floor
            const floor = {
              x: seat.x * spread,
              y: (3 - i) * pitch + seat.row,
              rotateX: 76,
              rotateZ: seat.rotateZ,
              scale: 0.45,
            };

            // Final standing position
            const flat = {
              x: 0,
              y: 0,
              rotateX: 0,
              rotateZ: 0,
              scale: 1,
            };

            // Wake up, stand, then line up
            const rise = {
              x: [floor.x, floor.x, 0],
              y: [floor.y, floor.y - 50, 0],
              rotateX: [76, 0, 0],
              rotateZ: [seat.rotateZ, 0, 0],
              scale: [0.45, 0.55, 1],
            };

            const delay = 0.2 + i * 0.45;

            // Mobile/tablet: normal stacked layout
            // Desktop: 3D floor animation
            const initialState =
              reduce || !isDesktop
                ? flat
                : floor;

            const animatedState =
              reduce || !isDesktop
                ? flat
                : open
                  ? rise
                  : floor;

            return (
              <motion.li
                key={title}
                className={`
                  relative w-full
                  ${
                    isDesktop
                      ? "h-40"
                      : "min-h-[170px]"
                  }
                `}
                style={
                  isDesktop
                    ? {
                        transformPerspective: 900,
                        transformOrigin: "50% 100%",
                        zIndex: 4 - i,
                      }
                    : undefined
                }
                initial={initialState}
                animate={animatedState}
                transition={{
                  duration:
                    reduce || !isDesktop ? 0 : 0.9,
                  delay:
                    open && isDesktop && !reduce
                      ? delay
                      : 0,
                  ease: "easeInOut",
                  times: [0, 0.45, 1],
                }}
              >
                {/* Service Card */}
            
{/* Service Card */}
<article
  className="
    group relative isolate
    flex h-full w-full items-center gap-5
    overflow-hidden
    rounded-2xl
    border border-[var(--border-primary)]
    bg-[var(--bg-card)]
    p-6
    shadow-xl
    transition-all duration-500
    hover:-translate-y-1
    hover:border-[var(--accent-secondary)]
    hover:shadow-[0_15px_40px_var(--glow-primary)]
  "
>
  {/* Decorative Background */}
  <div
    aria-hidden="true"
    className="
      pointer-events-none absolute
      -right-12 -top-14
      size-40 rounded-full
      border border-[var(--accent-secondary)]/20
      transition-transform duration-700
      group-hover:scale-125
    "
  />

  <div
    aria-hidden="true"
    className="
      pointer-events-none absolute
      -right-6 -top-8
      size-24 rounded-full
      border border-[var(--accent-secondary)]/20
      transition-transform duration-700
      group-hover:scale-125
    "
  />

  <div
    aria-hidden="true"
    className="
      pointer-events-none absolute
      -bottom-16 left-1/3
      size-36 rounded-full
      bg-[var(--accent-soft)]/30
      blur-3xl
      transition-opacity duration-500
      group-hover:opacity-100
      opacity-50
    "
  />

  {/* Decorative Number */}
  <span
    className="
      absolute right-6 top-5
      font-display text-sm
      tracking-[0.2em]
      text-[var(--accent-secondary)]
      opacity-70
    "
  >
    {String(i + 1).padStart(2, "0")}
  </span>

  {/* Icon */}
  <div
    className="
      relative z-10
      flex size-14 shrink-0
      items-center justify-center
      rounded-2xl
      border border-[var(--accent-secondary)]/30
      bg-[var(--accent-soft)]
      text-[var(--accent-primary)]
      shadow-inner
      transition-all duration-500
      group-hover:rotate-[-6deg]
      group-hover:scale-110
      group-hover:shadow-lg
    "
  >
    <Icon size={25} strokeWidth={1.4} />

    <span
      className="
        absolute -right-1 -top-1
        size-2 rounded-full
        bg-[var(--accent-secondary)]
        shadow-[0_0_10px_var(--glow-primary)]
      "
    />
  </div>

  {/* Content */}
  <div className="relative z-10 min-w-0 flex-1">
    <div className="mb-2 flex items-center gap-2">
      <span className="h-px w-5 bg-[var(--accent-secondary)]" />
      <span
        className="
          text-[9px] font-semibold
          uppercase tracking-[0.2em]
          text-[var(--accent-secondary)]
        "
      >
        SERVICE {String(i + 1).padStart(2, "0")}
      </span>
    </div>

    <h3
      className="
        font-display text-2xl
        text-[var(--heading-primary)]
        transition-colors duration-300
        group-hover:text-[var(--accent-primary)]
      "
    >
      {title}
    </h3>

    <p
      className="
        mt-2 text-sm leading-6
        text-[var(--text-secondary)]
      "
    >
      {text}
    </p>

    <div
      className="
        mt-3 flex items-center gap-2
        flex-wrap
      "
    >
      <span
        className="
          h-px w-5 bg-[var(--accent-secondary)]/60
        "
      />
      <p
        className="
          text-xs
          text-[var(--text-muted)]
        "
      >
        {tags}
      </p>
    </div>
  </div>

  {/* Hover Shine */}
  <div
    aria-hidden="true"
    className="
      pointer-events-none absolute
      inset-0 -translate-x-full
      bg-gradient-to-r
      from-transparent
      via-white/[0.04]
      to-transparent
      transition-transform duration-1000
      group-hover:translate-x-full
    "
  />
</article>


                {/* Back of the paper */}
                {isDesktop && (
                  <motion.div
                    aria-hidden="true"
                    initial={{
                      opacity: reduce ? 0 : 1,
                    }}
                    animate={{
                      opacity: open || reduce ? 0 : 1,
                    }}
                    transition={{
                      duration: 0.25,
                      delay:
                        open && !reduce
                          ? delay + 0.2
                          : 0,
                    }}
                    className="
                      pointer-events-none
                      absolute inset-0
                      flex items-center justify-center
                      rounded-2xl
                      border-8 border-[#C9A0B0]
                      bg-[#6D1F3A]
                      font-display text-7xl
                      text-[#FAF6F4]
                    "
                  >
                    S
                  </motion.div>
                )}
              </motion.li>
            );
          })}
        </ul>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <Button
            href="#contact"
            variant="primary"
            showArrow
          >
            {t.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default Services;
