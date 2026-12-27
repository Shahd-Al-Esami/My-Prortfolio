
import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();

  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = shouldReduceMotion
    ? { stiffness: 1000, damping: 100 }
    : { stiffness: 150, damping: 22, mass: 0.4 };

  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Custom cursor is only for mouse devices
    const mediaQuery = window.matchMedia("(pointer: fine)");

    if (!mediaQuery.matches) return;

    const handleMouseMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseDown = () => {
      setIsPressed(true);
    };

    const handleMouseUp = () => {
      setIsPressed(false);
    };

    window.addEventListener("pointermove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("pointerdown", handleMouseDown);
    window.addEventListener("pointerup", handleMouseUp);

    return () => {
      window.removeEventListener("pointermove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("pointerdown", handleMouseDown);
      window.removeEventListener("pointerup", handleMouseUp);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Outer Mauve Glow */}
      <motion.div
        aria-hidden="true"
        className="
          pointer-events-none fixed left-0 top-0 z-[9998]
          hidden h-32 w-32 rounded-full
          bg-mauve-500/20 blur-2xl
          dark:bg-mauve-500/25
          md:block
        "
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
      />

      {/* Inner Cursor Circle */}
      <motion.div
        aria-hidden="true"
        className="
          pointer-events-none fixed left-0 top-0 z-[9999]
          hidden h-7 w-7 rounded-full
          border border-mauve-500/90
          bg-mauve-500/10
          shadow-[0_0_20px_rgba(181,138,157,0.3)]
          dark:border-mauve-200
          dark:bg-mauve-500/20
          md:block
        "
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-60%",
          translateY: "-60%",
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          scale: isPressed ? 0.7 : 1,
        }}
        transition={{ duration: 0.15 }}
      >
        <span
          className="
            absolute left-1/2 top-1/2
            h-1 w-1 -translate-x-1/2 -translate-y-1/2
            rounded-full bg-mauve-500
            dark:bg-mauve-200
          "
        />
      </motion.div>
    </>
  );
}

export default CustomCursor;
