import { useState } from "react";
import { useSelector } from "react-redux";
import { Search, X } from "lucide-react";

import projects from "../../data/Projects";
import Button from "../common/Button";
import ProjectShowcase from "./ProjectShowcase";
import ProjectFilter from "./ProjectFilter";

const translations = {
  en: {
    eyebrow: "PORTFOLIO",
    title: "Selected Works",
    description: "A collection of projects that reflect my passion for development, design, and creating meaningful digital experiences.",
    search: "Search projects...",
    clearSearch: "Clear search",
    noResults: "No projects found",
    noResultsDescription: "Try searching with a different name or category.",
    clear: "Clear filters",
    results: "projects found",
    result: "project found",
  },
  ar: {
    eyebrow: "أعمالي",
    title: "أعمال مختارة",
    description: "مجموعة من المشاريع التي تعكس شغفي بالتطوير والتصميم وإنشاء تجارب رقمية مميزة.",
    search: "ابحثي عن مشروع...",
    clearSearch: "مسح البحث",
    noResults: "لم يتم العثور على مشاريع",
    noResultsDescription: "جرّبي البحث باستخدام اسم أو تصنيف مختلف.",
    clear: "إزالة الفلاتر",
    results: "مشاريع",
    result: "مشروع",
  },
};

const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))];

function ProjectGrid() {
  const language = useSelector((state) => state.language.current);
  const isArabic = language === "ar";
  const t = translations[language] || translations.en;
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.trim().toLowerCase();
  const [showAll, setShowAll] = useState(false);
const LIMIT = 3; // عدد المشاريع الظاهرة بالأول

  const filtered = projects.filter((p) => {
    const text = [p.title?.[language] || p.title?.en, p.description?.[language] || p.description?.en, p.category, ...(p.technologies || [])]
      .join(" ")
      .toLowerCase();
    return (activeCategory === "all" || p.category === activeCategory) && text.includes(query);
  });

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
  };

  return (
    <section id="projects" dir={isArabic ? "rtl" : "ltr"} className="bg-[var(--bg-secondary)] py-20 text-[var(--text-primary)] sm:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mt-4 font-display text-4xl text-[var(--heading-primary)] sm:text-6xl">{t.title}</h2>
          <p className="mt-5 text-sm leading-8 text-[var(--text-secondary)] sm:text-base">{t.description}</p>
        </div>

      

        <ProjectFilter categories={categories} activeCategory={activeCategory} onChange={setActiveCategory} language={language} />

        <p aria-live="polite" className="mb-8 mt-10 border-b border-[var(--border-primary)] pb-4 text-xs text-[var(--text-muted)]">
        </p>

      <div>
  <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12">
    {(showAll ? filtered : filtered.slice(0, LIMIT)).map((project) => (
      <ProjectShowcase key={project.id} project={project} language={language} />
    ))}
  </div>

  {filtered.length > LIMIT && (
    <div className="mt-12 flex justify-center">
      <Button variant="outline" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll}>
        {showAll
          ? isArabic ? "عرض أقل" : "Show less"
          : isArabic ? "عرض المزيد" : "Show more"}
      </Button>
    </div>
  )}
</div>


      </div>
    </section>
  );
}

export default ProjectGrid;