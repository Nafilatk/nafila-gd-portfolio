import { motion } from "framer-motion";
import "./WorksSection.css";

const works = [
  { src: "/images/works/khairath-store-brand-mockups.webp", alt: "Khairath storefront and brand application mockups" },
  { src: "/images/works/khairath-visual-identity.webp", alt: "Khairath visual identity and logo variations" },
  { src: "/images/works/platterobe-menu-social.png", alt: "Platterobe healthy meal social media promotion" },
  { src: "/images/works/khairath-wordmark.png", alt: "Khairath wordmark design" },
  { src: "/images/works/maison-ubais-fragrance-campaign.png", alt: "Maison Ubais luxury fragrance campaign" },
  { src: "/images/works/sponsor-event-poster.png", alt: "Associate sponsors poster for an education event" },
  { src: "/images/works/fruit-glow-social-post.png", alt: "Fruit antioxidant social campaign design" },
  { src: "/images/works/protein-toast-poster.png", alt: "Protein toast campaign poster" },
  { src: "/images/works/khairath-logo.png", alt: "Khairath brand logo" },
  { src: "/images/works/peanut-stack-poster.png", alt: "Peanut stack promotional poster" },
  { src: "/images/works/smoothie-social-post.png", alt: "Smoothie and nuts social campaign poster" },
  { src: "/images/works/cafe-grand-opening.png", alt: "Platterobe cafe grand opening poster" },
  { src: "/images/works/nut-and-nectar-poster.png", alt: "Nut and Nectar healthy bowl campaign" },
  { src: "/images/works/protein-toast-social-post.png", alt: "Protein toast social media design" },
  { src: "/images/works/platterobe-uae-poster.png", alt: "Platterobe UAE healthy food campaign poster" },
  { src: "/images/works/platterobe-cafe-storefront.png", alt: "Platterobe cafe storefront design" },
];

function GallerySet({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className={`works-gallery-set${duplicate ? " is-duplicate" : ""}`}
      aria-hidden={duplicate || undefined}
    >
      <div className="works-gallery-panel">
        {works.map((work) => (
          <figure className="works-gallery-tile" key={work.src}>
            <img
              src={work.src}
              alt={duplicate ? "" : work.alt}
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </figure>
        ))}
      </div>
    </div>
  );
}

export default function WorksSection() {
  return (
    <section className="works-editorial" id="works" aria-labelledby="works-heading">
      <div className="works-editorial-heading">
        <p className="eyebrow">03 / Selected Work</p>
        <motion.h2
          id="works-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
        >
          A selection of visual stories.
        </motion.h2>
      </div>
      <div className="works-gallery" role="region" aria-label="Portfolio image gallery">
        <div className="works-gallery-track">
          <GallerySet />
          <GallerySet duplicate />
        </div>
      </div>
    </section>
  );
}
