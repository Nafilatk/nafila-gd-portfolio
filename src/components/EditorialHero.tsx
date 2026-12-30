import "./EditorialHero.css";

export default function EditorialHero() {
  return (
    <section className="editorial-hero" id="hero" aria-labelledby="editorial-title">
      <div className="editorial-topline">
        <p>Independent designer <span>·</span> 2026</p>
        <p>Visual stories, thoughtfully made</p>
      </div>

      <div className="editorial-title-wrap">
        <p className="editorial-index" aria-hidden="true">01 / PORTFOLIO</p>
        <h1 id="editorial-title" className="editorial-title">Portfolio</h1>
      </div>

      <div className="editorial-details">
        <div className="editorial-copy editorial-copy-left">
          <p className="editorial-kicker">Hello, I'm</p>
          <h2>Graphic<br />Designer</h2>
          <p className="editorial-description">Shaping thoughtful ideas into distinct visual experiences.</p>
        </div>
        <div className="editorial-copy editorial-copy-right">
          <p className="editorial-kicker">Designed by</p>
          <p className="editorial-name">Nafila TK</p>
          <p className="editorial-description">Graphic designer<br />&amp; social media manager</p>
        </div>
      </div>

      <div className="editorial-footer">
        <p>Selected works <span>—</span> 2026</p>
        <p>Kerala, India</p>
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
