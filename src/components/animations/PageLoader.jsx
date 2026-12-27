
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { useSelector } from "react-redux";

import logo from "../../assets/logo-cream.svg";

const translations = {
  en: {
    name: "Shahd Al Esami",
    role: "FULL STACK DEVELOPER",
  },
  ar: {
    name: "شهد العيسمي",
    role: "مطورة Full Stack",
  },
};

const ease = [0.76, 0, 0.24, 1];

function PageLoader() {
  const [isVisible, setIsVisible] = useState(true);

  const language = useSelector((state) => state.language.current);
  const reduce = useReducedMotion();

  const t = translations[language] || translations.en;
  const isArabic = language === "ar";

  const progress = useMotionValue(0);
  const originalOverflow = useRef("");

  useEffect(() => {
    originalOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let cancelled = false;
    let controls;
    const timers = [];

    const wait = (ms) =>
      new Promise((resolve) => {
        const timer = setTimeout(resolve, ms);
        timers.push(timer);
      });

    const moveTo = (value, seconds) => {
      controls?.stop();

      controls = animate(progress, value, {
        duration: seconds,
        ease: "easeOut",
      });
    };

    // Wait for fonts and non-lazy images.
    const images = Array.from(document.images)
      .filter((img) => img.loading !== "lazy")
      .map((img) => {
        if (img.complete) {
          return Promise.resolve();
        }

        return new Promise((resolve) => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
        });
      });

    const tasks = [document.fonts.ready, ...images];

    let done = 0;
    let finished = false;

    const tracked = tasks.map((task) =>
      task.then(() => {
        done += 1;

        if (!cancelled && !finished) {
          moveTo((done / tasks.length) * 0.9, 0.8);
        }
      })
    );


const run = async () => {
  await Promise.all([
    Promise.race([
      Promise.all(tracked),
      wait(6000),
    ]),
    wait(reduce ? 300 : 1600),
  ]);

  if (cancelled) return;

  finished = true;

  moveTo(1, reduce ? 0 : 0.5);

  await wait(reduce ? 0 : 750);

  if (cancelled) return;

  // Start the splash screen exit animation.
  setIsVisible(false);

  // Let the exit animation begin, then notify Hero.
  if (!reduce) {
    await wait(1800);
  }

  if (cancelled) return;

  document.documentElement.dataset.loaderComplete = "true";

  window.dispatchEvent(
    new Event("portfolio:loader-complete")
  );
};


    run();

    return () => {
      cancelled = true;

      controls?.stop();

      timers.forEach(clearTimeout);

      document.body.style.overflow =
        originalOverflow.current;
    };
  }, [reduce, progress]);

  // Called only after the complete exit animation finishes.
  const handleExitComplete = () => {
    document.body.style.overflow =
      originalOverflow.current;

    // Save completion in case Hero mounts after the event.
    // document.documentElement.dataset.loaderComplete = "true";

 ;
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {isVisible && (
        <motion.div
          key="page-loader"
          role="status"
          aria-label="Loading"
          exit="exit"
          initial={{
            "--hole": "-35vmax",
            opacity: 1,
          }}
          animate={{
            "--hole": "-35vmax",
            opacity: 1,
          }}
          variants={{
            exit: reduce
              ? {
                  opacity: 0,
                  transition: { duration: 0.2 },
                }
              : {
                  "--hole": "85vmax",
                  transition: {
                    duration: 2.6,
                    delay: 0.5,
                    ease: [0.45, 0, 0.25, 1],
                  },
                },
          }}
          style={{
            maskImage:
              "radial-gradient(circle at center, transparent var(--hole), black calc(var(--hole) + 35vmax))",
            WebkitMaskImage:
              "radial-gradient(circle at center, transparent var(--hole), black calc(var(--hole) + 35vmax))",
          }}
          className="fixed inset-0 z-[9999] overflow-hidden bg-[#170C10] text-[#FAF6F4]"
        >
          <motion.div
            variants={{
              exit: {
                opacity: 0,
                scale: reduce ? 1 : 1.08,
                filter: reduce ? "blur(0px)" : "blur(8px)",
                transition: {
                  duration: reduce ? 0 : 0.8,
                  ease: "easeInOut",
                },
              },
            }}
            className="relative z-20 flex h-full flex-col items-center justify-center px-6 text-center"
          >
            {/* Background glow */}
            <div className="absolute h-[28rem] w-[28rem] rounded-full bg-[#8A2B4C]/30 blur-[120px]" />

            {/* Logo and progress ring */}
            <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="48"
                  fill="none"
                  stroke="#C9A0B0"
                  strokeOpacity="0.15"
                  strokeWidth="0.4"
                />

                <motion.circle
                  cx="50"
                  cy="50"
                  r="48"
                  fill="none"
                  stroke="#C9A0B0"
                  strokeWidth="0.8"
                  style={{ pathLength: progress }}
                />
              </svg>

              <motion.img
                src={logo}
                alt=""
                initial={{
                  clipPath: reduce
                    ? "inset(0% 0 0 0)"
                    : "inset(100% 0 0 0)",
                  scale: reduce ? 1 : 1.15,
                }}
                animate={{
                  clipPath: "inset(0% 0 0 0)",
                  scale: 1,
                }}
                transition={{
                  duration: reduce ? 0 : 1.4,
                  delay: reduce ? 0 : 0.2,
                  ease,
                }}
                className="w-40 sm:w-48"
              />
            </div>

            {/* Name */}
            <div className="relative mt-10 overflow-hidden pb-2">
              <motion.h1
                dir={isArabic ? "rtl" : "ltr"}
                initial={{
                  y: reduce ? 0 : "110%",
                }}
                animate={{ y: 0 }}
                transition={{
                  duration: reduce ? 0 : 0.9,
                  delay: reduce ? 0 : 0.6,
                  ease,
                }}
                className={`font-display text-4xl leading-snug sm:text-6xl ${
                  isArabic ? "" : "tracking-[0.08em]"
                }`}
              >
                {t.name}
              </motion.h1>
            </div>

            {/* Role */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: reduce ? 0 : 1.1,
                duration: 0.6,
              }}
              className={`mt-4 text-xs text-[#C9A0B0] ${
                isArabic ? "" : "tracking-[0.4em]"
              }`}
            >
              {t.role}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PageLoader;