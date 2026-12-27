
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Moon, Sun, Languages } from "lucide-react";
import { motion } from "framer-motion";

import BrandLogo from "../common/BrandLogo";
import MobileMenu from "./MobileMenu";

import { toggleTheme } from "../../redux/slices/themeSlice";
import { toggleLanguage } from "../../redux/slices/languageSlice";
import {
  toggleMenu,
  closeMenu,
} from "../../redux/slices/uiSlice";

const translations = {
  en: {
    links: [
      { label: "Home", href: "#hero" },
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },

      { label: "Skills", href: "#skills" },
      { label: "Services", href: "#services" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    theme: "Toggle theme",
    language: "Switch language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    navigation: "Main navigation",
  },

  ar: {
    links: [
      { label: "الرئيسية", href: "#hero" },
      { label: "من أنا", href: "#about" },
      { label: "المشاريع", href: "#projects" },

      { label: "المهارات", href: "#skills" },
      { label: "الخدمات", href: "#services" },
      { label: "الخبرات", href: "#experience" },
      { label: "تواصل معي", href: "#contact" },
    ],
    theme: "تغيير المظهر",
    language: "تغيير اللغة",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    navigation: "القائمة الرئيسية",
  },
};

function Navbar() {
  const dispatch = useDispatch();

  const theme = useSelector((state) => state.theme.mode);
  const language = useSelector((state) => state.language.current);
  const isMenuOpen = useSelector((state) => state.ui.isMenuOpen);

  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  const isArabic = language === "ar";
  const isDark = theme === "dark";

  const t = useMemo(
    () => translations[language] || translations.en,
    [language]
  );

  // Active section tracking
  useEffect(() => {
    const sectionIds = t.links.map((link) =>
      link.href.slice(1)
    );

    let ticking = false;

    const updateActiveSection = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const marker = window.innerHeight * 0.35;

        const currentSection = sectionIds
          .map((id) => document.getElementById(id))
          .filter(Boolean)
          .filter(
            (section) =>
              section.getBoundingClientRect().top <= marker
          )
          .at(-1);

        if (currentSection) {
          setActiveSection(currentSection.id);
        } else {
          setActiveSection("hero");
        }

        const isAtBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 5;

        if (isAtBottom && sectionIds.length) {
          setActiveSection(sectionIds[sectionIds.length - 1]);
        }

        setScrolled(window.scrollY > 20);

        ticking = false;
      });
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [t.links]);

  // Close mobile menu with Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        dispatch(closeMenu());
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [dispatch]);

  // Prevent background scrolling while mobile menu is open
 

  const handleNavigation = (sectionId) => {
    setActiveSection(sectionId);
    dispatch(closeMenu());
  };

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const handleLanguageToggle = () => {
    dispatch(toggleLanguage());
    dispatch(closeMenu());
  };

  return (
    <>
      <header
        className={`
          fixed inset-x-0 top-0 z-50
          border-b
          backdrop-blur-xl
          transition-all duration-500
          ${
            scrolled
              ? `
                border-[var(--border-primary)]
                bg-[var(--bg-primary)]/90
                shadow-[0_8px_30px_rgba(84,35,52,0.06)]
              `
              : `
                border-transparent
                bg-[var(--bg-primary)]/75
              `
          }
        `}
      >
        <div
          className="
            mx-auto flex h-20 w-full max-w-[1440px]
            items-center justify-between
            px-5 sm:px-8 lg:h-24 lg:px-12
          "
        >
          {/* Logo */}
          <div className="shrink-0">
            <BrandLogo
              className="
                h-12 w-16
                sm:h-14 sm:w-20
                lg:h-20 lg:w-28
              "
            />
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label={t.navigation}
            className="hidden items-center gap-4 lg:flex xl:gap-6"
          >
            {t.links.map((link) => {
              const sectionId = link.href.slice(1);
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavigation(sectionId)}
                  aria-current={isActive ? "location" : undefined}
                  className={`
                    group relative flex h-16 items-center
                    whitespace-nowrap text-[13px] font-medium
                    transition-colors duration-300
                    ${
                      isActive
                        ? "text-[var(--accent-primary)]"
                        : `
                          text-[var(--text-secondary)]
                          hover:text-[var(--heading-primary)]
                        `
                    }
                  `}
                >
                  {link.label}

                  <span
                    className={`
                      absolute inset-x-0 bottom-2
                      h-[2px] rounded-full
                      bg-[var(--accent-secondary)]
                      transition-transform duration-300 ease-out
                      ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }
                    `}
                  />
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Language */}
          {/* Language */}
<button
  type="button"
  onClick={handleLanguageToggle}
  aria-label={t.language}
  title={t.language}
  className="
    relative flex h-10 w-10 items-center justify-center
    rounded-full
    text-[var(--text-secondary)]
    transition-all duration-300
    hover:bg-[var(--accent-soft)]
    hover:text-[var(--accent-primary)]
  "
>
  <Languages size={21} strokeWidth={1.7} />

  <motion.span
    key={isArabic ? "E" : "A"}
    initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
    animate={{ opacity: 1, scale: 1, rotate: 0 }}
    transition={{ duration: 0.25 }}
    className="
      absolute -top-0.5 -end-0.5
      flex h-4 w-4 items-center justify-center
      rounded-full
      bg-[var(--accent-primary)]
      text-[9px] font-bold text-white
    "
  >
    {isArabic ? "E" : "A"}
  </motion.span>
</button>

            {/* Theme */}
            <button
              type="button"
              onClick={handleThemeToggle}
              aria-label={t.theme}
              title={t.theme}
              className="
                flex h-10 w-10 items-center justify-center
                rounded-full
                text-[var(--text-secondary)]
                transition-all duration-300
                hover:bg-[var(--accent-soft)]
                hover:text-[var(--accent-primary)]
                focus-visible:outline-2
                focus-visible:outline-[var(--accent-secondary)]
                focus-visible:outline-offset-4
              "
            >
              <motion.span
                key={isDark ? "sun" : "moon"}
                initial={{ rotate: -35, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {isDark ? (
                  <Sun size={18} strokeWidth={1.7} />
                ) : (
                  <Moon size={18} strokeWidth={1.7} />
                )}
              </motion.span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => dispatch(toggleMenu())}
              aria-label={isMenuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className="
                flex h-10 w-10 items-center justify-center
                rounded-full
                text-[var(--heading-primary)]
                transition-all duration-300
                hover:bg-[var(--accent-soft)]
                lg:hidden
              "
            >
              <span className="relative flex h-5 w-5 flex-col items-center justify-center">
                <span
                  className={`
                    absolute h-[1.5px] w-5 rounded-full
                    bg-current transition-all duration-300
                    ${
                      isMenuOpen
                        ? "rotate-45"
                        : "-translate-y-[5px]"
                    }
                  `}
                />

                <span
                  className={`
                    absolute h-[1.5px] w-5 rounded-full
                    bg-current transition-all duration-300
                    ${
                      isMenuOpen
                        ? "-rotate-45"
                        : "translate-y-[5px]"
                    }
                  `}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => dispatch(closeMenu())}
        activeSection={activeSection}
      />
    </>
  );
}

export default Navbar;
