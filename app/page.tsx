import Image from "next/image";
import PortfolioImage from "./components/portfolio-image";
import ScrollReveal from "./components/scroll-reveal";
import SiteHeader from "./components/site-header";

const skills = ["HTML", "CSS", "JavaScript", "TypeScript", "Java", "Python", "PHP"];
const tourPhotos = Array.from({ length: 12 }, (_, index) => index + 1);

const tourHighlights = [
  {
    number: "01",
    title: "Campus visit",
    description: "A closer look at the people and places shaping the tech community.",
    icon: "⌂",
  },
  {
    number: "02",
    title: "Company visit",
    description: "A peek into how ideas move from a team to the real world.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Seminar day",
    description: "Fresh perspectives, new connections, and plenty to take forward.",
    icon: "◎",
  },
];

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <main className="site-shell">
        <SiteHeader />

        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> IT STUDENT &amp; CREATIVE BUILDER</p>
            <h1>Hi, I&apos;m Butch.<br />I make ideas <span>feel real.</span></h1>
            <p className="hero-description">
              A third-year IT student learning to turn curiosity into useful,
              thoughtful digital experiences—one step at a time.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
              <a className="button button-quiet" href="#about">A little about me <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-footnote">
              <span className="footnote-line" />
              <span>Currently learning, always building</span>
            </div>
          </div>

          <div className="hero-art">
            <span className="empty-project-orbit profile-orbit profile-orbit-one" aria-hidden="true" />
            <span className="empty-project-orbit profile-orbit profile-orbit-two" aria-hidden="true" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-art-glow" />
            <PortfolioImage name="prof" alt="Portrait of Butch Reyes" variant="profile" />
            <div className="orbit-tag orbit-tag-top"><span className="tag-dot" /> DIGITAL CRAFT</div>
            <div className="orbit-tag orbit-tag-bottom"><span className="tag-dot" /> OPEN TO OPPORTUNITIES</div>
            <span className="art-cross art-cross-one">+</span>
            <span className="art-cross art-cross-two">+</span>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section about-section reveal" id="about">
          <div className="section-heading">
            <p className="eyebrow"><span>01</span> / THE PERSON BEHIND THE PIXELS</p>
            <h2>Curious by nature.<br /><span>Building by choice.</span></h2>
          </div>
          <div className="about-content">
            <p className="about-lead">
              I&apos;m Butch Reyes, a third-year Information Technology student with
              a growing love for creating things on the web.
            </p>
            <p className="about-copy">
              I enjoy exploring how design and technology work together to make
              everyday experiences clearer and more enjoyable. This portfolio is
              a snapshot of what I&apos;m learning, the places I&apos;ve explored, and
              the work I&apos;m proud to share.
            </p>
            <div className="skill-block">
              <p className="micro-label">TOOLS I&apos;M EXPLORING</p>
              <div className="skill-list">
                {skills.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}
              </div>
            </div>
          </div>
          <div className="about-stamp" aria-hidden="true"><span>IT</span><small>STUDENT<br />SINCE DAY ONE</small></div>
        </section>

        <section className="section journey-section reveal" id="journey">
          <div className="section-topline">
            <div className="section-heading">
              <p className="eyebrow"><span>02</span> / OUTSIDE THE CLASSROOM</p>
              <h2>Educational tour <span>highlights.</span></h2>
            </div>
            <p className="section-aside">A few moments from my educational tour—new places, new perspectives, and plenty of inspiration.</p>
          </div>
          <div className="journey-grid">
            {tourHighlights.map((item, index) => (
              <article className={`journey-card journey-card-${index + 1}`} key={item.number}>
                <div className="journey-card-top">
                  <span className="journey-number">FIELD NOTE / {item.number}</span>
                  <span className="journey-icon" aria-hidden="true">{item.icon}</span>
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="journey-card-line" />
              </article>
            ))}
          </div>
          <div className="certificate-collection">
            <article className="certificate-card" id="certificate">
              <div className="certificate-copy">
                <p className="eyebrow"><span>03</span> / TOUR COMPLETION</p>
                <h3>Certificate of Completion</h3>
                <p>This certificate recognizes the completion of my educational tour in Cebu City.</p>
                <a className="certificate-link" href="/images/certificate.jpg" target="_blank" rel="noreferrer">
                  View certificate <span aria-hidden="true">↗</span>
                </a>
              </div>
              <a className="certificate-image-wrap" href="/images/certificate.jpg" target="_blank" rel="noreferrer" aria-label="Open certificate image in a new tab">
                <Image
                  alt="Certificate of completion for Butch Reyes"
                  className="certificate-image"
                  fill
                  sizes="(max-width: 720px) 100vw, 50vw"
                  src="/images/certificate.jpg"
                />
                <span className="certificate-zoom" aria-hidden="true">↗</span>
              </a>
            </article>
            <div className="certificate-photo-heading">
              <p className="eyebrow"><span>04</span> / TOUR PHOTO ALBUM</p>
              <h3>Moments from the journey.</h3>
              <p className="section-aside">A collection of the visits, people, and memories from my educational tour.</p>
            </div>
            <div className="tour-photo-grid" role="group" aria-label="Educational tour photo highlights">
              {tourPhotos.map((photo, index) => {
                const imageName = `R${photo}`;
                return (
                  <figure className={`tour-photo-card reveal reveal-delay-${(index % 4) + 1}`} key={imageName}>
                    <PortfolioImage name={imageName} alt={`Educational tour highlight ${photo}`} />
                    <figcaption className="tour-photo-caption">
                      <span>EDUCATIONAL TOUR</span>
                      <strong>{String(photo).padStart(2, "0")}</strong>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section projects-section reveal" id="projects">
          <div className="section-topline projects-heading">
            <div className="section-heading">
              <p className="eyebrow"><span>05</span> / WORK IN PROGRESS</p>
              <h2>Projects <span>coming soon.</span></h2>
            </div>
            <p className="section-aside">I&apos;m still working on my first projects. I&apos;ll share them here when they&apos;re ready.</p>
          </div>
          <div className="projects-empty">
            <div className="empty-project-art" aria-hidden="true">
              <span className="empty-project-orbit empty-project-orbit-one" />
              <span className="empty-project-orbit empty-project-orbit-two" />
              <span className="empty-project-mark">＋</span>
            </div>
            <div>
              <p className="project-kicker">A NEW CHAPTER IS LOADING</p>
              <h3>No projects to show just yet.</h3>
              <p>For now, explore the photos and moments from my educational tour.</p>
              <a className="certificate-link" href="#journey">See tour highlights <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="contact-section reveal" id="contact">
          <div className="contact-orb" aria-hidden="true">BR</div>
          <div className="contact-copy">
            <p className="eyebrow"><span>06</span> / YOUR TURN</p>
            <h2>Have an idea?<br /><span>Let&apos;s make it happen.</span></h2>
            <p>I&apos;m always happy to connect, learn, and talk about what we could create together.</p>
          </div>
          <div className="contact-actions">
            <a className="button button-primary contact-button" href="mailto:hello@example.com">
              Say hello <span aria-hidden="true">↗</span>
            </a>
            <div className="social-links" aria-label="Social profiles">
              <a
                aria-label="Instagram profile"
                className="social-link"
                href="https://www.instagram.com/butchryss"
                rel="noreferrer"
                target="_blank"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle className="social-dot" cx="17.5" cy="6.5" r="1" />
                </svg>
              </a>
              <a
                aria-label="Facebook profile"
                className="social-link"
                href="https://www.facebook.com/butch.reyes.1485?mibextid=wwXIfr&amp;rdid=Zgq5Gvy9btlErCPd&amp;share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Ea936p9X1%2F%3Fmibextid%3DwwXIfr#"
                rel="noreferrer"
                target="_blank"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M13.5 21v-7.4H16l.4-2.9h-2.9V8.9c0-.8.3-1.4 1.5-1.4h1.5V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8.1v2.9h2.5V21h2.9Z" />
                </svg>
              </a>
              <a
                aria-label="GitHub profile"
                className="social-link"
                href="https://github.com/Rtwo"
                rel="noreferrer"
                target="_blank"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.26-1.65-1.26-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.74 2.66 1.24 3.31.95.1-.74.4-1.24.72-1.53-2.51-.29-5.15-1.26-5.15-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.44.11-3 0 0 .95-.3 3.11 1.16a10.8 10.8 0 0 1 5.68 0c2.16-1.46 3.11-1.16 3.11-1.16.62 1.56.23 2.71.11 3 .73.79 1.17 1.8 1.17 3.04 0 4.35-2.64 5.31-5.16 5.59.41.35.77 1.04.77 2.1v3.1c0 .3.21.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <a className="footer-brand" href="#home">BR<span>.</span></a>
          <p>Designed with curiosity <span aria-hidden="true">·</span> Built one step at a time.</p>
          <a className="back-to-top" href="#home">BACK TO TOP <span aria-hidden="true">↑</span></a>
        </footer>
      </main>
    </>
  );
}
