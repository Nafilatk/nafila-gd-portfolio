import { motion } from "framer-motion";
import "./ContactSection.css";

export default function ContactSection() {
  return (
    <motion.section
      className="contact-editorial"
      id="contact"
      aria-labelledby="contact-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="contact-editorial-inner">
        <h2 id="contact-heading" className="contact-editorial-heading">
          <span>Have a project</span>
          <span>in mind?</span>
        </h2>

        <div className="contact-editorial-connect">
          <p>let's connect</p>
          <div className="contact-editorial-icons">
            <a
              href="https://www.instagram.com/naf.des/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram (opens in a new tab)"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a
              href="https://wa.me/918113854750"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp chat (opens in a new tab)"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20.2 11.5a8.2 8.2 0 0 1-12.1 7.2L3 20l1.3-5A8.2 8.2 0 1 1 20.2 11.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M8.3 7.8c.2-.3.4-.4.7-.4h.3c.2 0 .4.1.5.4l.6 1.5c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.3-.1.5.4.7 1.1 1.5 1.9 1.9.3.2.4.2.6 0l.7-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5 0 .3-.2 1-.6 1.3-.4.3-.9.5-1.4.4-.8-.1-1.8-.5-2.9-1.4-1.3-1.1-2.3-2.4-2.6-3.1-.4-.8-.5-1.5-.3-2 .2-.4.6-.8.9-1.1Z" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
