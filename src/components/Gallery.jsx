import { motion } from "framer-motion";

const images = [
  "https://source.unsplash.com/800x600/?florianopolis,beach",
  "https://source.unsplash.com/800x600/?florianopolis,bridge",
  "https://source.unsplash.com/800x600/?florianopolis,island",
];

export default function Gallery() {
  return (
    <section className="gallery">
      <h2>Galeria</h2>
      <div className="gallery-grid">
        {images.map((img, index) => (
          <motion.img
            key={index}
            src={img}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </section>
  );
}