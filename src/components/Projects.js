import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <motion.div className="card" whileHover={{ scale: 1.05 }}>
        <h3>Hospital Database System</h3>
        <p>Star schema, OLAP queries</p>
      </motion.div>

      <motion.div className="card" whileHover={{ scale: 1.05 }}>
        <h3>Fitness Tracker</h3>
        <p>Heart rate analysis</p>
      </motion.div>
    </section>
  );
}
