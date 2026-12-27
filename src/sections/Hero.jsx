
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { motion, useReducedMotion } from "framer-motion";

import img from "../assets/images/myPersonalImage.jpeg";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import FluidSilkBackground from "../components/animations/FluidSilkBackground";

const translations = {
  en: {
    title1: "Shahd AL Esami",
    title2: "Full Stack Developer",
    description:
      "I transform ideas into elegant, practical, and scalable web solutions. I believe great software is about more than just functionality; it’s about creating meaningful digital experiences that solve real problems and make people’s lives easier.",
    primaryAction: "Explore My Work",
    secondaryAction: "Let's Talk",
    availability: "Available for opportunities",
    scroll: "SCROLL TO EXPLORE",
  },

  ar: {
    title1: "شهد العيسمي",
    title2: "مطوّرة تطبيقات ويب متكاملة",
    description:
      "أحوّل الأفكار إلى حلول ويب أنيقة وعملية وقابلة للتوسع. أؤمن أن البرمجيات المتميزة لا تقتصر على أداء وظائفها فحسب، بل تتمثل في قدرتها على تقديم تجارب رقمية ذات قيمة، وحل المشكلات الحقيقية، وجعل حياة الناس أكثر سهولة.",
    primaryAction: "استكشف أعمالي",
    secondaryAction: "لنتحدث",
    availability: "متاحة للفرص الجديدة",
    scroll: "اكتشف المزيد",
  },
};

/* -------------------------------- */
/* Typewriter                       */
/* -------------------------------- */

function TypewriterText({
  text,
  speed = 110,
  onComplete,
  reduceMotion = false,
}) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const onCompleteRef = useRef(onComplete);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    let index = 0;
    let timer;
    let cancelled = false;

    setDisplayedText("");
    setIsTyping(!reduceMotion);

    if (reduceMotion) {
      setDisplayedText(text);
      setIsTyping(false);
      onCompleteRef.current?.();
      return;
    }

    const type = () => {
      if (cancelled) return;

      index += 1;
      setDisplayedText(text.slice(0, index));

      if (index >= text.length) {
        setIsTyping(false);
        onCompleteRef.current?.();
        return;
      }

      timer = setTimeout(type, speed);
    };

    type();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [text, speed, reduceMotion]);

  return (
    <span>
      {displayedText}

      {isTyping && !reduceMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 0, 1] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="ms-2 inline-block h-[0.85em] w-[2px]
            translate-y-[0.08em] bg-[var(--accent-secondary)]"
        />
      )}
    </span>
  );
}

/* -------------------------------- */
/* Entrance Animations              */
/* -------------------------------- */

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 22,
    filter: "blur(7px)",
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

const badgeVariants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* -------------------------------- */
/* Hero                             */
/* -------------------------------- */

