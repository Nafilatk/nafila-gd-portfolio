import "./EditorialHero.css";

export default function EditorialHero() {
  return (
    <section className="editorial-hero" id="hero" aria-labelledby="editorial-title">
      <div className="editorial-topline">
        <p>Independent creative <span>·</span> 2026</p>
        <p>From thought to form.</p>
      </div>

      <div className="editorial-title-wrap">
        <h1 id="editorial-title" className="editorial-title">Portfolio</h1>
      </div>

      <div className="editorial-details">
        <div className="editorial-copy editorial-copy-left">
          <p className="editorial-kicker">Hello, I'm</p>
          <h2>Graphic<br />Designer</h2>
          <p className="editorial-description">Shaping thoughtful ideas into distinct visual experiences.</p>
        </div>
        <div className="editorial-copy editorial-copy-right">
          <p className="editorial-kicker">The creative behind</p>
          <p className="editorial-name">Nafila TK</p>
          <p className="editorial-description">Graphic designer<br />&amp; social media manager</p>
        </div>
      </div>

      <img
        className="editorial-hero-image"
        src="/images/profile/portfolio%20hero%20image%20(2)-clear.png"
        alt=""
        aria-hidden="true"
      />
    </section>
  );
}
