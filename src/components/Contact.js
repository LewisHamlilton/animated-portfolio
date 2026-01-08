import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
    >
      <h2>Contact</h2>
      <p>Email: yourmail@gmail.com</p>
    </motion.section>
  );
}
