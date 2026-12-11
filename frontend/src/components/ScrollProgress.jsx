import { motion, useScroll, useReducedMotion } from 'motion/react';
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  return reduced ? null : <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: scrollYProgress }} />;
}
