import logo from "../../assets/logo.svg"
function BrandLogo({ className = "" }) {
  return (
    <a
      href="#hero"
      aria-label="Shahd Al Esami - Home"
      className={`
        inline-flex shrink-0 items-center justify-center
        rounded-xl bg-beige p-1.5
        dark:bg-transparent dark:p-0
        transition-all duration-300
        ${className}
      `}
    >
      <img
        src={logo}
        alt="Shahd Al Esami"
        className="
          h-full w-full object-contain
          transition-all duration-300
          dark:brightness-0 dark:invert
        "
      />
    </a>
  );
}


export default BrandLogo;
