import React, { useState, useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Team.scss";

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ["Strategy", "Position", "Office"];

// Swap `photo` with your actual headshot file paths
const TEAM_MEMBERS = [
  { name: "Aleix Roig", role: "Associate", photo: "/assets/team/aleix-roig.jpg" },
  { name: "Álvaro Nieves", role: "Finance Analyst", photo: "/assets/team/alvaro-nieves.jpg" },
  { name: "Anna Raszke", role: "Executive Assistant", photo: "/assets/team/anna-raszke.jpg" },
  { name: "Arturo de Vicente", role: "Principal", photo: "/assets/team/arturo-de-vicente.jpg" },
  { name: "Ben Barnaby", role: "Senior Partner", photo: "/assets/team/arturo-de-vicente.jpg" },
  { name: "Borja Cuellra", role: "Senior Partner", photo: "/assets/team/arturo-de-vicente.jpg" },
  { name: "Borja Gomez", role: "Partner", photo: "/assets/team/arturo-de-vicente.jpg" },
  { name: "Borja Lahore", role: "CEO", photo: "/assets/team/arturo-de-vicente.jpg" },
  { name: "Borja oyazarbal", role: "Chairman", photo: "/assets/team/arturo-de-vicente.jpg" },
  { name: "Carlos Manzano", role: "Board Member", photo: "/assets/team/arturo-de-vicente.jpg" },
  { name: "Cayetana Lamelas", role: "Board Member", photo: "/assets/team/arturo-de-vicente.jpg" },
];

const TEAM_MEMBERS_PER_PAGE = 12;

const CTA_HEADING_LINES = [
  "The opportunity to create, grow,",
  "and look ahead",
];

// Swap these for your real office/contact photography
const CTA_IMAGES = [
  { id: 1, src: "/assets/contact/office-1.jpg", alt: "Meeting room" },
  { id: 2, src: "/assets/contact/office-2.jpg", alt: "Reception area" },
  { id: 3, src: "/assets/contact/office-3.jpg", alt: "Lounge seating" },
  { id: 4, src: "/assets/contact/office-4.jpg", alt: "Office window" },
  { id: 5, src: "/assets/contact/office-5.jpg", alt: "Workspace" },
];

const SortIcon = () => (
  <svg
    className="team-hero__sort-icon"
    width="12"
    height="16"
    viewBox="0 0 12 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M6 0L11 5H1L6 0Z" fill="currentColor" />
    <path d="M6 16L1 11H11L6 16Z" fill="currentColor" />
  </svg>
);

const PrevIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const NextIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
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

const Team = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(TEAM_MEMBERS.length / TEAM_MEMBERS_PER_PAGE);
  const ctaSectionRef = useRef(null);
  const marqueeTrackRef = useRef(null);
  const marqueeTweenRef = useRef(null);

  const visibleMembers = TEAM_MEMBERS.slice(
    (currentPage - 1) * TEAM_MEMBERS_PER_PAGE,
    currentPage * TEAM_MEMBERS_PER_PAGE
  );

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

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
    <>
      <section className="team-hero">
        <div className="team-hero__grid">
          <p className="team-hero__description">
            Our team of over 60 professionals has extensive experience in
            private equity and investment in SMEs.
          </p>

          <div className="team-hero__heading-block">
            <h1 className="team-hero__heading">
              Behind
              <br />
              Tresmares
            </h1>
          </div>
        </div>

        <div className="team-hero__filters">
          <span className="team-hero__filters-label">Filter by</span>
          <div className="team-hero__filters-row">
            {FILTERS.map((filter) => (
              <button type="button" className="team-hero__filter-item" key={filter}>
                <span>{filter}</span>
                <SortIcon />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="team-grid">
        {visibleMembers.map((member) => (
          <div className="team-grid__member" key={member.name}>
            <div className="team-grid__photo-wrap">
              <img
                className="team-grid__photo"
                src={member.photo}
                alt={member.name}
              />
            </div>
            <h3 className="team-grid__name">{member.name}</h3>
            <p className="team-grid__role">{member.role}</p>
          </div>
        ))}
      </section>

      <div className="team-pagination">
        <button
          type="button"
          className="team-pagination__arrow"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          <PrevIcon />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            type="button"
            key={page}
            className={`team-pagination__page${
              page === currentPage ? " team-pagination__page--active" : ""
            }`}
            onClick={() => goToPage(page)}
            aria-current={page === currentPage ? "page" : undefined}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          className="team-pagination__arrow"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          <NextIcon />
        </button>
      </div>

      <section className="team-cta" ref={ctaSectionRef}>
        <h2 className="team-cta__heading">
          {CTA_HEADING_LINES.map((line, lineIndex) => (
            <div key={lineIndex}>
              {line.split("").map((char, charIndex) => (
                <span key={charIndex}>{char === " " ? "\u00A0" : char}</span>
              ))}
            </div>
          ))}
        </h2>
        <a href="#contact" className="team-cta__contact-link">
          Contact us
        </a>

        <div className="team-cta__track-wrapper">
          <div className="team-cta__track" ref={marqueeTrackRef}>
            {[...CTA_IMAGES, ...CTA_IMAGES].map((image, index) => (
              <div className="team-cta__item" key={`${image.id}-${index}`}>
                <img src={image.src} alt={image.alt} />
              </div>
            ))}
          </div>
        </div>

        <div className="team-cta__socials">
          <a
            href="https://linkedin.com"
            className="team-cta__social"
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <LinkedInIcon />
          </a>
          <a
            href="mailto:hello@tresmares.com"
            className="team-cta__social"
            aria-label="Email"
          >
            <MailIcon />
          </a>
        </div>
      </section>
    </>
  );
};

export default Team;