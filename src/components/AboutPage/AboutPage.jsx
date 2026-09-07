import { useCallback, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../Navbar/Navbar";
import { contactImages } from "../Contact/ContactData";
import { timelineItems, valuesData } from "./aboutData";
import "./AboutPage.scss";

gsap.registerPlugin(ScrollTrigger);

const AboutPage = () => {
  const pageRef = useRef(null);
  const valuesRef = useRef(null);
  const [activeYear, setActiveYear] = useState(0);
  const [activeValue, setActiveValue] = useState(0);
  const activateYear = useCallback((index) => setActiveYear((current) => current === index ? current : index), []);
  const activateValue = useCallback((index) => setActiveValue((current) => current === index ? current : index), []);
  const serviceText = "We operate with a service-oriented mindset, supported by a team guided by well-defined corporate values.";

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(pageRef);
      gsap.fromTo(q(".about-page__intro-line"), { yPercent: 115, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1, stagger: .13, ease: "power4.out" });
      const images = q(".about-values__image"); const words = q(".about-values__item"); const descriptions = q(".about-values__description-copy");
      gsap.set(images, { autoAlpha: 0, scale: 1.06 }); gsap.set(images[0], { autoAlpha: 1, scale: 1 }); gsap.set(words, { autoAlpha: .32, x: -12 }); gsap.set(words[0], { autoAlpha: 1, x: 0 }); gsap.set(descriptions, { autoAlpha: 0, y: 18 }); gsap.set(descriptions[0], { autoAlpha: 1, y: 0 });
      gsap.timeline({ scrollTrigger: { trigger: valuesRef.current, start: "top top", end: () => `+=${window.innerHeight * valuesData.length}`, pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true, onUpdate: ({ progress }) => setActiveValue(Math.min(valuesData.length - 1, Math.round(progress * (valuesData.length - 1)))) } }).to({}, { duration: valuesData.length - 1 });
      gsap.utils.toArray(q(".about-page__reveal-image")).forEach((image) => gsap.fromTo(image, { scale: image.closest(".about-partner__hero") ? 1.16 : 1.08, autoAlpha: .45 }, { scale: 1, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: image.parentElement, start: "top 88%", end: "top 35%", scrub: true } }));
      gsap.fromTo(q(".about-service__char"), { color: "#efefed", autoAlpha: .12 }, { color: "#252525", autoAlpha: 1, ease: "none", stagger: .025, scrollTrigger: { trigger: q(".about-service")[0], start: "top 84%", end: "top 38%", scrub: 1 } });
      gsap.utils.toArray(q(".about-cinematic")).forEach((section) => {
        const media = section.querySelector(".about-cinematic__media");
        const copy = section.querySelector(".about-cinematic__copy");
        gsap.fromTo(media, { scale: 1.1 }, { scale: 1, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "center center", scrub: true } });
        gsap.fromTo(copy, { autoAlpha: 0, y: 25 }, { autoAlpha: 1, y: 0, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 72%", end: "top 40%", scrub: true } });
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const content = gsap.utils.selector(pageRef)(".about-page__timeline-active");
      gsap.killTweensOf(content); gsap.fromTo(content, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .58, ease: "power3.out", overwrite: "auto" });
      gsap.to(".about-values__image", { autoAlpha: (i) => i === activeValue ? 1 : 0, scale: (i) => i === activeValue ? 1 : 1.05, duration: .75, ease: "power2.out", overwrite: "auto" });
      gsap.to(".about-values__item", { autoAlpha: (i) => i === activeValue ? 1 : .32, x: (i) => i === activeValue ? 0 : -12, duration: .4, overwrite: "auto" });
      gsap.to(".about-values__description-copy", { autoAlpha: (i) => i === activeValue ? 1 : 0, y: (i) => i === activeValue ? 0 : 18, duration: .4, overwrite: "auto" });
    }, pageRef);
    return () => ctx.revert();
  }, [activeYear, activeValue]);

  const event = timelineItems[activeYear];
  return <main className="about-page" ref={pageRef}>
    <div className="about-page__route-transition" aria-hidden="true" /><Navbar />
    <section className="about-page__intro"><p>01 — Our journey so far</p><h1><span><span className="about-page__intro-line">Our journey</span></span><span><span className="about-page__intro-line is-red">so far</span></span></h1></section>
    <section className="about-page__timeline"><p className="about-page__section-label">02 — History</p><div className="about-page__timeline-active" key={event.year}><p className="about-page__timeline-year-art" aria-hidden="true">{event.year}</p><div className="about-page__timeline-media"><img className="about-page__timeline-image" src={event.image} alt="" style={{ objectPosition: event.position }} /></div><div className="about-page__timeline-info"><h2>{event.title}</h2><p>{event.description}</p></div></div><nav className="about-page__timeline-years" aria-label="Timeline years">{timelineItems.map((item, index) => <button type="button" className={index === activeYear ? "is-active" : ""} key={item.year} onMouseEnter={() => activateYear(index)} onFocus={() => activateYear(index)} onClick={() => activateYear(index)}>{item.year}</button>)}</nav></section>
    <section className="about-values" ref={valuesRef}><div className="about-values__background">{valuesData.map((value) => <img className="about-values__image" key={value.id} src={value.image} alt="" />)}</div><div className="about-values__overlay" /><div className="about-values__content"><p className="about-values__label">03 — Our values</p><h2>Our values</h2><div className="about-values__list">{valuesData.map((value, index) => <button type="button" className="about-values__item" key={value.id} onMouseEnter={() => activateValue(index)} onFocus={() => activateValue(index)} onClick={() => activateValue(index)}><small>{String(index + 1).padStart(2, "0")}</small>{value.title}</button>)}</div><div className="about-values__description">{valuesData.map((value) => <p className="about-values__description-copy" key={value.id}>{value.description}</p>)}</div></div><p className="about-values__index">0{activeValue + 1} — 0{valuesData.length}</p></section>
    <section className="about-partner"><p className="about-page__section-label">04 — Your best partner</p><div className="about-partner__title"><h2>Your<br />best<br /><em>partner</em></h2><p>Tresmares seeks SMEs that are leaders in their markets and provides them with flexible financial solutions to support their growth.</p></div><figure className="about-partner__hero"><div><video className="about-page__reveal-image" src="/Images/about-partner-mountain.mp4" autoPlay muted loop playsInline aria-label="Mountain ridge" /></div></figure><div className="about-partner__detail"><figure><div><img className="about-page__reveal-image" src="/Images/about-partner-detail.jpg" alt="Dandelion" /></div></figure><p>At Tresmares, we view financing as a tool tailored to the needs of each SME or fund manager, with flexible terms specifically designed for every situation. That’s why we seek the best customized financing solutions for each client—to accelerate growth, improve operational efficiency, or optimize capital structure.</p><p>Our support goes beyond mere financing. We take a long-term view of our clients’ needs, objectives, and the trends in their sector, making us a stable and strategic partner.</p></div></section>
    <section className="about-service"><p className="about-service__eyebrow">Our commitment</p><h2 aria-label={serviceText}>{[...serviceText].map((character, index) => <i className="about-service__char" key={`${character}-${index}`}>{character}</i>)}</h2></section>
    <section className="about-cinematic about-cinematic--digital"><video className="about-cinematic__media" src="/Images/about-digital-native.mp4" autoPlay muted loop playsInline /><div className="about-cinematic__shade" /><h2 className="about-cinematic__copy">Tresmares is founded as a digital-native<br />merchant bank</h2></section>
    <section className="about-cinematic about-cinematic--ai"><video className="about-cinematic__media" src="/Images/about-ai.mp4" autoPlay muted loop playsInline /><div className="about-cinematic__shade" /><h2 className="about-cinematic__copy">We originate with artificial intelligence,<br />operate with automated processes, and<br />scale with data</h2></section>
    <section className="about-cinematic about-cinematic--business"><video className="about-cinematic__media" src="/Images/about-business-model.mp4" autoPlay muted loop playsInline /><div className="about-cinematic__shade" /><h2 className="about-cinematic__copy">Our business model blends private<br />equity tradition — relationships,<br />commitment, long-term vision — with<br />technology, enabling us to:</h2></section>
    <section className="about-footer" id="contact" aria-label="Contact us"><div className="about-footer__main"><i aria-hidden="true" /><a className="about-footer__contact" href="mailto:info@tresmarescapital.com">Contact us</a><div className="about-footer__images">{contactImages.map((image) => <figure key={image}><img src={image} alt="" loading="lazy" /></figure>)}</div><div className="about-footer__social"><a href="https://www.linkedin.com/company/tresmares-capital/" target="_blank" rel="noreferrer">in</a><a href="mailto:info@tresmarescapital.com" aria-label="Email Tresmares">✉</a></div></div><footer className="about-footer__legal"><nav><a href="#legal">Legal Notice</a><a href="#privacy">Privacy Policy</a><a href="#cookies">Cookies Policy</a><a href="#whistleblowing">Whistleblowing channel</a><a href="#internal">Internal channel policy</a></nav><span>© 2025 Tresmares Capital is registered with the CNMV.</span></footer></section>
  </main>;
};
export default AboutPage;
