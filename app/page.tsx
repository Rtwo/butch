import Image from "next/image";
import PortfolioImage from "./components/portfolio-image";
import ScrollReveal from "./components/scroll-reveal";
import SiteHeader from "./components/site-header";

const skills = ["HTML", "CSS", "JavaScript", "TypeScript", "Java", "Python", "PHP"];
const projects = Array.from({ length: 12 }, (_, index) => index + 1);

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
    icon: "✳",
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
              thoughtful digital experiences—one project at a time.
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
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-art-glow" />
            <PortfolioImage name="prof" alt="Portrait of Butch Reyes" variant="profile" />
            <div className="orbit-tag orbit-tag-top"><span className="tag-spark">✳</span> DIGITAL CRAFT</div>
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
              <h2>Learning looks good <span>on the move.</span></h2>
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
          <p className="section-note"><span className="note-star">✳</span> The best lessons sometimes happen beyond the screen.</p>
        </section>

        <section className="section certificate-section reveal" id="certificate">
          <div className="section-topline">
            <div className="section-heading">
              <p className="eyebrow"><span>03</span> / PROOF OF THE JOURNEY</p>
              <h2>Milestones <span>worth keeping.</span></h2>
            </div>
            <p className="section-aside">A little recognition for showing up, staying curious, and learning beyond the classroom.</p>
          </div>
          <article className="certificate-card">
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
            <div className="certificate-copy">
              <p className="project-kicker">EDUCATIONAL TOUR / CEBU CITY</p>
              <h3>Certificate of Completion</h3>
              <p>Recognizing my participation and completion of the educational tour. An experience full of new places, people, and perspectives.</p>
              <a className="certificate-link" href="/images/certificate.jpg" target="_blank" rel="noreferrer">
                View certificate <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </section>

        <section className="section projects-section reveal" id="projects">
          <div className="section-topline projects-heading">
            <div className="section-heading">
              <p className="eyebrow"><span>04</span> / A LITTLE OF WHAT I&apos;VE MADE</p>
              <h2>Projects &amp; <span>snapshots.</span></h2>
            </div>
            <p className="section-aside">A growing collection of class projects, experiments, and moments along the way.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => {
              const label = `R${project}`;
              return (
                <article className={`project-card reveal reveal-delay-${(index % 4) + 1}`} key={project}>
                  <PortfolioImage name={label} alt={`${label} portfolio photo`} />
                  <div className="project-info">
                    <div>
                      <p className="project-kicker">PROJECT / {String(project).padStart(2, "0")}</p>
                      <h3>Project {String(project).padStart(2, "0")}</h3>
                    </div>
                    <span className="project-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p className="project-caption">A highlight from my learning journey.</p>
                </article>
              );
            })}
          </div>
          <p className="gallery-note"><span className="gallery-note-icon">✳</span> Your project photos are <code>R1.jpg</code> through <code>R12.jpg</code> in <code>public/images/</code>.</p>
        </section>

        <section className="contact-section reveal" id="contact">
          <div className="contact-orb" aria-hidden="true">BR</div>
          <div className="contact-copy">
            <p className="eyebrow"><span>05</span> / YOUR TURN</p>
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
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <a className="footer-brand" href="#home">BR<span>.</span></a>
          <p>Designed with curiosity <span aria-hidden="true">✳</span> Built one step at a time.</p>
          <a className="back-to-top" href="#home">BACK TO TOP <span aria-hidden="true">↑</span></a>
        </footer>
      </main>
    </>
  );
}
