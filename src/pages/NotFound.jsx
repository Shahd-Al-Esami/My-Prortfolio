
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Home,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Button from "../components/common/Button";

import Container from "../components/common/Container";

const translations = {
  en: {
    eyebrow: "LOST IN THE DIGITAL SPACE",
    title: "Page not found",
    description:
      "The page you're looking for may have been moved, deleted, or never existed.",
    button: "Back to Home",
    secondary: "Explore my work",
    number: "404",
  },

  ar: {
    eyebrow: "يبدو أنك وصلت إلى طريق مسدود",
    title: "الصفحة غير موجودة",
    description:
      "عذراً، الصفحة التي تبحث عنها غير متاحة حالياً. ربما تم نقلها أو حذفها.",
    button: "العودة للرئيسية",
    secondary: "استكشف أعمالي",
    number: "404",
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function NotFound() {
  const language = useSelector(
    (state) => state.language.current
  );

  const isArabic = language === "ar";
  const t = translations[language] || translations.en;
  const reduceMotion = useReducedMotion();

  const variants = reduceMotion
    ? {
        hidden: { opacity: 1, y: 0, filter: "blur(0px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)" },
      }
    : itemVariants;

  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="
        relative isolate flex min-h-screen
        items-center justify-center overflow-hidden
        bg-[var(--bg-primary)]
        px-5 py-24
        text-[var(--text-primary)]
      "
    >
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -top-40
          start-1/2 -z-10 size-[30rem]
          -translate-x-1/2 rounded-full
          bg-[var(--accent-secondary)]/10
          blur-[120px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -bottom-48
          -end-40 -z-10 size-[28rem]
          rounded-full bg-[var(--accent-primary)]/10
          blur-[120px]
        "
      />

   

      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="
            mx-auto flex max-w-3xl
            flex-col items-center text-center
          "
        >
          {/* Eyebrow */}
          <motion.div variants={variants}>
            <span
              className="
                inline-flex items-center gap-3
                text-[10px] font-semibold
                tracking-[0.3em]
                text-[var(--accent-secondary)]
                sm:text-xs
              "
            >
              <span className="h-px w-8 bg-[var(--accent-secondary)]" />
              {t.eyebrow}
              <span className="h-px w-8 bg-[var(--accent-secondary)]" />
            </span>
          </motion.div>

          {/* 404 Number */}
          <motion.div
            variants={variants}
            className="relative my-5 sm:my-8"
          >
            <span
              aria-hidden="true"
              className="
                absolute inset-0 select-none
                font-display text-[clamp(10rem,28vw,22rem)]
                font-semibold leading-none
                text-[var(--accent-secondary)]/10
                blur-2xl
              "
            >
              404
            </span>

            <h1
              className="
                relative select-none
                font-display
                text-[clamp(9rem,25vw,19rem)]
                font-medium leading-[0.85]
                tracking-[-0.06em]
                text-[var(--heading-primary)]
              "
            >
              4
              <span className="text-[var(--accent-secondary)]">
                0
              </span>
              4
            </h1>

            <div
              aria-hidden="true"
              className="
                absolute -bottom-3 start-1/2
                h-px w-2/3 -translate-x-1/2
                bg-gradient-to-r from-transparent
                via-[var(--accent-secondary)]
                to-transparent
              "
            />
          </motion.div>

          {/* Text */}
          <motion.div variants={variants}>
            <h2
              className="
                font-display text-3xl font-medium
                text-[var(--heading-primary)]
                sm:text-4xl md:text-5xl
              "
            >
              {t.title}
              <span className="text-[var(--accent-secondary)]">
                .
              </span>
            </h2>

            <p
              className="
                mx-auto mt-5 max-w-lg
                text-sm leading-8
                text-[var(--text-secondary)]
                sm:text-base
              "
            >
              {t.description}
            </p>
          </motion.div>

          {/* Actions */}
          <motion.div
            variants={variants}
            className="
              mt-9 flex flex-wrap
              items-center justify-center gap-4
            "
          >
            {/* <Link
              to="/"
              className="
                group inline-flex items-center
                justify-center gap-3 rounded-full
                bg-[var(--accent-primary)]
                px-7 py-4 text-sm font-medium
                !text-white
                shadow-lg shadow-[var(--glow-primary)]
                transition-all duration-300
                hover:-translate-y-1
                hover:brightness-110
                hover:shadow-xl
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[var(--accent-secondary)]
                focus-visible:ring-offset-2
              "
            >
              <Home size={17} />

              <span>{t.button}</span>

              <Arrow
                size={16}
                className="
                  transition-transform duration-300
                  group-hover:-translate-x-1
                  rtl:rotate-180
                "
              />
            </Link> */}
<Button    to="/" icon={Home}   className="
                group inline-flex items-center
                justify-center gap-3 rounded-full
                bg-[var(--accent-primary)]
                px-7 py-4 text-sm font-medium
                !text-white
                shadow-lg shadow-[var(--glow-primary)]
                transition-all duration-300
                hover:-translate-y-1
                hover:brightness-110
                hover:shadow-xl
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[var(--accent-secondary)]
                focus-visible:ring-offset-2
              ">
    <span>{t.button}</span>
      
</Button>
          
             
          </motion.div>

          {/* Bottom Label */}
       
        </motion.div>
      </Container>
    </main>
  );
}
