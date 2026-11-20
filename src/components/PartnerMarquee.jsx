import { useState } from "react";

// Public branding references. School-wide and parent-organization marks are
// displayed with the exact chapter name below; unverified marks are omitted.
const keyClub = "https://www.keyclub.org/wp-content/uploads/2025/10/KCI-SLP-Stacked.png";
const bridgeland = "https://pbs.twimg.com/profile_images/941019066268971008/x4ZldzQq.jpg";
const partners = [
  { name: "Hearing the Call", image: "https://hearingthecall.org/wp-content/uploads/2023/03/Hearing-the-Call-NATIONAL-LOGO-White-1024x859.png", dark: true },
  { name: "Hearing Health Institute" },
  { name: "TechFest Live", image: "https://cdn.abcotvs.com/dip/images/16079662_032525-ktrk-tech-fest-live-img.jpg", photo: true },
  { name: "Kendra Scott", image: "https://mmx.prnewswire.com/media/1000688/Kendra_Scott_Logo.jpg?p=facebook" },
  { name: "Bridgeland HS HOSA", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Logo_Health_Occupations_Students_of_America.svg/960px-Logo_Health_Occupations_Students_of_America.svg.png" },
  { name: "Bridgeland HS Biomedical Engineering Club", image: bridgeland },
  { name: "Bridgeland HS AROTC", image: bridgeland },
  { name: "Bridgeland HS Key Club", image: keyClub },
  { name: "Cy Ranch HS Key Club", image: keyClub },
  { name: "inSPIRE Rock", image: "https://www.climbingbusinessjournal.com/wp-content/uploads/inspire-630x500.jpg", photo: true },
  { name: "Dream Big Academy" },
  { name: "Africanbookproject Library" },
  { name: "Nurture Women Care" },
];

function PartnerCard({ partner }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <li className="sponsor-marquee-item partner-marquee-item">
      <div className={`partner-marquee-visual${partner.dark ? " partner-dark-logo" : ""}${partner.photo ? " partner-photo" : ""}`}>
        {(!partner.image || !loaded || failed) && <span className="partner-name-placeholder" aria-hidden="true">{partner.name}</span>}
        {partner.image && !failed && <img src={partner.image} alt="" referrerPolicy="no-referrer" loading="lazy" className={loaded ? "is-loaded" : ""} onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />}
      </div>
      <span className="partner-marquee-name">{partner.name}</span>
    </li>
  );
}

export default function PartnerMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="partners" className={`sponsor-marquee partner-marquee${paused ? " is-paused" : ""}`} aria-labelledby="partner-marquee-heading">
      <div className="wrap sponsor-marquee-heading">
        <div>
          <p className="section-label">Working together for better hearing health</p>
          <h2 id="partner-marquee-heading">Our partners</h2>
        </div>
      </div>
      <div className="sponsor-marquee-window">
        <div className="sponsor-marquee-track">
          {[0, 1].map((copy) => (
            <ul className="sponsor-marquee-group" key={copy} aria-hidden={copy ? true : undefined}>
              {partners.map((partner) => <PartnerCard key={partner.name} partner={partner} />)}
            </ul>
          ))}
        </div>
      </div>
      <div className="wrap sponsor-marquee-controls"><button type="button" className="sponsor-marquee-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume scrolling partners" : "Pause scrolling partners"}>{paused ? "▶ Play" : "Ⅱ Pause"}</button></div>
    </section>
  );
}
