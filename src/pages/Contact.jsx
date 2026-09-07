import React, { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Navbar/Navbar";
import { contactImages } from "../components/Contact/ContactData";
import "./Contact.scss";

gsap.registerPlugin(ScrollTrigger);

const OFFICES = [
  {
    city: "Madrid",
    addressLines: ["C/ Serrano 37, 4a planta", "28001 Madrid."],
    email: "info@tresmarescapital.com",
    phone: "+34 919 042 621",
  },
  {
    city: "Londres",
    addressLines: ["11 Albemarle – 2nd floor, W1S", "4HH, London."],
    email: "info@tresmarescapital.com",
    phone: "+44 2080 507 448",
  },
  {
    city: "Frankfurt",
    addressLines: ["Rathenaupl. 1A – 3rd Floor", "60313 Frankfurt am Main."],
    email: "info@tresmarescapital.com",
    phone: null,
  },
];

const CTA_HEADING_LINES = [
  "The opportunity to create, grow,",
  "and look ahead",
];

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

const Contact = () => {
  const ctaSectionRef = useRef(null);
  const marqueeTrackRef = useRef(null);
  const marqueeTweenRef = useRef(null);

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

  // Infinite marquee: the track holds the image list duplicated once, and
  // xPercent is wrapped between -50 and 0 so it loops forever with no jump.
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
  // Scroll up -> marquee reverses (right to left). It never stops either way,
  // only the direction (timeScale) changes, and it eases smoothly between them.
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
    <main className="contact-page">
      <Navbar />
      <section className="contact-hero">
        <div className="contact-hero__content">
          <h1 className="contact-hero__heading">
            Contact with
            <br />
            Tresmares
          </h1>

          <div className="contact-hero__offices">
            <div className="contact-hero__offices-headers">
              {OFFICES.map((office) => (
                <h3 key={office.city}>{office.city}</h3>
              ))}
            </div>

            <div className="contact-hero__offices-details">
              {OFFICES.map((office) => (
                <div className="contact-hero__office" key={office.city}>
                  <p className="contact-hero__address">
                    {office.addressLines.map((line) => (
                      <React.Fragment key={line}>
                        {line}
                        <br />
                      </React.Fragment>
                    ))}
                  </p>
                  <a
                    href={`mailto:${office.email}`}
                    className="contact-hero__email"
                  >
                    {office.email}
                  </a>
                  {office.phone && (
                    <a
                      href={`tel:${office.phone.replace(/\s/g, "")}`}
                      className="contact-hero__phone"
                    >
                      {office.phone}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-hero__images">
          <div
            className="contact-hero__image contact-hero__image--top"
            role="img"
            aria-label="Tresmares office"
            style={{ backgroundImage: "url(https://www.tresmarescapital.com/wp-content/uploads/2025/11/Rectangle-167.jpg)" }}
          />
          <div
            className="contact-hero__image contact-hero__image--bottom"
            role="img"
            aria-label="Tresmares office"
            style={{ backgroundImage: "url(https://www.tresmarescapital.com/wp-content/uploads/2025/11/Rectangle-167.jpg)" }}
          />
        </div>
      </section>

      <section className="contact-cta" ref={ctaSectionRef}>
        <h2 className="contact-cta__heading">
          {CTA_HEADING_LINES.map((line, lineIndex) => (
            <div key={lineIndex}>
              {line.split("").map((char, charIndex) => (
                <span key={charIndex}>{char === " " ? "\u00A0" : char}</span>
              ))}
            </div>
          ))}
        </h2>
        <a href="#contact" className="contact-cta__contact-link">
          Contact us
        </a>

        <div className="contact-cta__track-wrapper">
          <div className="contact-cta__track" ref={marqueeTrackRef}>
            {[...contactImages, ...contactImages].map((image, index) => (
              <div className="contact-cta__item" key={`${image}-${index}`}>
                <img src={image} alt="" />
              </div>
            ))}
          </div>
        </div>

        <div className="contact-cta__socials">
          <a
            href="https://linkedin.com"
            className="contact-cta__social"
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <LinkedInIcon />
          </a>
          <a
            href="mailto:hello@tresmares.com"
            className="contact-cta__social"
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

export default Contact;