export default function Hero() {
  const language = useSelector(
    (state) => state.language.current
  );

  const isArabic = language === "ar";
  const content = translations[language] || translations.en;
  const reduce = useReducedMotion();

  const [isCompact, setIsCompact] = useState(false);

  const [loaderFinished, setLoaderFinished] = useState(
    () =>
      document.documentElement.dataset.loaderComplete === "true"
  );

  const [compactImageReady, setCompactImageReady] = useState(false);

  const [title1Complete, setTitle1Complete] = useState(false);
  const [title2Complete, setTitle2Complete] = useState(false);

  const [descriptionVisible, setDescriptionVisible] = useState(false);
  const [buttonsVisible, setButtonsVisible] = useState(false);
  const [imageVisible, setImageVisible] = useState(false);

  /* -------------------------------- */
  /* Responsive Detection             */
  /* -------------------------------- */

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1024px)");

    const updateScreen = () => {
      setIsCompact(mediaQuery.matches);
    };

    updateScreen();
    mediaQuery.addEventListener("change", updateScreen);

    return () => {
      mediaQuery.removeEventListener("change", updateScreen);
    };
  }, []);

  /* -------------------------------- */
  /* Splash Screen Completion         */
  /* -------------------------------- */

  useEffect(() => {
    const handleLoaderComplete = () => {
      setLoaderFinished(true);
    };

    window.addEventListener(
      "portfolio:loader-complete",
      handleLoaderComplete
    );

    if (
      document.documentElement.dataset.loaderComplete === "true"
    ) {
      setLoaderFinished(true);
    }

    return () => {
      window.removeEventListener(
        "portfolio:loader-complete",
        handleLoaderComplete
      );
    };
  }, []);

  /* -------------------------------- */
  /* Reset when language changes      */
  /* -------------------------------- */

  useEffect(() => {
    setTitle1Complete(false);
    setTitle2Complete(false);
    setDescriptionVisible(false);
    setButtonsVisible(false);
  }, [language]);

  /* -------------------------------- */
  /* Sequential Content Entrance      */
  /* -------------------------------- */

  useEffect(() => {
    if (!title2Complete) return;

    if (reduce) {
      setDescriptionVisible(true);
      setButtonsVisible(true);

      if (!isCompact) {
        setImageVisible(true);
      }

      return;
    }

    const timers = [
      setTimeout(() => setDescriptionVisible(true), 100),
      setTimeout(() => setButtonsVisible(true), 350),
    ];

    if (!isCompact) {
      timers.push(
        setTimeout(() => setImageVisible(true), 600)
      );
    }

    return () => timers.forEach(clearTimeout);
  }, [title2Complete, reduce, isCompact]);

  /* -------------------------------- */
  /* Content Start Condition           */
  /* -------------------------------- */

  const canStartTyping =
    loaderFinished && (!isCompact || compactImageReady);

  const shouldShowImage =
    loaderFinished && (isCompact || imageVisible);

  /* -------------------------------- */
  /* Render                           */
  /* -------------------------------- */

  return (
    <section
      id="hero"
      className="relative isolate min-h-[calc(100svh-5rem)]
        w-full overflow-hidden"
    >
      <FluidSilkBackground />

      <Container>
        <div
          className="relative flex min-h-[calc(100svh-5rem)]
            flex-col justify-center py-16
            sm:py-20 lg:py-24 xl:py-32"
        >
          <div
            className={`grid grid-cols-1 items-center gap-10
              sm:gap-12 min-[1025px]:grid-cols-[1.2fr_0.8fr]
              min-[1025px]:gap-12 xl:gap-16
              ${isArabic ? "min-[1025px]:[direction:rtl]" : ""}`}
          >
            {/* Image */}

            {shouldShowImage && (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={revealVariants}
                onAnimationComplete={() => {
                  if (isCompact) {
                    setCompactImageReady(true);
                  }
                }}
                className="relative z-10 order-1 mx-auto flex
                  w-full max-w-[230px] items-center justify-center
                  sm:max-w-[290px] md:max-w-[340px]
                  min-[1025px]:order-2 min-[1025px]:max-w-none"
              >
                <div
                  className="relative aspect-square w-full
                    max-w-[420px] rounded-full
                    border border-[var(--border-primary)]
                    bg-[var(--bg-card)]/20 p-3
                    sm:p-4 md:p-5 backdrop-blur-sm"
                >
                  <div
                    className="flex h-full w-full items-center
                      justify-center overflow-hidden rounded-full
                      border border-[var(--border-secondary)]
                      bg-[var(--accent-soft)]/40"
                  >
                    <img
                      src={img}
                      alt="Shahd AL Esami"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Main Content */}

            <div
              className="relative z-10 order-2 min-w-0
                min-[1025px]:order-1"
            >
              {/* Availability Badge */}

              {loaderFinished && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={badgeVariants}
                  className={`mb-6 flex items-center gap-3
                    sm:mb-7
                    ${isArabic ? "flex-row-reverse justify-center min-[1025px]:justify-start" : "justify-center min-[1025px]:justify-start"}`}
                  dir={isArabic ? "rtl" : "ltr"}
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span
                      className="absolute inline-flex h-full w-full
                        animate-ping rounded-full
                        bg-emerald-500 opacity-40"
                    />
                    <span
                      className="relative inline-flex h-2.5 w-2.5
                        rounded-full bg-emerald-500"
                    />
                  </span>

                  <span
                    className="text-xs font-medium tracking-wide
                      text-[var(--text-secondary)] sm:text-sm"
                  >
                    {content.availability}
                  </span>
                </motion.div>
              )}

              {/* Titles */}

              <div
                dir={isArabic ? "rtl" : "ltr"}
           className={`
  mx-auto max-w-4xl font-display
  text-3xl font-medium leading-[1.15]
  tracking-tight text-[var(--heading-primary)]
  min-[400px]:text-4xl
  sm:text-5xl md:text-6xl xl:text-8xl
  min-[1025px]:mx-0
  ${isCompact
    ? "text-center min-[1025px]:text-start"
    : "text-start"}
`}
              >
                <h1 className="block">
                  {canStartTyping && (
                    <TypewriterText
                      key={`${language}-title1`}
                      text={content.title1}
                      speed={65}
                      reduceMotion={reduce}
                      onComplete={() => setTitle1Complete(true)}
                    />
                  )}
                </h1>

                {title1Complete && (
                  <h2 className="mt-2 block">
                    <TypewriterText
                      key={`${language}-title2`}
                      text={content.title2}
                      speed={65}
                      reduceMotion={reduce}
                      onComplete={() => setTitle2Complete(true)}
                    />

                    {title2Complete && (
                      <span className="text-[var(--accent-secondary)]">
                        .
                      </span>
                    )}
                  </h2>
                )}
              </div>

              {/* Description */}

              {descriptionVisible && (
                <motion.p
                  initial="hidden"
                  animate="visible"
                  variants={revealVariants}
                  dir={isArabic ? "rtl" : "ltr"}
                  className={`mx-auto mt-6 max-w-xl text-base
                    leading-8 
                    sm:mt-8 sm:text-lg
                    min-[1025px]:mx-0
                    ${isCompact ? "text-center min-[1025px]:text-start" : "text-start"}`}
                >
                  {content.description}
                </motion.p>
              )}

              {/* Buttons */}

              {buttonsVisible && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={revealVariants}
                  className={`mt-7 flex flex-wrap items-center gap-4
                    sm:mt-8
                    ${isCompact ? "justify-center min-[1025px]:justify-start" : "justify-start"}
                    ${isArabic ? "flex-row-reverse" : ""}`}
                >
                  <Button
                    to="/projects"
                    size="lg"
                    showArrow
                  >
                    {content.primaryAction}
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
