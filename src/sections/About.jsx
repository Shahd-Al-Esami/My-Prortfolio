
import { useState } from "react";
import { useSelector } from "react-redux";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { MessageCircleQuestion } from "lucide-react";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Button from "../components/common/Button";
import Reveal from "../components/animations/Reveal";

const translations = {
  en: {
    title: "Beyond Frontend & Backend",
    description:
      "I approach every project with a complete perspective, combining Frontend Development, Backend Engineering, and UI/UX Design to create seamless digital experiences.",
    focusLabel: "MY TECHNICAL MINDSET",
    focus: [
      "Clean and maintainable code",
      "Thoughtful user experiences",
      "Continuous learning",
      "Creative problem solving",
    ],
    stats: [
      { value: "03+", label: "Development Fields" },
      { value: "15+", label: "Projects I've developed" },
      { value: "100%", label: "Passion for growth" },
    ],
    ask: "A LITTLE MORE ABOUT ME",
    questions: [
      {
        question: "Why did you choose Informatics Engineering?",
        answer:
          "I'm interested in the world of technology, logical thinking, and finding creative solutions to problems. I enjoy combining technical knowledge with creativity.",
      },
      {
        question: "What values do I believe in?",
        answer:
          "I believe quality starts with attention to detail, and success is built on dedication, collaboration, and continuous learning. Every problem has a solution worth exploring.",
      },
      {
        question: "What is your development approach?",
        answer:
          "I focus on clean code, thoughtful structure, attention to detail, and making sure the final experience is useful and easy to navigate.",
      },
      {
        question: "Where do I see myself in the future?",
        answer:
          "I see myself becoming an experienced developer, capable of leading technical projects and contributing to innovative digital products while continuing to learn and share knowledge with others.",
      },
      {
        question: "What do I aspire to achieve?",
        answer:
          "I aspire to build a successful career in technology, work on impactful projects, and contribute to creating solutions that make technology more useful and accessible to everyone.",
      },
    ],
  },

  ar: {
    title: "ما وراء تطوير الواجهات الأمامية والخلفية",
    description:
      "أتعامل مع كل مشروع برؤية متكاملة، أجمع فيها بين تطوير الواجهات الأمامية، وبرمجة الأنظمة الخلفية، وتصميم واجهات وتجربة المستخدم، بهدف إنشاء تجارب رقمية متكاملة وسلسة.",
    focusLabel: "عقليتي التقنية",
    focus: [
      "كتابة كود نظيف وقابل للصيانة",
      "تجارب استخدام مدروسة",
      "التعلم والتطور المستمر",
      "حل المشكلات بطريقة إبداعية",
    ],
    stats: [
      { value: "03+", label: "مجالات التطوير" },
      { value: "15+", label: "مشاريع طورتها" },
      { value: "100%", label: "شغف بالتطور" },
    ],
    ask: "لنتعرّف أكثر",
    questions: [
      {
        question: "ليش اخترت هندسة المعلوماتية؟",
        answer:
          "لأنني مهتمة بعالم التكنولوجيا والتفكير المنطقي وإيجاد حلول إبداعية للمشكلات. بحب الجمع بين المعرفة التقنية والإبداع.",
      },
      {
        question: "ما المبادئ التي أؤمن بها؟",
        answer:
          "أؤمن بأن الجودة تبدأ بالاهتمام بالتفاصيل، وأن النجاح يعتمد على الالتزام والتعاون والتعلّم المستمر، وأن لكل مشكلة حلاً يستحق البحث عنه.",
      },
      {
        question: "شو أسلوبي بتطوير المشاريع؟",
        answer:
          "بركز على نظافة الكود وتنظيمه والاهتمام بالتفاصيل، وبهمني تكون النتيجة النهائية مفيدة وسهلة الاستخدام.",
      },
      {
        question: "كيف أرى نفسي مستقبلاً؟",
        answer:
          "أرى نفسي مطوّرة ذات خبرة واسعة، قادرة على قيادة المشاريع التقنية والمساهمة في بناء منتجات رقمية مبتكرة، مع الاستمرار في التعلم ومشاركة المعرفة مع الآخرين.",
      },
      {
        question: "ما الذي أطمح إلى تحقيقه؟",
        answer:
          "أطمح إلى بناء مسيرة مهنية ناجحة في مجال التكنولوجيا، والعمل على مشاريع ذات تأثير حقيقي، والمساهمة في تطوير حلول تجعل التكنولوجيا أكثر فائدة وسهولة للجميع.",
      },
    ],
  },
};

const line = "border-[var(--border-primary)]";

