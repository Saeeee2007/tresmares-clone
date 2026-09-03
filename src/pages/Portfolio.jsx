import React, { useState, useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Portfolio.scss";

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ["Strategy", "State", "Geography", "Industry"];

// Swap `logo` and `hoverImage` with your actual file paths
// (e.g. imported from /assets/logos/* and /assets/logos/hover/*)
const COMPANIES = [
  { name: "Green Keeper", logo: "/assets/logos/green-keeper.svg", hoverImage: "/assets/logos/hover/green-keeper.jpg" },
  { name: "Salupro", logo: "/assets/logos/salupro.svg", hoverImage: "/assets/logos/hover/salupro.jpg" },
  { name: "BDF Ingredients", logo: "/assets/logos/bdf.svg", hoverImage: "/assets/logos/hover/bdf.jpg" },
  { name: "Nclave", logo: "/assets/logos/nclave.svg", hoverImage: "/assets/logos/hover/nclave.jpg" },
  { name: "Vintae", logo: "/assets/logos/vintae.svg", hoverImage: "/assets/logos/hover/vintae.jpg" },
  { name: "Conney", logo: "/assets/logos/conney.svg", hoverImage: "/assets/logos/hover/conney.jpg" },
  { name: "Factum", logo: "/assets/logos/factum.svg", hoverImage: "/assets/logos/hover/factum.jpg" },
  { name: "Cicrosa Hidraulica", logo: "/assets/logos/cicrosa.svg", hoverImage: "/assets/logos/hover/cicrosa.jpg" },
  { name: "Proteos", logo: "/assets/logos/cicrosa.svg", hoverImage: "/assets/logos/hover/proteos.jpg" },
  { name: "Royal Protein", logo: "/assets/logos/cicrosa.svg", hoverImage: "/assets/logos/hover/royal-protein.jpg" },
  { name: "NR", logo: "/assets/logos/cicrosa.svg", hoverImage: "/assets/logos/hover/nr.jpg" },
  { name: "Plymag", logo: "/assets/logos/cicrosa.svg", hoverImage: "/assets/logos/hover/plymag.jpg" },
  { name: "Kids Planet", logo: "/assets/logos/cicrosa.svg", hoverImage: "/assets/logos/hover/kids-planet.jpg" },
  { name: "Simy", logo: "/assets/logos/cicrosa.svg", hoverImage: "/assets/logos/hover/simy.jpg" },
  { name: "Aig", logo: "/assets/logos/cicrosa.svg", hoverImage: "/assets/logos/hover/aig.jpg" },
  { name: "Formaspack", logo: "/assets/logos/cicrosa.svg", hoverImage: "/assets/logos/hover/formaspack.jpg" },
];

const COMPANIES_PER_PAGE = 8;

const HEADING_LINES = [
  "The opportunity to create, grow",
  "and look ahead",
];

// Swap these for your real office/contact photography
const CONTACT_IMAGES = [
  { id: 1, src: "/assets/contact/office-1.jpg", alt: "Meeting room" },
  { id: 2, src: "/assets/contact/office-2.jpg", alt: "Reception area" },
  { id: 3, src: "/assets/contact/office-3.jpg", alt: "Lounge seating" },
  { id: 4, src: "/assets/contact/office-4.jpg", alt: "Office window" },
  { id: 5, src: "/assets/contact/office-5.jpg", alt: "Workspace" },
];

const SortIcon = () => (
  <svg
    className="portfolio-hero__sort-icon"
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

const Portfolio = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(COMPANIES.length / COMPANIES_PER_PAGE);
  const carouselSectionRef = useRef(null);
  const marqueeTrackRef = useRef(null);
  const marqueeTweenRef = useRef(null);

  const visibleCompanies = COMPANIES.slice(
    (currentPage - 1) * COMPANIES_PER_PAGE,
    currentPage * COMPANIES_PER_PAGE
  );

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  useGSAP(
    () => {
      const letters = carouselSectionRef.current.querySelectorAll("h2 span");
      gsap.to(letters, {
        opacity: 1,
        stagger: 0.05,
        scrollTrigger: {
          trigger: carouselSectionRef.current,
          start: "top 40%",
          end: "top 10%",
          scrub: true,
        },
      });
    },
    { scope: carouselSectionRef }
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
      <section className="portfolio-hero">
        <div className="portfolio-hero__grid">
          <p className="portfolio-hero__description">
            We deliver bespoke financial strategies designed to meet evolving
            market demands.
          </p>

          <div className="portfolio-hero__heading-block">
            <span className="portfolio-hero__dot" aria-hidden="true" />
            <h1 className="portfolio-hero__heading">
              Tresmares
              <br />
              Portfolio
            </h1>
          </div>
        </div>

        <div className="portfolio-hero__filters">
          <span className="portfolio-hero__filters-label">Filter by</span>
          <div className="portfolio-hero__filters-row">
            {FILTERS.map((filter) => (
              <button
                type="button"
                className="portfolio-hero__filter-item"
                key={filter}
              >
                <span>{filter}</span>
                <SortIcon />
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-logo-grid">
          {visibleCompanies.map((company) => (
            <div className="portfolio-logo-grid__cell" key={company.name}>
              <img
                className="portfolio-logo-grid__logo"
                src={company.logo}
                alt={company.name}
              />
              <img
                className="portfolio-logo-grid__hover-image"
                src={company.hoverImage}
                alt=""
                aria-hidden="true"
              />
            </div>
          ))}
        </div>

        <div className="portfolio-pagination">
          <div className="portfolio-pagination__controls">
            <button
              type="button"
              className="portfolio-pagination__arrow"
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
                className={`portfolio-pagination__page${
                  page === currentPage ? " portfolio-pagination__page--active" : ""
                }`}
                onClick={() => goToPage(page)}
                aria-current={page === currentPage ? "page" : undefined}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              className="portfolio-pagination__arrow"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              <NextIcon />
            </button>
          </div>

          <span className="portfolio-pagination__dot" aria-hidden="true" />
        </div>
      </section>


      <section className="contact-marquee">
        <span className="contact-marquee__dot" aria-hidden="true" />
        <section ref={carouselSectionRef} className="carousel-section">
        <h2>
          {HEADING_LINES.map((line, lineIndex) => (
            <div key={lineIndex}>
              {line.split("").map((char, charIndex) => (
                <span key={charIndex}>{char === " " ? "\u00A0" : char}</span>
              ))}
            </div>
          ))}
        </h2>
        <p>Contact Us</p>
      </section>

        <div className="contact-marquee__track-wrapper">
          <div className="contact-marquee__track" ref={marqueeTrackRef}>
            {[...CONTACT_IMAGES, ...CONTACT_IMAGES].map((image, index) => (
              <div className="contact-marquee__item" key={`${image.id}-${index}`}>
                <img src={image.src} alt={image.alt} />
              </div>
            ))}
          </div>
        </div>

        <div className="contact-marquee__socials">
          <a
            href="https://linkedin.com"
            className="contact-marquee__social"
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <LinkedInIcon />
          </a>
          <a
            href="mailto:hello@tresmares.com"
            className="contact-marquee__social"
            aria-label="Email"
          >
            <MailIcon />
          </a>
        </div>
      </section>
    </>
  );
};

export default Portfolio;