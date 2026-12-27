import { useRef } from "react";
import { useSelector } from "react-redux";
import { Clock3, BriefcaseBusiness, Code2 } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/animations/Reveal";

const translations = {
  en: {
    number: "05",
    eyebrow: "MY PROFESSIONAL JOURNEY",
    title: "Learning, building & growing.",
    description: "Every experience is a new opportunity to learn, improve my skills, and turn knowledge into practical work.",
    trainingTitle: "Training & Experience",
    trainingDescription: "My professional journey through learning and practical training.",
    focalBeginner: {
      title: "Backend Beginner Training", company: "Focal X", date: "September 2024", duration: "4 Months",
      type: "Backend Development", level: "Beginner",
      description: "Started my backend development learning journey through a beginner training program at Focal X.",
    },
    focalAdvanced: {
      title: "Advanced Backend Training", company: "Focal X", date: "March 2026", duration: "4 Months",
      type: "Backend Development", level: "Advanced",
      description: "Completed an advanced backend training program, working collaboratively on an HR System project.",
    },
    ctrl: {
      title: "Frontend Training", company: "Ctrl A", date: "November 2026", duration: "2 Months",
      type: "Frontend Development", level: "Training",
      description: "Completed a two-month frontend training experience focused on practical development.",
    },
    projectsTitle: "Selected Projects",
    projectsDescription: "A selection of projects that represent part of my practical development experience.",
    projects: [
      { title: "HR System", category: "Web Application", description: "A human resources system project developed during my advanced backend training at Focal X." },
      { title: "Rawasi Company", category: "Company Project", description: "A project included in my selected development work." },
      { title: "Snapholic Landing Page", category: "Landing Page", description: "A landing page project included in my selected development work." },
    ],
  },
  ar: {
    number: "05",
    eyebrow: "رحلتي المهنية",
    title: "أتعلم، أبني، وأتطور.",
    description: "كل تجربة هي فرصة جديدة للتعلم وتطوير مهاراتي وتحويل المعرفة إلى عمل تطبيقي.",
    trainingTitle: "التدريب والخبرات",
    trainingDescription: "رحلتي المهنية من خلال التعلم والتدريب العملي.",
    focalBeginner: {
      title: "تدريب Backend للمبتدئين", company: "Focal X", date: "سبتمبر 2024", duration: "4 أشهر",
      type: "تطوير Backend", level: "مبتدئ",
      description: "بداية رحلتي في تعلم تطوير Backend من خلال برنامج تدريبي للمبتدئين في Focal X.",
    },
    focalAdvanced: {
      title: "تدريب متقدم في تطوير Backend", company: "Focal X", date: "مارس 2026", duration: "4 أشهر",
      type: "تطوير Backend", level: "متقدم",
      description: "إتمام تدريب متقدم في تطوير Backend، والعمل ضمن فريق على مشروع نظام إدارة الموارد البشرية HR System.",
    },
    ctrl: {
      title: "تدريب في تطوير Frontend", company: "Ctrl A", date: "نوفمبر 2026", duration: "شهران",
      type: "تطوير Frontend", level: "تدريب",
      description: "إتمام تجربة تدريبية لمدة شهرين في تطوير واجهات المستخدم Frontend مع التركيز على التطبيق العملي.",
    },
    projectsTitle: "مشاريع مختارة",
    projectsDescription: "مجموعة من المشاريع التي تمثل جزءاً من تجربتي العملية في التطوير.",
    projects: [
      { title: "HR System", category: "تطبيق ويب", description: "مشروع نظام لإدارة الموارد البشرية تم العمل عليه خلال تدريب Backend المتقدم في Focal X." },
      { title: "Rawasi Company", category: "مشروع شركة", description: "مشروع ضمن مجموعة أعمالي البرمجية." },
      { title: "Snapholic Landing Page", category: "صفحة هبوط", description: "مشروع صفحة هبوط ضمن مجموعة أعمالي البرمجية." },
    ],
  },
};

function TimelineItem({ item, isLast, reduceMotion }) {
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative grid min-w-0 grid-cols-[24px_minmax(0,1fr)] gap-4 text-start sm:grid-cols-[32px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-1"
    >
      {/* المحور العمودي: تحت 1024px فقط */}
      <div className="relative flex justify-center lg:hidden">
        {!isLast && <span className="absolute top-3 h-full w-px bg-gradient-to-b from-[var(--accent-secondary)] via-[var(--border-primary)] to-transparent" />}
        <span className="relative z-10 mt-2 flex h-3 w-3 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-primary)]">
          <span className="h-1 w-1 rounded-full bg-[var(--accent-primary)]" />
        </span>
      </div>

      <div className="min-w-0 pb-12 sm:pb-14">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="text-sm font-semibold tracking-wide text-[var(--accent-primary)]">{item.date}</span>
          <span className="h-px w-6 bg-[var(--border-primary)]" />
          <span className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <Clock3 size={13} />
            {item.duration}
          </span>
        </div>
        <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="break-words font-display text-2xl font-semibold text-[var(--heading-primary)]">{item.title}</h3>
          <span className="text-sm font-medium text-[var(--accent-secondary)]">{item.company}</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
          <span>{item.type}</span>
          <span className="h-1 w-1 rounded-full bg-[var(--accent-secondary)]" />
          <span>{item.level}</span>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-8 text-[var(--text-secondary)]">{item.description}</p>
      </div>
    </motion.article>
  );
}

