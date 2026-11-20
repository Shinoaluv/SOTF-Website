import { useEffect, useRef, useState } from "react";

export default function AnimatedNumber({ value }) {
  const node = useRef(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const match = value.match(/^(\D*?)([\d,]+)(.*)$/);
    if (!match || !window.IntersectionObserver) return;
    const [, prefix, digits, suffix] = match;
    const target = Number(digits.replaceAll(",", ""));
    const format = (n) => `${prefix}${digits.includes(",") ? n.toLocaleString("en-US") : n}${suffix}`;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let active = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        active = false;
        cancelAnimationFrame(frame);
        setDisplay(value);
      } else if (entry.intersectionRatio >= .25 && !active) {
        active = true;
        if (motion.matches) { setDisplay(value); return; }
        const start = performance.now();
        const animate = (now) => {
          const t = Math.min(1, (now - start) / 1250);
          const eased = 1 - (1 - t) ** 3;
          setDisplay(t === 1 ? value : format(Math.round(target * eased)));
          if (t < 1) frame = requestAnimationFrame(animate);
        };
        setDisplay(format(0));
        frame = requestAnimationFrame(animate);
      }
    }, { threshold: [0, .25] });
    const onMotion = () => {
      if (motion.matches) { cancelAnimationFrame(frame); setDisplay(value); }
    };
    motion.addEventListener("change", onMotion);
    observer.observe(node.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", onMotion);
    };
  }, [value]);
  return <span ref={node} className="animated-number"><span className="sotf-visually-hidden">{value}</span><span aria-hidden="true">{display}</span></span>;
}
