import { useCallback, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import europeMap from "./europe-map.svg";
import { expansionPlaces, expansionCopy, expansionOffices } from "./ExpansionData";
import "./OurExpansion.scss";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const rotations = [-28, -16, -7, 0, 8, 17, 28];

const OurExpansion = () => {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const cursorRef = useRef(null);
  const cardRefs = useRef([]);
  const triggerRef = useRef(null);
  const progressRef = useRef(0);
  const carouselOffsetRef = useRef(0);
  const carouselMotionRef = useRef(false);
  const activeOfficeRef = useRef(-1);
  const dragRef = useRef({ active: false, startX: 0, startProgress: 0 });

  const setOffice = useCallback((index) => {
    if (activeOfficeRef.current === index) return;
    activeOfficeRef.current = index;
    const root = sectionRef.current;
    const office = expansionOffices[index];
    if (!root || !office) return;
    const city = root.querySelector(".our-expansion__office-city");
    const address = root.querySelector(".our-expansion__office-address");
    gsap.to([city, address], { opacity: 0, y: -7, duration: .16, overwrite: true, onComplete: () => {
      city.textContent = office.city;
      address.textContent = office.address;
      gsap.to([city, address], { opacity: 1, y: 0, duration: .3, stagger: .04, overwrite: true });
    }});
    root.querySelectorAll(".our-expansion__office-pin").forEach((pin, pinIndex) => pin.classList.toggle("is-active", pinIndex === index));
  }, []);

  const render = useCallback((progress) => {
    const root = sectionRef.current;
    const sticky = stickyRef.current;
    if (!root || !sticky) return;
    const { width, height } = sticky.getBoundingClientRect();
    const mobile = width < 700;
    const orbitPhase = clamp(progress / .73);
    const centreX = width / 2;
    const centreY = height * (.98 - clamp(progress / .52) * .25);
    const radiusX = width * (mobile ? .58 : .56);
    const radiusY = height * (mobile ? .2 : .32);

    const animateCards = carouselMotionRef.current;
    carouselMotionRef.current = false;
    let centreCardIndex = 0;
    let deepestCard = -Infinity;
    cardRefs.current.forEach((element, index) => {
      if (!element) return;
      const angle = Math.PI - (index / (expansionPlaces.length - 1)) * Math.PI - orbitPhase * .32 - carouselOffsetRef.current;
      const depth = Math.sin(angle);
      if (depth > deepestCard) { deepestCard = depth; centreCardIndex = index; }
      const animation = { xPercent: -50, yPercent: -50, x: centreX + Math.cos(angle) * radiusX, y: centreY - depth * radiusY, rotation: rotations[index], scale: .82 + depth * .18, opacity: .55 + depth * .45, zIndex: Math.round(10 + depth * 100), force3D: true };
      if (animateCards) gsap.to(element, { ...animation, duration: .62, ease: "power3.inOut", overwrite: true }); else gsap.set(element, animation);
    });
    cardRefs.current.forEach((element, index) => element?.classList.toggle("is-centre", index === centreCardIndex));

    const introOpacity = clamp((.22 - progress) / .1);
    const copyOpacity = clamp((progress - .22) / .12) * clamp((.74 - progress) / .12);
    const mapStage = clamp((progress - .72) / .12);
    gsap.set(root.querySelector(".our-expansion__intro"), { opacity: introOpacity, y: (1 - introOpacity) * -20 });
    gsap.set(root.querySelector(".our-expansion__orbit"), { opacity: 1 - mapStage });
    gsap.set(root.querySelector(".our-expansion__support-copy"), { opacity: copyOpacity, y: (1 - copyOpacity) * 16 });
    gsap.set(root.querySelector(".our-expansion__map-stage"), { opacity: mapStage, scale: .985 + mapStage * .015, pointerEvents: mapStage > .9 ? "auto" : "none" });
    gsap.set(root.querySelector(".our-expansion__map-art"), { x: 0, y: 0, scale: 1, transformOrigin: "50% 50%" });
    if (mapStage > .1 && activeOfficeRef.current < 0) setOffice(0);
  }, [setOffice]);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { render(.84); return undefined; }
    const trigger = ScrollTrigger.create({ trigger: sectionRef.current, start: "top top", end: "+=5000", pin: true, scrub: .45, anticipatePin: 1, invalidateOnRefresh: true, onUpdate: (self) => { progressRef.current = self.progress; render(self.progress); }, onRefresh: (self) => render(self.progress) });
    triggerRef.current = trigger;
    render(0);
    return () => trigger.kill();
  }, { scope: sectionRef, dependencies: [render] });

  const startDrag = (event) => {
    if (event.pointerType === "touch") return;
    dragRef.current = { active: true, startX: event.clientX, startProgress: progressRef.current };
    stickyRef.current?.setPointerCapture?.(event.pointerId);
  };
  const drag = (event) => {
    if (!dragRef.current.active || !triggerRef.current) return;
    const distance = event.clientX - dragRef.current.startX;
    const progress = clamp(dragRef.current.startProgress - (distance / window.innerWidth) * .58);
    triggerRef.current.scroll(triggerRef.current.start + progress * (triggerRef.current.end - triggerRef.current.start));
  };
  const advanceCarousel = () => {
    carouselOffsetRef.current += Math.PI / (expansionPlaces.length - 1);
    carouselMotionRef.current = true;
    render(progressRef.current);
  };

  return <section ref={sectionRef} className="our-expansion" aria-labelledby="expansion-heading"><div ref={stickyRef} className="our-expansion__sticky"><div className="our-expansion__waves" aria-hidden="true" /><header className="our-expansion__intro"><p>{expansionCopy.eyebrow}</p><h2 id="expansion-heading">{expansionCopy.headline.map((line, index) => <span className={index === 1 ? "is-highlight" : ""} key={line}>{line}</span>)}</h2></header><button className="our-expansion__next" type="button" onClick={advanceCarousel} aria-label="Show next country">↓</button><div className="our-expansion__orbit" aria-label="Tresmares Capital locations" onPointerMove={drag} onPointerDown={startDrag} onPointerUp={() => { dragRef.current.active = false; }} onPointerLeave={() => { dragRef.current.active = false; }}>{expansionPlaces.map((place, index) => <figure className="our-expansion__card" ref={(node) => { cardRefs.current[index] = node; }} key={place.id}><img src={place.image} alt={place.name} /><figcaption><span>{place.role}</span>{place.name}</figcaption></figure>)}</div><p className="our-expansion__support-copy">{expansionCopy.international}</p><div className="our-expansion__map-stage" aria-label="Tresmares office locations"><div className="our-expansion__map-art"><img src={europeMap} alt="Map of Europe showing Tresmares office locations" />{expansionOffices.map((office, index) => <button className="our-expansion__office-pin" type="button" key={office.id} style={{ top: office.top, left: office.left }} onPointerEnter={() => setOffice(index)} onFocus={() => setOffice(index)} onClick={() => setOffice(index)} aria-label={`Show ${office.city} office details`}><i /><b /></button>)}</div><article className="our-expansion__office-card" aria-live="polite"><h3 className="our-expansion__office-city">Londres</h3><p className="our-expansion__office-address">11 Albemarle – 2nd floor, W1S 4HH, London.</p></article></div><div ref={cursorRef} className="our-expansion__cursor" aria-hidden="true">DRAG</div></div></section>;
};

export default OurExpansion;