// جزء من خط الدرج، بينرسم حسب السكرول
function Line({ progress, range, axis, reduceMotion, className }) {
  const scale = useTransform(progress, range, [0, 1]);
  return (
    <motion.span
      aria-hidden="true"
      style={{ [axis]: reduceMotion ? 1 : scale }}
      className={`absolute hidden bg-[var(--accent-primary)] lg:block ${className}`}
    />
  );
}

function Stairs({ items, isArabic, reduceMotion }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const step = 1 / (items.length * 2 - 1);
  const offsets = ["", "lg:ml-[33.333%]", "lg:ml-[66.666%]"];

  return (
    <div ref={ref} dir="ltr" className="mx-auto w-full max-w-4xl lg:max-w-6xl">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <div key={`${item.company}-${item.date}`} className={`relative lg:w-1/3 lg:px-6 lg:pt-6 ${offsets[i]}`}>
            <Line progress={scrollYProgress} range={[2 * i * step, (2 * i + 1) * step]} axis="scaleX" reduceMotion={reduceMotion}
              className="left-0 top-0 h-0.5 w-full origin-left" />
            {!isLast && (
              <Line progress={scrollYProgress} range={[(2 * i + 1) * step, (2 * i + 2) * step]} axis="scaleY" reduceMotion={reduceMotion}
                className="right-0 top-0 h-full w-0.5 origin-top" />
            )}
            <span aria-hidden="true" className="absolute -left-1.5 -top-[5px] hidden size-3 rounded-full bg-[var(--accent-primary)] lg:block" />
            <div dir={isArabic ? "rtl" : "ltr"}>
              <TimelineItem item={item} isLast={isLast} reduceMotion={reduceMotion} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ProjectItem({ project, index, reduceMotion }) {
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.1 }}
      className="group relative grid min-w-0 grid-cols-[42px_minmax(0,1fr)] gap-4 py-7 text-start sm:grid-cols-[55px_minmax(0,1fr)] sm:gap-7"
    >
      <span className="pt-1 font-display text-xl text-[var(--accent-secondary)]/70">0{index + 1}</span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="break-words font-display text-xl font-semibold text-[var(--heading-primary)] transition-colors duration-300 group-hover:text-[var(--accent-primary)] sm:text-2xl">{project.title}</h3>
          <span className="text-xs uppercase tracking-[0.14em] text-[var(--accent-secondary)]">{project.category}</span>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">{project.description}</p>
      </div>

      {/* الخط اللي بينرسم تحت المشروع */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: reduceMotion ? 1 : 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1, margin: "0px 0px -60px 0px" }}
        transition={{ duration: reduceMotion ? 0 : 1.2, delay: reduceMotion ? 0 : 0.3, ease: [0.65, 0, 0.35, 1] }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-[var(--accent-primary)] rtl:origin-right"
      />
    </motion.article>
  );
}

function BlockTitle({ icon: Icon, title, description }) {
  return (
    <Reveal>
      <div className="mb-10 text-center">
        <div className="mb-3 flex items-center justify-center gap-3 text-[var(--accent-secondary)]">
          <Icon size={18} />
          <span className="text-xs font-semibold uppercase tracking-[0.2em]">{title}</span>
        </div>
        <p className="mx-auto max-w-xl text-sm leading-7 text-[var(--text-secondary)]">{description}</p>
      </div>
    </Reveal>
  );
}

function Experience() {
  const language = useSelector((state) => state.language.current);
  const isArabic = language === "ar";
  const reduceMotion = useReducedMotion();
  const t = translations[isArabic ? "ar" : "en"];
  const experiences = [t.focalBeginner, t.focalAdvanced, t.ctrl];

  return (
    <section id="experience" dir={isArabic ? "rtl" : "ltr"} className="relative w-full bg-[var(--bg-primary)] py-16 text-[var(--text-primary)] sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            number={t.number}
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
            className="mx-auto w-full max-w-none text-center [&>div:first-child]:hidden [&>h2]:mx-auto [&>h2]:w-full [&>h2]:max-w-none [&>h2]:whitespace-nowrap [&>h2]:text-center [&>h2]:text-[clamp(1.5rem,4.5vw,3.75rem)] [&>h2]:leading-[1.2] [&>p]:mx-auto [&>p]:w-full [&>p]:max-w-2xl [&>p]:text-center [&>p]:leading-8"
          />
        </Reveal>

        <div className="mt-14 sm:mt-20">
          <BlockTitle icon={BriefcaseBusiness} title={t.trainingTitle} description={t.trainingDescription} />
          <Stairs items={experiences} isArabic={isArabic} reduceMotion={reduceMotion} />
        </div>

        <div className="mt-12 sm:mt-16">
          <BlockTitle icon={Code2} title={t.projectsTitle} description={t.projectsDescription} />
          <div className="mx-auto w-full max-w-4xl">
            {t.projects.map((project, index) => (
              <ProjectItem key={project.title} project={project} index={index} reduceMotion={reduceMotion} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Experience;