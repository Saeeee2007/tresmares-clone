// src/components/OurExpansion/OurExpansion.jsx

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  expansionImages,
  expansionMarkers,
  expansionCopy,
} from "./expansionData";
import "./OurExpansion.scss";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const OurExpansion = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const photoRefs = useRef([]);
  photoRefs.current = [];

  const addPhotoRef = (el) => {
    if (el && !photoRefs.current.includes(el)) {
      photoRefs.current.push(el);
    }
  };

  const handleImgError = (e) => {
    e.target.onerror = null;
    e.target.style.display = "none";
    e.target.parentElement.classList.add("expansion__photo-frame--empty");
  };

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const eyebrow = section.querySelector(".expansion__eyebrow");
      const headlineLines = gsap.utils.toArray(
        ".expansion__headline-line",
        section
      );
      const photoViewport = section.querySelector(
        ".expansion__photo-viewport"
      );
      const internationalText = section.querySelector(
        ".expansion__international"
      );
      const mapImg = section.querySelector(".expansion__map-img");
      const markerEls = gsap.utils.toArray(".expansion__marker", section);
      const teamText = section.querySelector(".expansion__team");

      // ---- initial state ----
      gsap.set(eyebrow, { opacity: 0, y: 16 });
      gsap.set(headlineLines, { opacity: 0, y: 32 });
      gsap.set(photoViewport, { opacity: 0, y: 60 });
      gsap.set(internationalText, { opacity: 0, y: 20 });
      gsap.set(mapImg, { opacity: 0, scale: 0.92 }); // NEVER visible until its own stage
      gsap.set(markerEls, { opacity: 0, scale: 0.5 });
      gsap.set(teamText, { opacity: 0, y: 20 });

      // how far the track needs to travel so its last photo clears the viewport
      const trackDistance = () =>
        Math.max(track.scrollWidth - photoViewport.clientWidth, 0);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=800%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
        defaults: { ease: "power2.out" },
      });

      // STAGE 1 — intro headline
      tl.addLabel("intro")
        .to(eyebrow, { opacity: 1, y: 0, duration: 0.6 }, "intro")
        .to(
          headlineLines,
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.15 },
          "intro+=0.1"
        );

      // STAGE 2 — photo track rises into view BELOW the headline
      tl.addLabel("galleryEnter").to(
        photoViewport,
        { opacity: 1, y: 0, duration: 0.8 },
        "galleryEnter+=0.1"
      );

      // STAGE 3 — the track itself scrolls horizontally; text stays put
      tl.addLabel("galleryMove").to(
        track,
        {
          x: () => -trackDistance(),
          ease: "none",
          duration: 3,
        },
        "galleryMove"
      );

      // subtle independent vertical drift per photo, same scroll range
      photoRefs.current.forEach((photo, i) => {
        const amp = (expansionImages[i]?.parallax ?? 1) * 14 - 12;
        tl.to(
          photo,
          { y: amp, ease: "none", duration: 3 },
          "galleryMove"
        );
      });

      // STAGE 4 — headline fades out, international paragraph fades in
      // (photographs remain visible during this transition)
      tl.addLabel("international")
        .to(headlineLines, { opacity: 0, y: -30, duration: 0.6 }, "international")
        .to(eyebrow, { opacity: 0, duration: 0.4 }, "international")
        .to(
          internationalText,
          { opacity: 1, y: 0, duration: 0.8 },
          "international+=0.15"
        );

      // STAGE 5 — clear the whole composition, prep for the map
      tl.addLabel("mapTransition")
        .to(photoViewport, { opacity: 0, y: -30, duration: 0.7 }, "mapTransition")
        .to(
          internationalText,
          { opacity: 0, y: -20, duration: 0.6 },
          "mapTransition"
        );

      // STAGE 6 — Europe map reveal (first time it becomes visible at all)
      tl.addLabel("map").to(
        mapImg,
        { opacity: 1, scale: 1, duration: 1 },
        "map+=0.1"
      );

      // STAGE 7 — location markers
      tl.addLabel("locations").to(
        markerEls,
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.25,
          ease: "back.out(1.7)",
        },
        "locations+=0.1"
      );

      // STAGE 8 — final team statement
      tl.addLabel("team")
        .to(mapImg, { opacity: 0.25, scale: 1.05, duration: 0.8 }, "team")
        .to(markerEls, { opacity: 0.4, duration: 0.6 }, "team")
        .to(teamText, { opacity: 1, y: 0, duration: 0.8 }, "team+=0.15");

      // continuous, non-scrubbed pulse on markers (independent of scrub)
      markerEls.forEach((marker, i) => {
        gsap.to(marker.querySelector(".expansion__marker-pulse"), {
          scale: 1.8,
          opacity: 0,
          duration: 1.8,
          repeat: -1,
          ease: "power1.out",
          delay: i * 0.4,
        });
      });

      ScrollTrigger.refresh();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="expansion">
      <div className="expansion__viewport">
        <div className="expansion__intro">
          <span className="expansion__eyebrow">{expansionCopy.eyebrow}</span>
          <h2 className="expansion__headline">
            {expansionCopy.headline.map((part, i) =>
              typeof part === "string" ? (
                <span className="expansion__headline-line" key={i}>
                  {part}
                </span>
              ) : (
                <span
                  className="expansion__headline-line expansion__highlight"
                  key={i}
                >
                  {part.text}
                </span>
              )
            )}
          </h2>
        </div>

        <div className="expansion__photo-viewport">
          <div className="expansion__photo-track" ref={trackRef}>
            {expansionImages.map((image) => (
              <figure
                className="expansion__photo"
                key={image.id}
                style={{ "--rotate": `${image.rotate}deg` }}
                ref={addPhotoRef}
              >
                <div className="expansion__photo-frame">
                  <img
                    src={image.src}
                    alt={image.country}
                    onError={handleImgError}
                  />
                </div>
                <figcaption className="expansion__photo-caption">
                  {image.country}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <p className="expansion__international">
          {expansionCopy.international}
        </p>

        <div className="expansion__map">
          <img
            className="expansion__map-img"
            src="/Images/expansion/europe-map.svg"
            alt="Map of Europe"
          />
          {expansionMarkers.map((marker) => (
            <div
              className="expansion__marker"
              key={marker.id}
              style={{ top: marker.top, left: marker.left }}
            >
              <span className="expansion__marker-pulse" />
              <span className="expansion__marker-dot" />
              <span className="expansion__marker-label">{marker.label}</span>
            </div>
          ))}
        </div>

        <p className="expansion__team">{expansionCopy.team}</p>
      </div>
    </section>
  );
};

export default OurExpansion;