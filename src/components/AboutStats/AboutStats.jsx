import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./AboutStats.scss";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: "Foundation year", value: "2014" },
  { label: "Millions of € invested per company", value: "4 - 75" },
  { label: "Millions of € committed", value: "+3.500" },
  { label: "Companies in 5 countries", value: "+100" },
  { label: "Employees", value: "+60" },
  { label: "Millions of € invested", value: "+2.000" },
];

const AboutStats = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const cards = gsap.utils.toArray(".about-stats__card", sectionRef.current);

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 0.78}`,
          scrub: 0.65,
          pin: stageRef.current,
          pinSpacing: false,
          invalidateOnRefresh: true,
        },
      })
        .to(trackRef.current, { y: () => -window.innerHeight * 0.9, ease: "none", duration: 1 }, 0)
        .to(cards, { y: (index) => [-82, -30, -56, -92, -38, -68][index], ease: "none", duration: 1 }, 0);
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section className="about-stats" id="about-stats" ref={sectionRef}>
      <div className="about-stats__intro">
        <div className="about-stats__intro-inner">
          <p>Founded in 2014, it currently has a team of over 60 professionals across its three offices in Madrid, London, and Frankfurt, from where it can execute transactions across Europe.</p>
          <a href="#financial-solutions">Discover our history <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="about-stats__stage" id="investors" ref={stageRef} aria-label="Tresmares Capital statistics">
        <div className="about-stats__track" ref={trackRef}>
          {stats.map((stat) => <article className="about-stats__card" key={stat.label}><p>{stat.label}</p><strong>{stat.value}</strong></article>)}
        </div>
      </div>
    </section>
  );
};

export default AboutStats;
