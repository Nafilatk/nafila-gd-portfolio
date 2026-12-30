import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import EditorialHero from "../components/EditorialHero";
import Footer from "../components/Footer";
import SkillsSection from "../components/SkillsSection";
import WorksSection from "../components/WorksSection";
import { experiences } from "../data/experience";

export default function Home() {
  return (
    <main>
      <EditorialHero />
      <AboutSection />
      <WorksSection />

      <SkillsSection />

      <section className="section experience-preview" id="experience">
        <div className="section-heading">
          <div><p className="eyebrow">05 / Experience</p><h2 className="experience-preview-title">Creative work, built through collaboration.</h2></div>
        </div>
        <div className="experience-list">
          {experiences.map((item, index) => (
            <article className="experience-item" key={item.company}>
              <div className="experience-number">0{index + 1}</div>
              <div className="experience-main">
                <h2>{item.company}</h2>
                <p className="designation">{item.designation}</p>
                <p className="experience-responsibilities">{item.responsibilities.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="contact-footer-background">
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
