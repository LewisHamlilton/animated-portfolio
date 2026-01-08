import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="section"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
    >
      <h2>About Me</h2>
      <p>
        Computer Engineering student focused on modern web technologies
        and clean UI design.
      </p>
    </motion.section>
  );
}
