import { motion } from "framer-motion";

export default function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <motion.header className="page-intro" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {text && <p className="intro-text">{text}</p>}
    </motion.header>
  );
}
