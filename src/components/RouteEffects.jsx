import { useEffect } from "react";
import { useLocation } from "react-router-dom";
const titles = {
  "/": "Hear today. Protect tomorrow.",
  "/about": "About us",
  "/programs": "Our work",
  "/impact": "Our impact",
  "/get-involved": "Get involved",
  "/get-involved/service-hours": "Earn Service Hours Online With Us",
  "/donate": "Donate",
  "/contact": "Contact",
};
export default function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = `${titles[pathname] || "Page not found"} | Sound of the Future`;
    const frame = requestAnimationFrame(() => {
      const target = hash
        ? document.getElementById(decodeURIComponent(hash.slice(1)))
        : document.getElementById("main-content");
      if (hash && target) target.scrollIntoView({ behavior: "instant" });
      else window.scrollTo({ top: 0, behavior: "instant" });
      if (target) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const main = document.getElementById("main-content");
    if (!main) return;
    const targets = main.querySelectorAll([
      ".sotf-story-grid article", ".sotf-mission-photo", ".sotf-mission-copy",
      ".sotf-feature-collage", ".sotf-feature-layout > div:last-child",
      ".sotf-photo-callout-layout > *", ".sotf-stats dl > div", ".impact-number",
      ".info-card", ".contact-card", ".value-card", ".founder-card",
      ".event-feature", ".education-list > div", ".service-opportunity",
      ".sponsor-list > li", ".page-photo-strip > img", ".fundraising-row > div",
    ].join(","));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
        if (isIntersecting && intersectionRatio >= .12) target.classList.add("sotf-pop-visible");
        else if (!isIntersecting) target.classList.remove("sotf-pop-visible");
      });
    }, { threshold: [0, .12] });
    targets.forEach((target, i) => {
      target.classList.add("sotf-scroll-pop");
      target.style.setProperty("--pop-delay", `${(i % 3) * 85}ms`);
      observer.observe(target);
    });
    return () => {
      observer.disconnect();
      targets.forEach((target) => {
        target.classList.remove("sotf-scroll-pop", "sotf-pop-visible");
        target.style.removeProperty("--pop-delay");
      });
    };
  }, [pathname]);
  return null;
}
