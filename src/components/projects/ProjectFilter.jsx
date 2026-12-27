
import Button from "../common/Button";

const translations = {
  en: {
    all: "All Projects",
    web: "Web Apps",
    dashboard: "Dashboards",
    ecommerce: "E-commerce",
    mobile: "Mobile Apps",
    ui: "UI / UX",
  },

  ar: {
    all: "كل المشاريع",
    web: "تطبيقات الويب",
    dashboard: "لوحات التحكم",
    ecommerce: "المتاجر الإلكترونية",
    mobile: "تطبيقات الموبايل",
    ui: "تصميم الواجهات",
  },
};

function ProjectFilter({
  categories = [],
  activeCategory = "all",
  onChange,
  language = "en",
}) {
  const t = translations[language] || translations.en;

  const filters = [
    { value: "all", label: t.all },
    ...categories.map((category) => ({
      value: category,
      label: t[category] || category,
    })),
  ];

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2"
      role="group"
      aria-label={language === "ar" ? "تصفية المشاريع" : "Filter projects"}
    >
      {filters.map((filter) => {
        const isActive = activeCategory === filter.value;

        return (
          <Button
            key={filter.value}
            type="button"
            size="sm"
            variant={isActive ? "primary" : "outline"}
            onClick={() => onChange(filter.value)}
            aria-pressed={isActive}
            className="min-w-fit"
          >
            {filter.label}
          </Button>
        );
      })}
    </div>
  );
}

export default ProjectFilter;
