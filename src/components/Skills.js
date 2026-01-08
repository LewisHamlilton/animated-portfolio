import { motion } from "framer-motion";

const skills = ["HTML", "CSS", "JavaScript", "React", "Python", "SQL"];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skills">
        {skills.map((skill, i) => (
          <motion.div key={i} className="skill" whileHover={{ scale: 1.1 }}>
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
