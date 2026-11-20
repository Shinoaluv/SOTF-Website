import { useState } from "react";
import { Link } from "react-router-dom";

const sponsors = [
  { name: "Hopdoddy", image: "/sponsors/hopdoddy.svg" },
  { name: "JK Hair Salon", image: "/sponsors/jk-hair-salon.png" },
  { name: "The Home Depot", image: "/sponsors/home-depot.svg" },
  { name: "Costco", image: "/sponsors/costco.png" },
  { name: "Half Price Books", image: "/sponsors/half-price-books.png" },
];

export default function SponsorMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="sponsors" className={`sponsor-marquee${paused ? " is-paused" : ""}`} aria-labelledby="sponsor-marquee-heading">
      <div className="wrap sponsor-marquee-heading">
        <div>
          <p className="section-label">Made possible by our community</p>
          <h2 id="sponsor-marquee-heading">Our sponsors</h2>
        </div>
        <Link to="/impact#supporters" className="inline-link">Meet our supporters</Link>
      </div>
      <div className="sponsor-marquee-window">
        <div className="sponsor-marquee-track">
          {[0, 1].map((copy) => (
            <ul className="sponsor-marquee-group" key={copy} aria-hidden={copy ? true : undefined}>
              {sponsors.map(({ name, image }) => (
                <li key={name} className="sponsor-marquee-item"><img src={image} alt={copy ? "" : name} loading="lazy" /></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="wrap sponsor-marquee-controls"><button type="button" className="sponsor-marquee-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume scrolling sponsors" : "Pause scrolling sponsors"}>{paused ? "▶ Play" : "Ⅱ Pause"}</button></div>
    </section>
  );
}
