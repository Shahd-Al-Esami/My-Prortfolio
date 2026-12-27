import { useRef } from "react";
import { useSelector } from "react-redux";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Code2, PanelsTopLeft, Smartphone, Workflow } from "lucide-react";

import Container from "../components/common/Container";
import Button from "../components/common/Button";

const icons = [PanelsTopLeft, Code2, Smartphone, Workflow];

const translations = {
  en: {
    title: "My Services", cta: "Let's discuss your idea",
    services: [
      ["Frontend Development", "Creating modern, responsive, and interactive interfaces using React and modern frontend technologies.", "React · JavaScript · Tailwind CSS"],
      ["Web Development", "Building structured web applications with attention to performance, usability, and maintainable code.", "Web Apps · Clean Code · Components"],
      ["Responsive Design", "Making digital experiences feel natural and consistent across mobile, tablet, and desktop screens.", "Responsive UI · Accessibility · UX"],
      ["API Integration", "Connecting frontend interfaces with APIs to display and manage dynamic application data.", "REST APIs · JSON · Integration"],
    ],
  },
  ar: {
    title: "خدماتي", cta: "لنتحدث عن فكرتك",
    services: [
      ["تطوير الواجهات", "إنشاء واجهات حديثة ومتجاوبة وتفاعلية باستخدام React وتقنيات الواجهات الحديثة.", "React · JavaScript · Tailwind CSS"],
      ["تطوير تطبيقات الويب", "بناء تطبيقات ويب منظمة مع الاهتمام بالأداء وسهولة الاستخدام وقابلية صيانة الكود.", "تطبيقات ويب · كود نظيف · مكونات"],
      ["التصميم المتجاوب", "تقديم تجربة رقمية متناسقة على شاشات الهواتف والأجهزة اللوحية والحواسيب.", "واجهات متجاوبة · سهولة الوصول · تجربة المستخدم"],
      ["ربط واجهات API", "ربط الواجهات الأمامية مع واجهات API لعرض بيانات التطبيقات الديناميكية وإدارتها.", "REST APIs · JSON · تكامل"],
    ],
  },
};

// أماكن الأوراق وهي نايمة على الأرض: صفّين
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
  const open = useInView(ref, { once: true, amount: 0.6 });
  const desktop = window.matchMedia("(min-width: 640px)").matches;
  const pitch = desktop ? 176 : 272; // ارتفاع البطاقة + المسافة
  const spread = desktop ? 1 : 0.45;

  return (
    <section id="services" dir={isArabic ? "rtl" : "ltr"} className="overflow-hidden bg-[var(--bg-primary)] py-24 sm:py-32">
      <Container>
        <h2 className="mb-16 text-center font-display text-5xl text-[var(--heading-primary)] sm:text-6xl">{t.title}</h2>

        <ul ref={ref} className="mx-auto grid max-w-2xl gap-4">
          {t.services.map(([title, text, tags], i) => {
            const Icon = icons[i];
            const seat = table[i];
            const floor = {
              x: seat.x * spread,
              y: (3 - i) * pitch + seat.row, // أسفل القائمة = الأرض
              rotateX: 76,
              rotateZ: seat.rotateZ,
              scale: 0.45,
            };
            const flat = { x: 0, y: 0, rotateX: 0, rotateZ: 0, scale: 1 };
            // 1) نايمة  2) بتوقف بمكانها  3) بتطلع لتصف تحت اللي قبلها
            const rise = {
              x: [floor.x, floor.x, 0],
              y: [floor.y, floor.y - 50, 0],
              rotateX: [76, 0, 0],
              rotateZ: [seat.rotateZ, 0, 0],
              scale: [0.45, 0.55, 1],
            };
            const delay = 0.2 + i * 0.45;
            return (
              <motion.li
                key={i}
                className="relative h-64 sm:h-40"
                style={{ transformPerspective: 900, transformOrigin: "50% 100%", zIndex: 4 - i }}
                initial={reduce ? flat : floor}
                animate={reduce ? flat : open ? rise : floor}
                transition={{ duration: reduce ? 0 : 0.9, delay: open && !reduce ? delay : 0, ease: "easeInOut", times: [0, 0.45, 1] }}
              >
                <article className="group flex h-full items-center gap-5 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-card)] p-6 shadow-xl transition-colors hover:border-[var(--accent-secondary)]">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                    <Icon size={24} strokeWidth={1.4} />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-[var(--heading-primary)]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{text}</p>
                    <p className="mt-2 text-xs text-[var(--text-muted)]">{tags}</p>
                  </div>
                </article>

                {/* ظهر الورقة: بيختفي وهي عم ترتفع */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: reduce ? 0 : 1 }}
                  animate={{ opacity: open || reduce ? 0 : 1 }}
                  transition={{ duration: 0.25, delay: open && !reduce ? delay + 0.2 : 0 }}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-2xl border-8 border-[#C9A0B0] bg-[#6D1F3A] font-display text-7xl text-[#FAF6F4]"
                >
                  S
                </motion.div>
              </motion.li>
            );
          })}
        </ul>

        <div className="mt-12 flex justify-center">
          <Button href="#contact" variant="primary" showArrow>{t.cta}</Button>
        </div>
      </Container>
    </section>
  );
}

export default Services;