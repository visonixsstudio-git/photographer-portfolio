"use client";

import { useEffect, useRef } from "react";

export default function ToTop() {
  const link = useRef(null);

  useEffect(() => {
    const update = () => {
      const room = document.documentElement.scrollHeight - innerHeight;
      const read = room > 0 ? Math.min(1, scrollY / room) : 0;
      link.current.style.setProperty("--read", read);
      link.current.dataset.state = scrollY < innerHeight * .6 ? "hidden" : room - scrollY < 80 ? "end" : "shown";
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return (
    <a className="totop" href="#top" aria-label="Back to top" data-state="hidden" ref={link}>
      <span>Back to top</span>
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <circle className="track" cx="28" cy="28" r="22" />
        <circle className="fill" cx="28" cy="28" r="22" pathLength="1" />
        <path d="M28 37V20M21 27l7-7 7 7" />
      </svg>
    </a>
  );
}
