
import { useState } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  ChevronDown,
} from "lucide-react";
import { useSelector } from "react-redux";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import Container from "../common/Container";
import BrandLogo from "../common/BrandLogo";
import SocialLinks from "../common/SocialLinks";

const translations = {
  en: {
    description:
      "Building meaningful digital experiences through creativity and technology.",
    quickLinks: "Quick Links",
    letsConnect: "Let's Connect",
    startProject: "Start a Project",
    backToTop: "Back to top",
    rights: "All rights reserved.",
    madeWith: "Designed & developed with care.",
  },

  ar: {
    description:
      "أصمم وأطوّر تجارب رقمية مميزة تجمع بين الإبداع والتكنولوجيا.",
    quickLinks: "روابط سريعة",
    letsConnect: "لنتواصل معاً",
    startProject: "ابدأ مشروعاً",
    backToTop: "العودة إلى الأعلى",
    rights: "جميع الحقوق محفوظة.",
    madeWith: "صُمم وطُوّر بكل عناية.",
  },
};

const navigation = [
  { key: "home", en: "Home", ar: "الرئيسية", href: "#hero" },
  { key: "about", en: "About", ar: "من أنا", href: "#about" },
  { key: "skills", en: "Skills", ar: "مهاراتي", href: "#skills" },
  { key: "projects", en: "Projects", ar: "مشاريعي", href: "#projects" },
  { key: "services", en: "Services", ar: "خدماتي", href: "#services" },
  { key: "experience", en: "Experience", ar: "خبراتي", href: "#experience" },
  { key: "contact", en: "Contact", ar: "تواصل معي", href: "#contact" },
];

