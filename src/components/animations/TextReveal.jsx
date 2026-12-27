
import { motion, useReducedMotion } from "framer-motion";

function TextReveal({
  text,
  children,
  delay = 0,
  duration = 0.8,
  className = "",
  once = true,
}) {
  const shouldReduceMotion = useReducedMotion();

  const content = text ?? children;

  return (
    <span
      className={`block overflow-hidden ${className}`}
      aria-label={typeof content === "string" ? content : undefined}
    >
      <motion.span
        initial={{
          opacity: 0,
          y: shouldReduceMotion ? 0 : "110%",
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once, amount: 0.8 }}
        transition={{
          duration: shouldReduceMotion ? 0 : duration,
          delay: shouldReduceMotion ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="block"
        aria-hidden={typeof content === "string" ? true : undefined}
      >
        {content}
      </motion.span>
    </span>
  );
}

export default TextReveal;
