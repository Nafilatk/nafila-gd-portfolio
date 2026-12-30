import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { CSSProperties } from "react";
import { siFigma } from "simple-icons";
import "./SkillsSection.css";

const skillTools = [
  {
    name: "Adobe Photoshop",
    className: "photoshop",
    color: "#31A8FF",
    image: "/images/skills/skills-photoshop.png",
  },
  {
    name: "Adobe Illustrator",
    className: "illustrator",
    color: "#FF9A00",
    image: "/images/skills/skills-illustrator.png",
  },
  {
    name: "Adobe Lightroom",
    className: "lightroom",
    color: "#31A8FF",
    image: "/images/skills/skills-lightroom.png",
  },
  {
    name: "Canva",
    className: "canva",
    color: "#00C4CC",
    image: "/images/skills/skills-canva.png",
  },
  {
    name: "CapCut",
    className: "capcut",
    color: "#FFFFFF",
    image: "/images/skills/skills-capcut.png",
  },
  {
    name: "Figma",
    className: "figma",
    color: "#F24E1E",
    brandIcon: siFigma,
  },
];

export default function SkillsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const litIndex = hoveredIndex ?? activeIndex;

  return (
    <section
      className="skills-section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="skills-shell">
        <header className="skills-heading">
          <div>
            <p className="eyebrow">04 / Skills &amp; Tools</p>
            <h2 id="skills-heading">Design that connects ideas to audiences.</h2>
          </div>
        </header>

        <div className="skills-universe">
          <img
            className="skills-center-image"
            src="/images/profile/skills%20page%20image%20.png"
            alt="Nafila TK"
            draggable="false"
          />
          {skillTools.map((tool, index) => {
            const isLit = activeIndex === index || hoveredIndex === index;
            const style: CSSProperties = { "--skill-glow": tool.color } as CSSProperties;

            return (
              <button
                type="button"
                key={tool.name}
                className={`skill-orb skill-orb--${tool.className}${isLit ? " is-lit" : ""}`}
                style={style}
                aria-label={`Select ${tool.name}`}
                aria-pressed={activeIndex === index}
                onPointerEnter={() => setHoveredIndex(index)}
                onPointerLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                onClick={() => setActiveIndex(index)}
              >
                {tool.image ? (
                  <img src={tool.image} alt="" draggable="false" />
                ) : tool.brandIcon ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={tool.brandIcon.path} fill="currentColor" />
                  </svg>
                ) : null}
                <AnimatePresence>
                  {litIndex === index && (
                    <motion.span
                      className="skill-orb-name"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {tool.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
