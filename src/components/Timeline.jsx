import { motion } from "framer-motion";
import { timelineData } from "../data/timeline";

export default function Timeline() {
  return (
    <section className="timeline">
      {timelineData.map((item, index) => (
        <motion.div
          key={index}
          className="card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span>{item.ano}</span>
          <h2>{item.titulo}</h2>
          <p>{item.descricao}</p>
        </motion.div>
      ))}
    </section>
  );
}