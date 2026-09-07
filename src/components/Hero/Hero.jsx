import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../Navbar/Navbar";
import "./Hero.scss";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { trigger: heroRef.current, start: "top top", end: "+=240%", scrub: 0.8, pin: true, anticipatePin: 1, invalidateOnRefresh: true } })
        .to(".hero-primary", { autoAlpha: 0, xPercent: -8, yPercent: 12, ease: "none", duration: 0.82 }, 0)
        .to(".hero-scroll", { autoAlpha: 0, x: 18, ease: "none", duration: 0.45 }, 0.05)
        .to(".hero-mountain", { scale: 1.1, xPercent: -3, yPercent: -4, opacity: 0.6, ease: "none", duration: 1.35 }, 0)
        .fromTo(".hero-statement", { autoAlpha: 0, y: 46 }, { autoAlpha: 1, y: 0, ease: "none", duration: 0.72 }, 0.52);
    }, heroRef);
    return () => context.revert();
  }, []);

  return <section className="hero" ref={heroRef}><Navbar /><div className="hero-mountain-wrap" aria-hidden="true"><img src="/Images/Hero.png" alt="" className="hero-mountain" /></div><span className="hero-accent" aria-hidden="true" /><div className="hero-primary"><h1 className="hero-title"><span>Drive</span><span>to</span><span>grow</span></h1><div className="hero-copy"><p>Tailored financing<br />for high-growth SMEs<br />and private equity<br />managers.</p><Link to="/financial-solutions">Financial Solutions</Link></div></div><div className="hero-statement" aria-label="A pan-European alternative investment firm focused on driving SME growth"><span>A pan-European alternative</span><span>investment firm focused on driving</span><span>SME growth</span></div><a className="hero-scroll" href="#about-stats" aria-label="Scroll to company statistics">Scroll</a></section>;
};

export default Hero;
