import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { impactStats, links, photos } from "../data";
import AnimatedNumber from "../components/AnimatedNumber";
import "./Home.css";

const newPhotos = {
  workshop: "/photos/volunteer-workshop.jpg",
  cards: "/photos/handwritten-cards.jpg",
  resources: "/photos/hearing-health-resources.jpg",
  display: "/photos/community-display.jpg",
  team: "/photos/outreach-team.jpg",
};

const stories = [
  {
    category: "Youth-led action",
    title: "Volunteers in action",
    image: newPhotos.workshop,
    width: 1600,
    height: 1200,
    alt: "Young volunteers working together around tables at a community workshop",
    text: "Our volunteers come together to create resources, connect with one another, and make hearing-health advocacy more accessible.",
    to: "/get-involved",
    action: "Join our volunteers",
  },
  {
    category: "Community outreach",
    title: "Hearing-health education",
    image: photos.outreach,
    width: 1600,
    height: 1200,
    alt: "Visitors at the Sound of the Future booth at Shell Energy Stadium",
    text: "At STEM GO PRO FEST in Houston, we brought hands-on hearing-health education to more than 625 students and adults.",
    to: "/impact#community",
    action: "Read about our outreach",
  },
  {
    category: "In the media",
    title: "Hearing health in the news",
    image: photos.interview,
    width: 900,
    height: 876,
    alt: "Sound of the Future co-founders speaking with a KPRC 2 interviewer",
    text: "Our co-founders joined KPRC 2 to share how Sound of the Future started and why it matters to talk about hearing loss.",
    to: "/impact#media",
    action: "Explore our media coverage",
  },
];

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

const impactTicker = [
  "Hearing protection", "Care package distributions", "Community education",
  "Deaf & hard-of-hearing inclusion", ...impactStats.map(([value, label]) => `${value} ${label}`),
];

function RollingHeadline() {
  const headline = useRef(null);
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    const element = headline.current;
    if (!window.IntersectionObserver) {
      setRolling(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.2) setRolling(true);
      else if (!entry.isIntersecting) setRolling(false);
    }, { threshold: [0, 0.2] });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <h1 ref={headline} className={`sotf-rolling-headline${rolling ? " is-rolling" : ""}`} aria-label="Hear today. Protect tomorrow.">
      <span className="sotf-headline-line" aria-hidden="true">
        <span className="sotf-word"><span>Hear</span></span>{" "}
        <span className="sotf-word"><span>today.</span></span>
      </span>
      <span className="sotf-headline-line sotf-headline-accent" aria-hidden="true">
        <span className="sotf-word"><span>Protect</span></span>{" "}
        <span className="sotf-word"><span>tomorrow.</span></span>
      </span>
    </h1>
  );
}

