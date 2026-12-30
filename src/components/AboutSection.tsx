import { motion } from "framer-motion";
import { profileImage } from "../data/profile";
import "./AboutSection.css";

interface AboutSectionProps {
  id?: string;
  imageSrc?: string;
}

const introduction = [
  "Hi, I'm Nafila TK, a Graphic Designer and Social Media Manager passionate about creating meaningful visual experiences.",
  "I enjoy transforming ideas into creative designs, building visual identities and developing engaging digital content.",
  "With hands-on experience in brand identity, social media design, marketing campaigns and promotional creatives, I focus on creating designs that communicate a brand's personality and connect with its audience.",
  "I'm always exploring new creative ideas, improving my design skills and looking forward to meaningful creative opportunities.",
];

export default function AboutSection({
  id = "about",
  imageSrc = profileImage,
}: AboutSectionProps) {
  return (
    <section className="about-editorial" id={id} aria-labelledby={`${id}-heading`}>
      <div className="about-editorial-frame">
        <motion.div
          className="about-editorial-copy"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <p className="about-editorial-index">02 / Nafila TK</p>
          <h2 className="about-editorial-title" id={`${id}-heading`}>About Me</h2>
          <div className="about-editorial-body">
            {introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </motion.div>

        <motion.figure
          className="about-editorial-portrait"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <img src={imageSrc} alt="Nafila TK" loading="lazy" decoding="async" />
        </motion.figure>
      </div>
    </section>
  );
}
