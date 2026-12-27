
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { motion, useReducedMotion } from "framer-motion";

import Button from "../common/Button";

const translations = {
  en: {
    viewProject: "View Project",
    livePreview: "Live Preview",
    github: "Source Code",
  },
  ar: {
    viewProject: "عرض المشروع",
    livePreview: "معاينة المشروع",
    github: "الكود المصدري",
  },
};

function ProjectCard({
  project,
  index = 0,
  language = "en",
}) {
  const isArabic = language === "ar";
  const t = translations[language] || translations.en;
  const shouldReduceMotion = useReducedMotion();

  const title =
    project.title?.[language] || project.title?.en || "";

  const description =
    project.description?.[language] ||
    project.description?.en ||
    "";

  return (
    <motion.article
      initial={
        shouldReduceMotion ? false : { opacity: 0, y: 30 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: shouldReduceMotion ? 0 : index * 0.1,
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -7 }}
      className="
        group flex h-full flex-col overflow-hidden
        rounded-2xl border border-burgundy-950/10
        bg-white transition-colors duration-500
        dark:border-beige/10 dark:bg-[#30262d]
      "
    >
      {/* Project Image */}
      <Link
        to={`/projects/${project.id}`}
        aria-label={title}
        className="
          relative block aspect-[16/10]
          overflow-hidden bg-mauve-200/30
          dark:bg-burgundy-950/40
        "
      >
        {project.image ? (
          <img
            src={project.image}
            alt={title}
            loading="lazy"
            className="
              size-full object-cover
              transition-transform duration-700
              group-hover:scale-105
            "
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <span className="font-display text-5xl text-burgundy-800/30 dark:text-mauve-200/30">
              {title.charAt(0)}
            </span>
          </div>
        )}

        <span className="
          absolute end-4 top-4 flex size-10
          items-center justify-center rounded-full
          bg-beige text-burgundy-950 shadow-lg
          opacity-0 transition-opacity duration-300
          group-hover:opacity-100
        ">
          <ExternalLink size={18} />
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {/* Category */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="
            rounded-full bg-mauve-200/50
            px-3 py-1 text-[10px] uppercase
            tracking-[0.12em] text-burgundy-800
            dark:bg-mauve-500/15 dark:text-mauve-200
          ">
            {project.category}
          </span>

          <span className="text-xs text-charcoal/40 dark:text-beige/40">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Title */}
        <Link
          to={`/projects/${project.id}`}
          className="
            mb-2 text-lg font-semibold
            text-burgundy-950 transition-colors
            hover:text-mauve-500
            dark:text-beige dark:hover:text-mauve-200
          "
        >
          {title}
        </Link>

        {/* Description */}
        <p className="
          mb-5 text-sm leading-7
          text-charcoal/65 dark:text-beige/60
        ">
          {description}
        </p>

        {/* Technologies */}
        <div className="mb-5 flex flex-wrap gap-2">
          {project.technologies?.map((technology) => (
            <span
              key={technology}
              className="
                rounded-md border border-burgundy-950/10
                px-2.5 py-1 text-[10px]
                text-burgundy-800/80
                dark:border-beige/10 dark:text-beige/60
              "
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="
          mt-auto flex flex-wrap items-center gap-2
          border-t border-burgundy-950/10 pt-4
          dark:border-beige/10
        ">
          <Button
            to={`/projects/${project.id}`}
            size="sm"
            showArrow
          >
            {t.viewProject}
          </Button>

          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              target="_blank"
              variant="outline"
              size="sm"
              icon={ExternalLink}
            >
              {t.livePreview}
            </Button>
          )}

          {project.githubUrl && (
            <Button
              href={project.githubUrl}
              target="_blank"
              variant="ghost"
              size="sm"
              icon={FaGithub}
              aria-label={t.github}
            >
              {t.github}
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