export default function Home() {
  const heroVideo = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = heroVideo.current;
    const syncMotion = () => {
      if (motion.matches) video.pause();
      else video.play().catch(() => {});
    };
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  const toggleVideo = () => {
    const video = heroVideo.current;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };
  return (
    <main id="main-content" className="home-page">
      <section className="sotf-hero">
        <div className="sotf-hero-media" aria-hidden="true">
          <video
            ref={heroVideo}
            src="/sound-of-the-future-homepage.mp4"
            poster={newPhotos.workshop}
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
        </div>
        <div className="wrap sotf-hero-layout">
          <div className="sotf-intro">
            <div className="sotf-hero-badges">
              <span>501(c)(3) nonprofit</span><span>Youth-led</span><span>Community-driven</span>
            </div>
            <RollingHeadline />
            <p>
              We help people protect their hearing and build communities that
              include Deaf and hard-of-hearing people.
            </p>
            <div className="actions">
              <Link className="primary-button" to="/donate">Donate</Link>
              <Link className="secondary-button" to="/get-involved#volunteer">Volunteer with us</Link>
            </div>
            <p className="sotf-hero-note">Together, we can make hearing health education accessible to every community.</p>
          </div>
        </div>
        <button className="sotf-video-control" type="button" onClick={toggleVideo} aria-label={playing ? "Pause background video" : "Play background video"}>
          <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span> {playing ? "Pause" : "Play"}
        </button>
      </section>

      <section className="sotf-press" aria-label="Media coverage">
        <div className="wrap sotf-press-layout">
          <span>Featured in</span>
          <Link to="/impact#media">KPRC 2 Houston <Arrow /></Link>
          <Link to="/impact#media">KPFT Houston Community Radio <Arrow /></Link>
        </div>
      </section>

      <section className={`sotf-impact-strip${tickerPaused ? " is-paused" : ""}`} aria-label="Areas of impact">
        <div className="sotf-ticker-window">
          <div className="sotf-ticker-track">
            {[0, 1].map((copy) => (
              <div className="sotf-ticker-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
                {impactTicker.map((item) => <span key={item}>{item}</span>)}
              </div>
            ))}
          </div>
        </div>
        <button type="button" className="sotf-ticker-toggle" onClick={() => setTickerPaused(!tickerPaused)} aria-label={tickerPaused ? "Resume scrolling impact highlights" : "Pause scrolling impact highlights"}>{tickerPaused ? "▶" : "Ⅱ"}</button>
      </section>

      <section className="wrap section-space sotf-mission">
        <div className="sotf-mission-copy">
          <p className="section-label">Our mission</p>
          <h2>Hearing health starts <em>with a conversation.</em></h2>
          <p>
            Sound of the Future grew out of Catherine’s experience with hearing
            loss and a conversation with Sanni. Now our volunteers bring
            hearing-health education and resources to schools, community events,
            and families.
          </p>
          <Link className="inline-link" to="/about">Meet our founders <Arrow /></Link>
        </div>
        <figure className="sotf-mission-photo">
          <img src={newPhotos.team} alt="Sound of the Future volunteers beside a hearing-health education table" width="1400" height="1050" loading="lazy" />
          <figcaption><span className="sotf-photo-dot" /> Youth-led. Community-driven.</figcaption>
        </figure>
        <div className="sotf-stats" aria-label="Our impact at a glance">
          <p className="sotf-stats-kicker">THE IMPACT WE MAKE TOGETHER</p>
          <dl>
            {impactStats.map(([value, label, description]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd><AnimatedNumber value={value} /></dd>
                <dd className="sotf-stat-description">{description}</dd>
              </div>
            ))}
          </dl>
          <div className="sotf-stats-note">
            <span>Organization-reported totals</span>
            <Link to="/impact" className="inline-link">See our impact <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="sotf-video-section" aria-labelledby="intro-video-title">
        <div className="wrap sotf-video-layout">
          <div className="sotf-video-copy">
            <p className="section-label">Meet Sound of the Future</p>
            <h2 id="intro-video-title">Hear what we have to say.</h2>
            <p>Discover how a youth-led initiative is bringing hearing-health education, accessibility, and advocacy into everyday conversations.</p>
            <Link className="primary-button" to="/about">Explore more about us <Arrow /></Link>
          </div>
          <figure className="sotf-portrait-film">
            <video
              className="sotf-video-player"
              src="/videos/sotf-introduction.mp4"
              controls
              playsInline
              preload="metadata"
              aria-label="Sound of the Future introduction"
            />
            <figcaption>We are Sound of the Future</figcaption>
          </figure>
        </div>
      </section>

      <section className="sotf-feature">
        <div className="wrap section-space sotf-feature-layout">
          <div className="sotf-feature-collage">
            <img className="sotf-collage-main" src={newPhotos.display} alt="Hearing health outreach display with ear models and educational materials" width="1600" height="1200" loading="lazy" />
            <img className="sotf-collage-detail" src={newPhotos.resources} alt="Close-up of Sound of the Future hearing-health resources and outreach supplies" width="1050" height="1400" loading="lazy" />
          </div>
          <div>
            <p className="section-label">Featured initiative</p>
            <h2>Small packages. <em>Lasting impact.</em></h2>
            <p>
              Our volunteers share earplugs and hearing-health guides so families
              leave outreach events with practical resources they can use.
            </p>
            <div className="actions">
              <Link className="primary-button" to="/programs">Explore our programs <Arrow /></Link>
              <Link className="inline-link" to="/donate">Support our work <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section-space sotf-stories">
        <div className="section-heading">
          <div><p className="section-label">Latest initiatives</p><h2>Our work in action.</h2></div>
          <Link className="inline-link" to="/impact">More stories <Arrow /></Link>
        </div>
        <div className="sotf-story-grid">
          {stories.map(({ category, title, image, width, height, alt, text, to, action }) => (
            <article key={title}>
              <div className="sotf-story-image"><img src={image} alt={alt} width={width} height={height} loading="lazy" /><span>{category}</span></div>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link className="inline-link" to={to}>{action} <Arrow /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sotf-photo-callout">
        <div className="wrap sotf-photo-callout-layout">
          <img src={newPhotos.cards} alt="Colorful handwritten cards arranged on a table by volunteers" width="1050" height="1400" loading="lazy" />
          <div>
            <p className="section-label">Volunteer with us</p>
            <h2>Make a difference with your time.</h2>
            <p>From handwritten messages to hearing-health education, our volunteers turn small acts of kindness into opportunities to connect. Join our community or earn service hours online from anywhere.</p>
            <div className="actions">
              <Link className="primary-button" to="/get-involved#volunteer">Become a volunteer</Link>
              <Link className="sotf-volunteer-link" to="/get-involved/service-hours">Earn service hours online</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="podcast-section">
        <div className="wrap podcast-layout">
          <div>
            <h2>The Sound of the Future Podcast</h2>
            <p>Conversations about hearing health, personal stories, and youth advocacy.</p>
          </div>
          <div className="podcast-links">
            <a href={links.spotify}>Listen on Spotify <Arrow /></a>
            <a href={links.iheart}>Listen on iHeartRadio <Arrow /></a>
            <a href={links.youtube}>Watch on YouTube <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="wrap section-space home-close">
        <h2>Bring hearing-health education to your community.</h2>
        <p>Volunteer, start a branch, or invite us to work with your school or organization.</p>
        <div className="actions">
          <Link className="primary-button" to="/get-involved#volunteer">Volunteer with us</Link>
          <Link className="secondary-button" to="/contact">Contact our team</Link>
        </div>
      </section>
    </main>
  );
}
