import { Link } from "react-router-dom";
import { photos, impactStats } from "../data";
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
            We have distributed <strong>{impactStats[1][0]} care packages</strong>.
            Our hearing-health care packages provide practical resources such as
            hearing-protection materials and educational guides about safe
            listening habits.
          </p>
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
