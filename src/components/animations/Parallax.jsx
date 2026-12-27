
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

function Parallax({
  children,
  distance = 70,
  className = "",
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [-distance, distance]
  );

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
    >
      <motion.div
        style={{
          y: shouldReduceMotion ? 0 : y,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default Parallax;
