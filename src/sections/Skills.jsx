
import { useSelector } from "react-redux";
import {
  Code2,
  Monitor,
  Database,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/animations/Reveal";

const translations = {
  en: {
    number: "02",
    eyebrow: "MY TECHNICAL SKILLS",
    title: "Tools and technologies I work with.",
    description:
      "A growing toolkit of technologies that helps me build responsive interfaces and functional web applications.",
    category: "SKILL AREA",
    note: "I'm always exploring new tools and working on developing my skills.",
    groups: [
      {
        title: "Frontend Development",
        description: "Building modern and responsive user interfaces.",
        icon: Monitor,
        skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
      },
      {
        title: "Backend Development",
        description: "Working with server-side logic and APIs.",
        icon: Database,
        skills: [
          "PHP",
          "Laravel",
          "MVC Architecture",
          "Design Patterns",
          "REST APIs",
          "MySQL",
          "Redis",
        ],
      },
      {
        title: "Programming",
        description: "Core concepts and problem-solving.",
        icon: Code2,
        skills: ["PHP", "OOP", "Data Structures", "Problem Solving"],
      },
      {
        title: "Tools & Workflow",
        description: "Tools that support my development workflow.",
        icon: Wrench,
        skills: [
          "Git",
          "GitHub",
          "VS Code",
          "Figma",
          "npm",
          "Postman",
          "Microsoft Office",
        ],
      },
      {
        title: "UI & UX",
        description:
          "Designing interfaces and creating meaningful user experiences.",
        icon: Monitor,
        skills: [
          "User Interface",
          "User Experience Principles",
          "Responsive Design",
          "Wireframing",
          "Prototyping",
        ],
      },
    ],
  },

  ar: {
    number: "02",
    eyebrow: "خبراتي التقنية",
    title: "الأدوات والتقنيات التي أعمل بها.",
    description:
      "مجموعة متنامية من التقنيات التي تساعدني على بناء واجهات متجاوبة وتطبيقات ويب عملية.",
    category: "مجال المهارة",
    note: "أستكشف باستمرار أدوات جديدة وأعمل على تطوير مهاراتي.",
    groups: [
      {
        title: "تطوير الواجهات",
        description: "بناء واجهات حديثة ومتجاوبة.",
        icon: Monitor,
        skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
      },
      {
        title: "تطوير الخلفية",
        description: "العمل على منطق الخادم وواجهات API.",
        icon: Database,
        skills: [
          "PHP",
          "Laravel",
          "MVC Architecture",
          "Design Patterns",
          "REST APIs",
          "MySQL",
          "Redis",
        ],
      },
      {
        title: "البرمجة",
        description: "المفاهيم الأساسية وحل المشكلات.",
        icon: Code2,
        skills: ["PHP", "OOP", "Data Structures", "Problem Solving"],
      },
      {
        title: "الأدوات وسير العمل",
        description: "أدوات تساعدني في عملية التطوير.",
        icon: Wrench,
        skills: [
          "Git",
          "GitHub",
          "VS Code",
          "Figma",
          "npm",
          "Postman",
          "Microsoft Office",
        ],
      },
      {
        title: "تصميم الواجهات وتجربة المستخدم",
        description: "تصميم واجهات حديثة ومتجاوبة وتجربة مستخدم عملية.",
        icon: Monitor,
        skills: [
          "User Interface",
          "User Experience Principles",
          "Responsive Design",
          "Wireframing",
          "Prototyping",
        ],
      },
    ],
  },
};

const line = "border-[var(--border-primary)]";

function SkillCard({
  group,
  index,
  isArabic,
  shouldReduceMotion,
  category,
}) {
  const Icon = group.icon;
  const isLarge = index < 2;

  return (
    <Reveal
      direction="up"
      delay={shouldReduceMotion ? 0 : index * 0.08}
    >
      <motion.article
        whileHover={shouldReduceMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="
          group relative isolate flex h-full min-h-[300px] flex-col
          overflow-hidden rounded-2xl border
          border-[var(--border-primary)]
          bg-[var(--bg-card)]
          p-6 sm:p-7 lg:p-8
          transition-all duration-500
          hover:border-[var(--accent-secondary)]
          hover:shadow-[0_18px_40px_var(--glow-primary)]
        "
      >
        {/* Decorative Background */}
        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute -end-12 -top-12 -z-10
            size-44 rounded-full
            bg-[var(--accent-soft)]
            opacity-0 blur-3xl
            transition-opacity duration-500
            group-hover:opacity-80
          "
        />

        {/* Card Header */}
        <div className="relative flex items-start justify-between">
          <motion.div
            whileHover={
              shouldReduceMotion
                ? undefined
                : { rotate: -7, scale: 1.08 }
            }
            transition={{ duration: 0.3 }}
            className="
              flex size-13 items-center justify-center
              rounded-xl
              bg-[var(--accent-primary)]
              text-[var(--bg-primary)]
              transition-colors duration-300
              group-hover:bg-[var(--accent-secondary)]
              group-hover:text-[var(--heading-primary)]
            "
          >
            <Icon size={23} strokeWidth={1.5} />
          </motion.div>

          <span
            className="
              flex size-9 items-center justify-center rounded-full
              border border-[var(--border-primary)]
              text-[var(--text-muted)]
              transition-all duration-300
              group-hover:border-[var(--accent-secondary)]
              group-hover:text-[var(--accent-primary)]
            "
          >
            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
              className={
                isArabic
                  ? "rotate-[-90deg] transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
                  : "transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              }
            />
          </span>
        </div>

        {/* Card Content */}
        <div className="relative mt-7">
          <span
            className="
              text-[10px] font-semibold tracking-[0.18em]
              text-[var(--text-muted)]
            "
          >
            {category}
          </span>

          <h3
            className={`
              mt-2 font-display font-semibold
              text-[var(--heading-primary)]
              transition-colors duration-300
              group-hover:text-[var(--accent-primary)]
              ${isLarge ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}
            `}
          >
            {group.title}
          </h3>

          <p className="mt-3 max-w-lg text-sm leading-7 text-[var(--text-secondary)]">
            {group.description}
          </p>
        </div>

        {/* Skills */}
        <div className="relative mt-auto flex flex-wrap gap-2 pt-7">
          {group.skills.map((skill, skillIndex) => (
            <motion.span
              key={skill}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.3,
                delay: shouldReduceMotion ? 0 : skillIndex * 0.04,
              }}
              className="
                rounded-full border
                border-[var(--border-secondary)]
                bg-[var(--bg-elevated)]
                px-3 py-2
                text-xs font-medium
                text-[var(--text-secondary)]
                transition-all duration-300
                hover:border-[var(--accent-secondary)]
                hover:bg-[var(--accent-soft)]
                hover:text-[var(--accent-primary)]
              "
            >
              {skill}
            </motion.span>
          ))}
        </div>

        {/* Bottom Accent */}
        <span
          className="
            absolute inset-x-0 bottom-0 h-[2px]
            origin-center scale-x-0
            bg-[var(--accent-secondary)]
            transition-transform duration-500
            group-hover:scale-x-100
          "
        />
      </motion.article>
    </Reveal>
  );
}

function Skills() {
  const language = useSelector((state) => state.language.current);
  const t = translations[language] || translations.en;
  const isArabic = language === "ar";
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      dir={isArabic ? "rtl" : "ltr"}
      className="
        bg-[var(--bg-primary)]
        py-20 text-[var(--text-primary)]
        transition-colors duration-500
        sm:py-28 lg:py-36
      "
    >
      <Container>
        {/* Section Heading */}
        <Reveal direction="up">
          <SectionHeading
            number={t.number}
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
            className="
              mx-auto w-full max-w-5xl text-center
              [&>div:first-child]:hidden
              [&>h2]:mx-auto
              [&>h2]:w-full
              [&>h2]:max-w-4xl
              [&>h2]:whitespace-normal
              [&>h2]:break-normal
              [&>h2]:text-balance
              [&>h2]:text-center
              [&>h2]:text-[clamp(2rem,4.5vw,3.75rem)]
              [&>h2]:leading-[1.2]
              [&>p]:mx-auto
              [&>p]:mt-6
              [&>p]:max-w-2xl
              [&>p]:text-center
              [&>p]:leading-8
            "
          />
        </Reveal>

        {/* Skills Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:mt-16">
          {/* First Row: 2 Cards */}
          <div className="grid grid-cols-1 gap-5 min-[1025px]:grid-cols-2">
            {t.groups.slice(0, 2).map((group, index) => (
              <SkillCard
                key={group.title}
                group={group}
                index={index}
                isArabic={isArabic}
                shouldReduceMotion={shouldReduceMotion}
                category={t.category}
              />
            ))}
          </div>

          {/* Second Row: 3 Cards */}
          <div className="grid grid-cols-1 gap-5 min-[1025px]:grid-cols-3">
            {t.groups.slice(2).map((group, index) => (
              <SkillCard
                key={group.title}
                group={group}
                index={index + 2}
                isArabic={isArabic}
                shouldReduceMotion={shouldReduceMotion}
                category={t.category}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Skills;
