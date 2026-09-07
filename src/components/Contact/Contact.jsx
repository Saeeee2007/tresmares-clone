import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contactImages } from "./ContactData";
import "./Contact.scss";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    if (window.innerWidth <= 700) return undefined;
    const context = gsap.context(() => {
      gsap.to(trackRef.current, { xPercent: -12, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom bottom", scrub: .7, pin: stickyRef.current, anticipatePin: 1, invalidateOnRefresh: true } });
    }, sectionRef);
    return () => context.revert();
  }, []);

  return <><section className="contact" id="contact" ref={sectionRef} aria-label="Contact us"><div className="contact__sticky" ref={stickyRef}><a className="contact__link" href="mailto:info@tresmarescapital.com">Contact us</a><div className="contact__viewport"><div className="contact__track" ref={trackRef}>{contactImages.map((image) => <figure className="contact__image" key={image}><img src={image} alt="" /></figure>)}</div></div><div className="contact__social"><a href="https://www.linkedin.com/company/tresmares-capital/" target="_blank" rel="noreferrer">in</a><a href="mailto:info@tresmarescapital.com" aria-label="Email Tresmares">✉</a></div></div></section><footer className="contact__footer"><nav><a href="#legal">Legal Notice</a><a href="#privacy">Privacy Policy</a><a href="#cookies">Cookies Policy</a><a href="#whistleblowing">Whistleblowing channel</a><a href="#internal">Internal channel policy</a></nav><span>© 2025 Tresmares Capital is registered with the CNMV.</span></footer></>;
};

export default Contact;