function Footer() {
  const language = useSelector((state) => state.language.current);
  const isArabic = language === "ar";
  const t = translations[language] || translations.en;

  const shouldReduceMotion = useReducedMotion();
  const [openSection, setOpenSection] = useState(null);

  const currentYear = new Date().getFullYear();

  const toggleSection = (section) => {
    setOpenSection((current) =>
      current === section ? null : section
    );
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  const accordionTransition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      };

  const mobileSectionClass =
    "flex w-full items-center justify-between py-3.5 text-start md:hidden";

  const headingClass =
    "text-xs font-semibold uppercase tracking-[0.18em] text-[var(--footer-accent)]";

 const linkClass = `
  w-fit text-xs
  !text-[var(--footer-muted)]
  transition-colors duration-300
  hover:!text-[#D5A9BC]
  focus-visible:!text-[#D5A9BC]
  sm:text-sm
`;

const desktopLinkClass = `
  group inline-flex w-fit items-center gap-2
  !text-[var(--footer-muted)]
  transition-colors duration-300
  hover:!text-[#D5A9BC]
  focus-visible:!text-[#D5A9BC]
`;

  return (
    <footer
      dir={isArabic ? "rtl" : "ltr"}
      className="
        relative isolate overflow-hidden
        bg-[var(--bg-footer)]
        py-8 text-[var(--text-footer)]
        transition-colors duration-500
        sm:py-10 md:py-14 lg:py-16
      "
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -end-32 -top-32 -z-10
          size-80 rounded-full
          bg-[var(--footer-accent)]/10 blur-[100px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -bottom-40 -start-40 -z-10
          size-80 rounded-full
          bg-[var(--footer-accent)]/10 blur-[110px]
        "
      />

      <Container>
        {/* Main Footer */}
        <div className="relative grid grid-cols-1 gap-5 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:gap-10 lg:gap-16">

          {/* Brand */}
          <div className="pb-2 md:pb-0">
            <BrandLogo
              className="
                brightness-0 invert
                h-16 w-24 rounded-xl p-0
                dark:p-2.5
                sm:h-20 sm:w-28
                md:h-24 md:w-36
              "
            />

            <p className="mt-3 max-w-sm text-xs leading-6 text-[var(--footer-muted)] sm:mt-4 sm:text-sm sm:leading-7">
              {t.description}
            </p>

            <SocialLinks
              className="
                mt-4
                [&_a]:text-[var(--footer-muted)]
                [&_a]:transition-colors
                [&_a]:duration-300
                [&_a:hover]:text-[var(--footer-accent)]
              "
            />
          </div>

          {/* Quick Links */}
          <div className="border-y border-[var(--footer-border)] md:border-0">

            {/* Mobile Accordion Button */}
            <button
              type="button"
              onClick={() => toggleSection("links")}
              aria-expanded={openSection === "links"}
              aria-controls="footer-links"
              className={mobileSectionClass}
            >
              <span className={headingClass}>
                {t.quickLinks}
              </span>

              <ChevronDown
                size={17}
                className={`
                  text-[var(--footer-accent)]
                  transition-transform duration-300
                  ${openSection === "links" ? "rotate-180" : ""}
                `}
              />
            </button>

            {/* Desktop Heading */}
            <h3 className={`mb-6 hidden md:block ${headingClass}`}>
              {t.quickLinks}
            </h3>

            {/* Mobile Links */}
            <AnimatePresence initial={false}>
              {openSection === "links" && (
                <motion.nav
                  id="footer-links"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={accordionTransition}
                  className="overflow-hidden md:hidden"
                  aria-label={t.quickLinks}
                >
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 pb-4">
                    {navigation.map((link) => (
                      <a
                        key={link.key}
                        href={link.href}
                        className={linkClass}
                      >
                        {link[language] || link.en}
                      </a>
                    ))}
                  </div>
                </motion.nav>
              )}
            </AnimatePresence>

            {/* Desktop Links */}
            <nav
              aria-label={t.quickLinks}
              className="hidden flex-col gap-4 md:flex"
            >
              {navigation.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  className={desktopLinkClass}
                >
                  <span>
                    {link[language] || link.en}
                  </span>

                  <span
                    className="
                      h-px w-0 bg-[var(--footer-accent)]
                      transition-all duration-300
                      group-hover:w-5
                    "
                  />
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="border-b border-[var(--footer-border)] md:border-0">

            {/* Mobile Accordion Button */}
            <button
              type="button"
              onClick={() => toggleSection("contact")}
              aria-expanded={openSection === "contact"}
              aria-controls="footer-contact"
              className={mobileSectionClass}
            >
              <span className={headingClass}>
                {t.letsConnect}
              </span>

              <ChevronDown
                size={17}
                className={`
                  !text-(--footer-accent)
                  transition-transform duration-300
                  ${openSection === "contact" ? "rotate-180" : ""}
                `}
              />
            </button>

            {/* Desktop Heading */}
            <h3 className={`mb-6 hidden md:block ${headingClass}`}>
              {t.letsConnect}
            </h3>

            {/* Mobile Contact Content */}
            <AnimatePresence initial={false}>
              {openSection === "contact" && (
                <motion.div
                  id="footer-contact"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={accordionTransition}
                  className="overflow-hidden md:hidden"
                >
                  <div className="pb-4">
                    <ContactLink
                      text={t.startProject}
                      isArabic={isArabic}
                    />

                    <p className="mt-3 max-w-xs text-xs leading-6 text-[var(--footer-muted)]">
                      {t.madeWith}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Desktop Contact Content */}
            <div className="hidden md:block">
              <ContactLink
                text={t.startProject}
                isArabic={isArabic}
              />

              <p className="mt-5 max-w-xs text-sm leading-7 text-[var(--footer-muted)]">
                {t.madeWith}
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-[var(--footer-border)] to-transparent sm:my-8 md:my-10" />

        {/* Bottom Footer */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <p className="text-[10px] leading-5 text-[var(--footer-muted)] sm:text-xs">
            © {currentYear} Shahd AL Esami. {t.rights}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="
              group inline-flex w-fit items-center gap-2
              text-[10px] text-[var(--footer-muted)]
              transition-colors duration-300
              hover:!text-[var(--footer-accent)]
              sm:text-xs
            "
          >
            {t.backToTop}

            <span
              className="
                flex size-8 items-center justify-center
                rounded-full border border-[var(--footer-border)]
                transition-all duration-300
                group-hover:-translate-y-1
                group-hover:border-[var(--footer-accent)]
                group-hover:bg-[var(--footer-accent)]/10
              "
            >
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </Container>
    </footer>
  );
}

function ContactLink({ text, isArabic }) {
  return (
    <a
      href="#contact"
      className="
        group inline-flex items-center gap-2
        text-base font-medium text-[var(--text-footer)]
        transition-all duration-300
        hover:text-[var(--footer-accent)]
        sm:text-lg
      "
    >
      {text}
<ArrowUpRight
  size={18}
  className={`
    shrink-0
    text-[var(--footer-muted)]
    transition-all duration-300
    group-hover:!text-[#D5A9BC]
    ${
      isArabic
        ? "rotate-[-90deg] group-hover:-translate-x-1 group-hover:-translate-y-1"
        : "group-hover:translate-x-1 group-hover:-translate-y-1"
    }
  `}
/>
      {/* <ArrowUpRight
        size={18}
        className={`
          transition-transform duration-300
          ${
            isArabic
              ? "rotate-[-90deg] group-hover:-translate-x-1 group-hover:-translate-y-1"
              : "group-hover:translate-x-1 group-hover:-translate-y-1"
          }
        `}
      /> */}
    </a>
  );
}

export default Footer;
