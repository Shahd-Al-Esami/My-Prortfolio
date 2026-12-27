
import { Link } from "react-router-dom";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { useSelector } from "react-redux";

const baseStyles = `
  group relative inline-flex items-center justify-center gap-2
  overflow-hidden rounded-full font-medium
  transition-all duration-300 ease-out
  focus-visible:outline-none
  focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]
  focus-visible:ring-offset-2
  focus-visible:ring-offset-[var(--bg-primary)]
  disabled:pointer-events-none disabled:cursor-not-allowed
  disabled:opacity-50
  active:scale-[0.97]
`;

const variants = {
  primary: `
    border border-transparent
    bg-[var(--accent-primary)]
    !text-white
    hover:brightness-110 
    hover:shadow-lg hover:shadow-[var(--glow-primary)]/20
  `,

  secondary: `
    border border-transparent
    bg-[var(--accent-soft)]
    text-[var(--heading-primary)]
    hover:bg-[var(--accent-secondary)]
    hover:text-white
  `,

  outline: `
    border border-[var(--border-primary)]
    bg-transparent
    hover:border-[var(--accent-primary)]
    hover:bg-[var(--accent-primary)]
    hover:!text-white
  `,

  ghost: `
    border border-transparent
    bg-transparent
    text-[var(--heading-primary)]
    hover:bg-[var(--accent-soft)]
  `,

  light: `
    border border-transparent
    bg-[#F9EFE2]
    text-[#542334]
    hover:bg-[#E7D9DF]
    dark:bg-[#F9EFE2]
    dark:text-[#542334]
  `,
};

const sizes = {
  xs: "px-3 py-2 text-[11px]",
  sm: "px-4 py-2.5 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-sm sm:text-base",
};

function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  to,
  onClick,
  icon: Icon,
  iconPosition,
  showArrow = false,
  className = "",
  type = "button",
  disabled = false,
  loading = false,
  fullWidth = false,
  target,
  rel,
  ...props
}) {
  const language = useSelector((state) => state.language.current);
  const isArabic = language === "ar";

  const actualIconPosition =
    iconPosition || (isArabic ? "left" : "right");

  const isDisabled = disabled || loading;

  const buttonClassName = `
    ${baseStyles}
    ${variants[variant] || variants.primary}
    ${sizes[size] || sizes.md}
    ${fullWidth ? "w-full" : ""}
    ${className}
  `.trim().replace(/\s+/g, " ");

  const iconElement = loading ? (
    <LoaderCircle
      size={17}
      className="shrink-0 animate-spin"
    />
  ) : Icon ? (
    <Icon
      size={17}
      strokeWidth={1.8}
      className={`
        shrink-0 transition-transform duration-300
        ${
          actualIconPosition === "right"
            ? "group-hover:translate-x-1"
            : "group-hover:-translate-x-1"
        }
      `}
    />
  ) : showArrow ? (
    <ArrowUpRight
      size={17}
      strokeWidth={1.8}
      className={`
        shrink-0 transition-transform duration-300
        ${
          isArabic
            ? "rotate-180 group-hover:-translate-x-1"
            : "group-hover:translate-x-1"
        }
      `}
    />
  ) : null;

  const content = (
    <>
      {actualIconPosition === "left" && iconElement}

      <span>{children}</span>

      {actualIconPosition === "right" && iconElement}
    </>
  );

  // React Router Link
  if (to) {
    if (isDisabled) {
      return (
        <span
          aria-disabled="true"
          className={`${buttonClassName} pointer-events-none opacity-50`}
          {...props}
        >
          {content}
        </span>
      );
    }

    return (
      <Link
        to={to}
        className={buttonClassName}
        onClick={onClick}
        {...props}
      >
        {content}
      </Link>
    );
  }

  // External or section link
  if (href) {
    if (isDisabled) {
      return (
        <span
          aria-disabled="true"
          className={`${buttonClassName} pointer-events-none opacity-50`}
          {...props}
        >
          {content}
        </span>
      );
    }

    return (
      <a
        href={href}
        target={target}
        rel={
          rel ||
          (target === "_blank"
            ? "noopener noreferrer"
            : undefined)
        }
        onClick={onClick}
        className={buttonClassName}
        {...props}
      >
        {content}
      </a>
    );
  }

  // Normal button
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={buttonClassName}
      aria-busy={loading || undefined}
      {...props}
    >
      {content}
    </button>
  );
}

export default Button;
