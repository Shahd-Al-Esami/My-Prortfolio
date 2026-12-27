
function Badge({ children, variant = "default" }) {
  const variants = {
    default: "bg-mauve-200/50 text-burgundy-950",
    outline: "border border-mauve-500 text-burgundy-800",
    dark: "bg-burgundy-950 text-beige",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-4 py-2 text-xs font-medium ${variants[variant]}`}
    >
      {children}
    </span>
  );
}

export default Badge;
