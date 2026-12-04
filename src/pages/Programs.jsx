import { Link } from "react-router-dom";
import { photos, impactStats } from "../data";
import "./Programs.css";

function Programs() {
  return (
    <main id="main-content" className="page programs-page">
      <section className="page-hero">
        <p className="section-label">OUR PROGRAMS</p>

        <h1>Turning hearing health awareness into action.</h1>

        <p>
          Through education, community outreach, youth leadership, and
          accessible resources, Sound of the Future helps people better
          understand hearing health and how to protect it.
        </p>
      </section>

      <div className="page-photo-strip">
        <img
          src={photos.outreach}
          alt="Our team sharing hearing-health education at Shell Energy Stadium"
          loading="lazy"
        />
        <img
          src={photos.resources}
          alt="Hearing-health educational resources available at a community venue"
          loading="lazy"
        />
      </div>

      <section
        id="care-package-program"
        className="program-story"
        aria-labelledby="care-package-heading"
      >
        <div className="program-story-inner">
          <div className="program-story-copy">
            <p className="section-label">CARE PACKAGES, IN PRACTICE</p>
            <h2 id="care-package-heading">
              Hearing protection people can take with them.
            </h2>
            <p className="program-story-intro">
              A care package makes hearing-health education tangible. We pair
              practical hearing-protection materials with accessible guides to
              safer listening, then share them through community outreach and
              international volunteer events.
            </p>
            <div className="program-story-stat">
              <strong>{impactStats[1][0]}</strong>
              <span>care packages distributed</span>
            </div>
            <div className="program-story-actions">
              <Link className="primary-button" to="/contact">
                Bring this program to your community
              </Link>
              <Link className="inline-link" to="/get-involved#volunteer">
                Volunteer with us
              </Link>
            </div>
          </div>

          <div className="program-story-media">
            <figure className="program-story-main-image">
              <img
                src="/photos/care-package-assembly.jpg"
                alt="Sound of the Future volunteers assembling care packages with earplugs and hearing-health materials"
                width="1600"
                height="2133"
                loading="lazy"
              />
              <figcaption>Volunteers assembling hearing-protection care packages.</figcaption>
            </figure>
            <figure className="program-story-card-image">
              <img
                src="/photos/care-package-box.jpg"
                alt="A box of prepared earplug care packages ready to share with the community"
                width="1600"
                height="2133"
                loading="lazy"
              />
            </figure>
            <p className="program-story-note">
              Each package pairs practical hearing protection with accessible
              information and a personal message of encouragement.
            </p>
          </div>
        </div>

        <div className="program-story-steps" aria-label="How the program works">
          <article>
            <span>01</span>
            <h3>Prepare useful resources</h3>
            <p>
              Pair hearing-protection materials with guides to safer listening.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Share them in community</h3>
            <p>
              Bring care packages to local outreach and international
              volunteering events.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Keep the conversation going</h3>
            <p>
              Connect practical resources with education, advocacy, and
              community partnerships.
            </p>
          </article>
        </div>
      </section>

      <section className="card-grid">
        <div className="info-card">
          <span>01</span>

          <h3>Hearing Health Education</h3>

          <p>
            We create educational presentations, workshops, digital content, and
            school outreach programs that teach young people how everyday habits
            can affect their hearing.
          </p>
        </div>

        <div className="info-card">
          <span>02</span>

          <h3>Community Outreach</h3>

          <p>
            We participate in community events and public programs where we
            speak directly with students, families, and community members about
            hearing health.
          </p>
        </div>

        <div className="info-card">
          <span>03</span>

          <h3>Care Packages</h3>

          <p>
            We have distributed <strong>{impactStats[1][0]} care packages</strong>,
            pairing hearing-protection materials with accessible safe-listening
            guides.
          </p>
          <Link to="#care-package-program" className="inline-link">
            See how the program works
          </Link>
        </div>

        <div className="info-card">
          <span>04</span>

          <h3>Media & Awareness</h3>

          <p>
            Through social media, podcasts, radio, television, and community
            storytelling, we work to make hearing health part of everyday
            conversation.
          </p>
        </div>

        <div className="info-card">
          <span>05</span>

          <h3>Youth Branches</h3>

          <p>
            Students can bring Sound of the Future into their own schools and
            communities by creating branches that lead local projects, awareness
            campaigns, and service initiatives.
          </p>
        </div>

        <div className="info-card">
          <span>06</span>

          <h3>Advocacy & Representation</h3>

          <p>
            We work to amplify Deaf and hard-of-hearing voices while encouraging
            young people to become advocates for accessibility, inclusion, and
            hearing health.
          </p>
        </div>
      </section>
      <section className="center-cta">
        <h2>Bring hearing-health education to your community.</h2>
        <Link to="/contact" className="primary-button">
          Connect with our team ↗
        </Link>
      </section>
    </main>
  );
}

export default Programs;
