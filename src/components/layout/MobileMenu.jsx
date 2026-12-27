
import { useEffect } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useSelector } from "react-redux";

const translations = {
  en: {
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    services: "Services",
    experience: "Experience",
    contact: "Contact",
    startProject: "Let's work together",
    closeMenu: "Close menu",
  },
  ar: {
    home: "الرئيسية",
    about: "من أنا",
    skills: "مهاراتي",
    projects: "مشاريعي",
    services: "خدماتي",
    experience: "خبراتي",
    contact: "تواصل معي",
    startProject: "لنعمل معاً",
    closeMenu: "إغلاق القائمة",
  },
};

const links = [
  { key: "home", href: "#hero" },
  { key: "about", href: "#about" },
  { key: "projects", href: "#projects" },

  { key: "skills", href: "#skills" },
  { key: "services", href: "#services" },
  { key: "experience", href: "#experience" },
  { key: "contact", href: "#contact" },
];

function MobileMenu({
  isOpen,
  onClose,
  activeSection = "hero",
}) {
  const language = useSelector((state) => state.language.current);
  const t = translations[language] || translations.en;

  const isArabic = language === "ar";
  const shouldReduceMotion = useReducedMotion();

  // Close menu with Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Lock page scrolling only while the menu is open
  useEffect(() => {
    if (!isOpen) return;

    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [isOpen]);

  const motionDuration = shouldReduceMotion ? 0 : 0.3;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: motionDuration }}
          dir={isArabic ? "rtl" : "ltr"}
          className="
            fixed inset-0 z-[60]
            flex h-dvh min-h-[100svh] flex-col
            overflow-x-hidden overflow-y-auto
            bg-gradient-to-br
            from-[#3A1020] via-[#542334] to-[#783F55]
            px-5 py-5 text-[#FAF6F4]
            sm:px-7 sm:py-6
            lg:hidden
          "
          role="dialog"
          aria-modal="true"
          aria-label={isArabic ? "القائمة الرئيسية" : "Main menu"}
        >
          {/* Decorative background */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute -right-32 -top-32
              size-64 rounded-full
              bg-[#B58A9D]/15 blur-[80px]
              sm:size-80
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute -bottom-32 -left-28
              size-72 rounded-full
              bg-[#E7D9DF]/10 blur-[90px]
              sm:size-96
            "
          />

          {/* Header - without logo */}
          <div className="relative z-10 flex shrink-0 justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeMenu}
              className="
                flex size-9 items-center justify-center
                rounded-full border border-white/15
                text-[#FAF6F4]
                transition-all duration-300
                hover:rotate-90 hover:bg-white/10
                sm:size-10
              "
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav
            className="
              relative z-10 mx-auto flex w-full max-w-md
              flex-1 flex-col justify-center
              py-5
            "
          >
            {links.map((link, index) => {
              const isActive =
                activeSection === link.href.slice(1);

              return (
                <motion.a
                  key={link.key}
                  href={link.href}
                  onClick={onClose}
                  initial={{
                    opacity: 0,
                    x: shouldReduceMotion
                      ? 0
                      : isArabic
                        ? 18
                        : -18,
                  }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{
                    opacity: 0,
                    x: shouldReduceMotion
                      ? 0
                      : isArabic
                        ? 12
                        : -12,
                  }}
                  transition={{
                    duration: motionDuration,
                    delay: shouldReduceMotion ? 0 : index * 0.035,
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className={`
                    group flex items-center justify-between
                    border-b border-white/15
                    py-2.5
                    min-[400px]:py-3
                    sm:py-3.5
                    ${
                      isActive
                        ? "text-[#E7D9DF]"
                        : "text-[#FAF6F4] hover:text-[#E7D9DF]"
                    }
                  `}
                >
                  <span
                    className="
                      min-w-0 font-display
                      text-xl leading-tight
                      min-[400px]:text-2xl
                      sm:text-3xl
                      transition-transform duration-300
                      group-hover:translate-x-1
                    "
                  >
                    {t[link.key]}
                  </span>

                  <span
                    className={`
                      ms-3 shrink-0 font-body text-[10px]
                      sm:text-xs
                      ${
                        isActive
                          ? "text-[#E7D9DF]"
                          : "text-white/40"
                      }
                    `}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </motion.a>
              );
            })}
          </nav>

          {/* Contact link */}
          <motion.a
            href="#contact"
            onClick={onClose}
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 10,
            }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: motionDuration,
              delay: shouldReduceMotion ? 0 : 0.25,
            }}
            className="
              relative z-10 mx-auto mt-4
              inline-flex shrink-0 w-fit items-center gap-2
              rounded-full border border-white/20
              bg-white/10 px-4 py-2.5
              text-xs font-medium text-[#FAF6F4]
              backdrop-blur-md
              transition-all duration-300
              hover:border-white/40 hover:bg-white/15
              sm:px-5 sm:py-3 sm:text-sm
            "
          >
            {t.startProject}
            <ArrowUpRight size={16} />
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MobileMenu;
