import { motion, useReducedMotion } from 'motion/react';
export default function SectionHeading({ number, label, title, description }) {
  const reduced = useReducedMotion();
  return <motion.header

    className="section-heading"

    initial={reduced ? false : { opacity: 0, y: 12 }}

    whileInView={{ opacity: 1, y: 0 }}

    viewport={{ once: true }}

    transition={{ duration: .35 }}

  >
    <p className="eyebrow"><span>
      {number}
    </span> / {label}</p><h2>
      {title}
    </h2>{description && <p className="lede">
      {description}
    </p>}
  </motion.header>;
}
