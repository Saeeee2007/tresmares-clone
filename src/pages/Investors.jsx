import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Navbar/Navbar";
import { contactImages } from "../components/Contact/ContactData";
import "./Investors.scss";

gsap.registerPlugin(ScrollTrigger);

const FUND_CARDS = [
  { name: "Tresmares Preferred Growth II, S.C.R., S.A.", href: "#" },
  { name: "Tresmares Growth Management Coinvest, S.C.R., S.A.", href: "#" },
  { name: "Tresmares Growth Fund IV, S.C.R., S.A.", href: "#" },
  { name: "Tresmares Growth Fund III, S.C.R., S.A", href: "#" },
  { name: "Tresmares Growth Fund II, S.C.R., S.A", href: "#" },
  { name: "Other relevant documentation", href: "#" },
];

const HEADING_LINES = [
  "The opportunity to create, grow,",
  "and look ahead",
];

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3 8H13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3.4 5.7H1V14h2.4V5.7ZM2.2 4.6a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8ZM5.2 5.7h2.3v1.1h.03c.32-.6 1.1-1.24 2.27-1.24 2.43 0 2.88 1.6 2.88 3.68V14h-2.4V9.72c0-1.02-.02-2.33-1.42-2.33-1.42 0-1.64 1.11-1.64 2.25V14H5.2V5.7Z" fill="currentColor" />
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="1.5" y="3" width="13" height="10" rx="1.2" stroke="currentColor" strokeWidth="1.2" />
    <path d="M2.2 3.8 8 8.6l5.8-4.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Investors = () => {
  const ctaSectionRef = useRef(null);
  const marqueeTrackRef = useRef(null);
  const marqueeTweenRef = useRef(null);

  // Letter-by-letter heading reveal on scroll into view
  useGSAP(
    () => {
      const letters = ctaSectionRef.current.querySelectorAll("h2 span");
      gsap.to(letters, {
        opacity: 1,
        stagger: 0.05,
        scrollTrigger: {
          trigger: ctaSectionRef.current,
          start: "top 40%",
          end: "top 10%",
          scrub: true,
        },
      });
    },
    { scope: ctaSectionRef }
  );

  // Infinite marquee: track holds the image list duplicated once, xPercent is
  // wrapped between -50 and 0 so it loops forever with no visible jump.
  useGSAP(
    () => {
      const track = marqueeTrackRef.current;
      if (!track) return;

      gsap.set(track, { xPercent: -50 });

      marqueeTweenRef.current = gsap.to(track, {
        xPercent: 0,
        duration: 40,
        ease: "none",
        repeat: -1,
        modifiers: {
          xPercent: gsap.utils.wrap(-50, 0),
        },
      });
    },
    { scope: marqueeTrackRef }
  );

  // Scroll down -> marquee plays forward (left to right).
  // Scroll up -> marquee reverses (right to left). Never stops, only the
  // direction (timeScale) eases smoothly between the two.
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let lastDirection = 1;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const direction =
        currentScrollY > lastScrollY
          ? 1
          : currentScrollY < lastScrollY
          ? -1
          : lastDirection;
      lastScrollY = currentScrollY;

      if (direction !== lastDirection && marqueeTweenRef.current) {
        lastDirection = direction;
        gsap.to(marqueeTweenRef.current, {
          timeScale: direction,
          duration: 0.6,
          ease: "power2.out",
          overwrite: true,
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="investors-page">
      <Navbar />
      <section className="investors-hero">
        <span className="investors-hero__eyebrow">Investors</span>
        <h1 className="investors-hero__heading">
          All relevant information for our shareholders
        </h1>
      </section>

      <section className="investors-funds">
        {FUND_CARDS.map((fund) => (
          <a href={fund.href} className="investors-funds__card" key={fund.name}>
            <h3 className="investors-funds__title">{fund.name}</h3>
            <span className="investors-funds__arrow" aria-hidden="true">
              <ArrowIcon />
            </span>
          </a>
        ))}
      </section>

      <section ref={ctaSectionRef} className="investors-cta">
        <h2 className="investors-cta__heading">
          {HEADING_LINES.map((line, lineIndex) => (
            <div key={lineIndex}>
              {line.split("").map((char, charIndex) => (
                <span key={charIndex}>{char === " " ? "\u00A0" : char}</span>
              ))}
            </div>
          ))}
        </h2>

        <a href="#contact" className="investors-cta__contact-link">
          Contact us
        </a>

        <div className="investors-cta__track-wrapper">
          <div className="investors-cta__track" ref={marqueeTrackRef}>
            {[...contactImages, ...contactImages].map((image, index) => (
              <div className="investors-cta__item" key={`${image}-${index}`}>
                <img src={image} alt="" />
              </div>
            ))}
          </div>
        </div>

        <div className="investors-cta__socials">
          <a
            href="https://linkedin.com"
            className="investors-cta__social"
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <LinkedInIcon />
          </a>
          <a
            href="mailto:hello@tresmares.com"
            className="investors-cta__social"
            aria-label="Email"
          >
            <MailIcon />
          </a>
        </div>
      </section>
      <footer className="site-legal-footer">
        <nav aria-label="Legal links"><a href="#legal">Legal Notice</a><a href="#privacy">Privacy Policy</a><a href="#cookies">Cookies Policy</a><a href="#whistleblowing">Whistleblowing channel</a><a href="#internal">Internal channel policy</a></nav>
        <span>© 2025 Tresmares Capital is registered with the CNMV.</span>
      </footer>
    </main>
  );
};

export default Investors;
