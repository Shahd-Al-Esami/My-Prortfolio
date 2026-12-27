
import { motion, useReducedMotion } from "framer-motion";

const directions = {
  up: { y: 35, x: 0 },
  down: { y: -35, x: 0 },
  left: { x: 35, y: 0 },
  right: { x: -35, y: 0 },
  none: { x: 0, y: 0 },
};

function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.7,
  once = true,
  amount = 0.2,
  className = "",
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();

  const offset = directions[direction] || directions.up;

  const variants = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : offset.x,
      y: shouldReduceMotion ? 0 : offset.y,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once,
        amount,
      }}
      variants={variants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