function About() {
  const language = useSelector((state) => state.language.current);
  const t = translations[language] || translations.en;

  const isArabic = language === "ar";
  const reduce = useReducedMotion();

  const [active, setActive] = useState(0);

  const spacing = isArabic ? "" : "tracking-[0.25em]";

  return (
  <section
  id="about"
  dir={isArabic ? "rtl" : "ltr"}
  className="
    w-full
    bg-[var(--bg-primary)]
    py-16 text-[var(--text-primary)]
    min-[400px]:py-20
    sm:py-28
    lg:py-32
  "
>
  <Container>
    <div className="mx-auto w-full min-w-0">
        {/* Section Heading */}
        <Reveal direction="up">
          <SectionHeading
            eyebrow={isArabic ? "نبذة عني" : "ABOUT ME"}
            title={t.title}
            description={t.description}
            className="
              mx-auto w-full max-w-5xl text-center
              [&>div:first-child]:hidden
              [&>h2]:text-center
              [&>h2]:text-2xl
              [&>h2]:leading-tight
              [&>h2]:break-words
              min-[400px]:[&>h2]:text-3xl
              sm:[&>h2]:text-4xl
              lg:[&>h2]:text-5xl
              [&>p]:mx-auto
              [&>p]:max-w-3xl
              [&>p]:text-center
              [&>p]:text-sm
              [&>p]:leading-7
              sm:[&>p]:text-base
              sm:[&>p]:leading-8
            "
          />
        </Reveal>

        {/* Technical Mindset */}
        <Reveal direction="up">
          <div className="mt-14 sm:mt-20">
            <h3
              className={`
                mb-5 text-xs font-semibold
                text-[var(--accent-primary)]
                sm:mb-6
                ${spacing}
              `}
            >
              {t.focusLabel}
            </h3>

            <ol
              className={`
                grid grid-cols-1 border-t ${line}
                sm:grid-cols-2
                lg:grid-cols-4
              `}
            >
              {t.focus.map((item, i) => (
                <li
                  key={item}
                  className={`
                    group relative min-w-0
                    border-b ${line}
                    py-7 pe-4
                    min-[400px]:pe-6
                    sm:py-9 sm:pe-7
                    lg:py-10
                  `}
                >
                  <span
                    aria-hidden="true"
                    className="
                      absolute -top-px start-0
                      h-px w-0
                      bg-[var(--accent-primary)]
                      transition-all duration-700
                      group-hover:w-full
                    "
                  />

                  <span className="font-display text-sm text-[var(--accent-secondary)]">
                    0{i + 1}
                  </span>

                  <p
                    className="
                      mt-5 break-words
                      font-display text-xl leading-snug
                      text-[var(--heading-primary)]
                      min-[400px]:text-2xl
                      sm:mt-8
                    "
                  >
                    {item}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {/* More About Me */}
        <Reveal direction="up">
          <div
            className="
              mt-16 min-w-0
              rounded-2xl
              border border-[var(--border-primary)]
              bg-[var(--bg-card)]
              p-4
              min-[400px]:p-5
              sm:mt-24 sm:rounded-3xl sm:p-8
              lg:p-10
            "
          >
            <div className="mb-6 sm:mb-8">
              <div className="mb-3 flex items-center justify-center gap-3 sm:justify-start">
                <MessageCircleQuestion
                  size={22}
                  className="shrink-0 text-[var(--accent-primary)]"
                />

                <span
                  className={`
                    text-[10px] font-semibold
                    text-[var(--accent-primary)]
                    min-[400px]:text-xs
                    ${spacing}
                  `}
                >
                  {t.ask}
                </span>
              </div>

              <div className="h-px w-full bg-[var(--border-primary)]" />
            </div>

            <div className="grid min-w-0 gap-7 lg:grid-cols-2 lg:gap-8">
              {/* Questions */}
              <div className="flex min-w-0 flex-col gap-2.5 sm:gap-3">
                {t.questions.map((q, i) => (
                  <Button
                    key={q.question}
                    type="button"
                    variant={active === i ? "primary" : "outline"}
                    size="md"
                    fullWidth
                    showArrow={false}
                    onClick={() => setActive(i)}
                    className={`
                      !min-w-0 !justify-start
                      !whitespace-normal !rounded-2xl
                      !px-3 !py-3
                      !text-start !text-xs
                      min-[400px]:!px-4
                      sm:!rounded-full sm:!px-5
                      sm:!py-3 sm:!text-sm
                      ${
                        active === i
                          ? "shadow-lg shadow-[var(--glow-primary)]/10"
                          : "!border-[var(--border-primary)] hover:!border-[var(--accent-secondary)] hover:!bg-[var(--accent-soft)]"
                      }
                    `}
                  >
                    {q.question}
                  </Button>
                ))}
              </div>

              {/* Answer */}
              <div
                aria-live="polite"
                className="
                  flex min-h-36 min-w-0
                  items-center
                  border-s-2 border-[var(--accent-secondary)]
                  py-3 ps-4
                  sm:min-h-40 sm:ps-6
                  lg:py-5
                "
              >
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${language}-${active}`}
                    initial={{
                      opacity: 0,
                      y: reduce ? 0 : 10,
                    }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.25 }}
                    className="
                      min-w-0 break-words
                      font-display text-xl leading-relaxed
                      text-[var(--text-primary)]
                      min-[400px]:text-2xl
                    "
                  >
                    {t.questions[active].answer}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Statistics */}
        <Reveal direction="up">
          <dl
            className="
              mt-16 grid grid-cols-1
              overflow-hidden rounded-2xl
              border border-[#C9A0B0]/15
              bg-[#3A1020] text-[#FAF6F4]
              sm:mt-24 sm:grid-cols-3 sm:rounded-3xl
            "
          >
            {t.stats.map((stat) => (
              <div
                key={stat.label}
                className="
                  flex flex-col-reverse
                  border-b border-[#C9A0B0]/20
                  px-4 py-8 text-center
                  last:border-0
                  min-[400px]:px-6
                  sm:border-b-0 sm:border-e
                  sm:py-10
                  lg:py-12
                "
              >
                <dt className="mt-3 text-xs text-[#C9A0B0] sm:text-sm">
                  {stat.label}
                </dt>

                <dd className="font-display text-5xl sm:text-6xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
        </div>
      </Container>
    </section>
  );
}

export default About;
