import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import strategyData from "./strategyData";
import "./StrategySection.scss";

gsap.registerPlugin(ScrollTrigger);

const StrategyTitle = ({ lines }) => <h2 className="strategy-title">{lines.join(" ")}</h2>;

const RedOrnament = ({ variant }) => (
  <div className={`strategy-red-layer strategy-red-layer--${variant}`} aria-hidden="true">
    <svg viewBox="0 0 800 800">
      <ellipse className="strategy-red-orbit strategy-red-orbit--outer" cx="400" cy="400" rx="276" ry="310" />
      <ellipse className="strategy-red-orbit strategy-red-orbit--inner" cx="400" cy="400" rx="212" ry="264" />
      <path className="strategy-red-path" d="M180 495C240 210 490 120 620 290c102 132 4 321-166 362-178 42-353-29-274-157Z" />
      <circle className="strategy-red-dot" cx="618" cy="291" r="9" />
      <circle className="strategy-red-dot strategy-red-dot--small" cx="230" cy="371" r="5" />
    </svg>
  </div>
);

const RedBlocks = ({ variant }) => (
  <div className={`strategy-red-blocks strategy-red-blocks--${variant}`} aria-hidden="true">
    {Array.from({ length: 5 }, (_, index) => <span className="strategy-red-block" key={index}><i className="strategy-red-block-motion" /></span>)}
  </div>
);

const StrategySection = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const selectStrategy = (index) => {
    const section = sectionRef.current;
    if (!section) return;
    const travel = section.offsetHeight - window.innerHeight;
    const destination = window.scrollY + section.getBoundingClientRect().top + (travel * index) / (strategyData.length - 1);
    window.scrollTo({ top: destination, behavior: "smooth" });
  };

  useGSAP(() => {
    const section = sectionRef.current;
    const panels = gsap.utils.toArray(".strategy-panel", section);
    if (!section || !panels.length) return undefined;
    const parts = panels.map((panel) => ({
      panel,
      title: panel.querySelector(".strategy-title"),
      image: panel.querySelector(".strategy-image"),
      description: panel.querySelector(".strategy-description"),
      metrics: panel.querySelectorAll(".strategy-metric"),
    }));

    parts.forEach((part, index) => {
      gsap.set(part.panel, { autoAlpha: 1, clipPath: index === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" });
      gsap.set(part.image, { yPercent: index === 0 ? 0 : 20 });
      gsap.set(part.title, { autoAlpha: index === 0 ? 1 : 0 });
      gsap.set([part.description, part.metrics], { autoAlpha: index === 0 ? 1 : 0, yPercent: index === 0 ? 0 : 30 });
    });

    const redMotion = [
      ...gsap.utils.toArray(".strategy-red-orbit--outer", section).map((target) => gsap.to(target, { rotation: 360, duration: 14, repeat: -1, ease: "none", transformOrigin: "50% 50%" })),
      ...gsap.utils.toArray(".strategy-red-orbit--inner", section).map((target) => gsap.to(target, { rotation: -360, duration: 10, repeat: -1, ease: "none", transformOrigin: "50% 50%" })),
      ...gsap.utils.toArray(".strategy-red-dot", section).map((target) => gsap.to(target, { scale: 1.45, opacity: 0.4, duration: 1.55, repeat: -1, yoyo: true, ease: "sine.inOut", transformOrigin: "50% 50%" })),
      ...gsap.utils.toArray(".strategy-red-block-motion", section).map((target, index) => gsap.to(target, { x: index % 2 ? -12 : 12, y: index % 3 ? 16 : -16, rotation: index % 2 ? -7 : 7, scale: index === 2 ? 1.13 : 1.06, duration: 2.6 + index * 0.32, repeat: -1, yoyo: true, ease: "sine.inOut" })),
    ];

    const timeline = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      scrollTrigger: {
        trigger: section, start: "top top", end: "bottom bottom", scrub: 1.1, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => setActiveIndex((current) => {
          const next = Math.min(strategyData.length - 1, Math.round(self.progress * (strategyData.length - 1)));
          return current === next ? current : next;
        }),
      },
    });

    timeline
      .fromTo(parts[0].image, { yPercent: -10 }, { yPercent: 0, duration: 1 }, 0)
      .fromTo([parts[0].description, parts[0].metrics], { yPercent: 15, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1 }, 0);

    parts.slice(1).forEach((next, index) => {
      const previous = parts[index];
      const at = index + 1;
      timeline
        .to(previous.image, { yPercent: -20, duration: 1 }, at)
        .to(previous.title, { autoAlpha: 0, duration: 1 }, at)
        .to([previous.description, previous.metrics], { yPercent: -30, autoAlpha: 0, duration: 1 }, at)
        .to(next.panel, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, at)
        .to(next.image, { yPercent: 0, duration: 1 }, at)
        .to(next.title, { autoAlpha: 1, duration: 1 }, at)
        .to([next.description, next.metrics], { yPercent: 0, autoAlpha: 1, duration: 1 }, at);
    });

    return () => { redMotion.forEach((tween) => tween.kill()); timeline.kill(); };
  }, { scope: sectionRef });

  return <section className="strategy-section" ref={sectionRef} aria-label="Investment strategies">
    <div className="strategy-stage">
      <nav className="strategy-navigation" aria-label="Choose a strategy">
        {strategyData.map((strategy, index) => <button className={`strategy-nav-item ${activeIndex === index ? "is-active" : ""}`} type="button" key={strategy.id} onClick={() => selectStrategy(index)} aria-current={activeIndex === index ? "true" : undefined}><span className="strategy-nav-text">{strategy.nav}</span></button>)}
      </nav>
      <div className="strategy-panels">
        {strategyData.map((strategy, index) => <article className="strategy-panel" key={strategy.id} aria-hidden={activeIndex !== index}>
          <div className="strategy-visual"><img className="strategy-image" src={strategy.image} alt="" draggable="false" /></div>
          <RedOrnament variant={strategy.ornament} />
          <RedBlocks variant={strategy.ornament} />
          <StrategyTitle lines={strategy.title} />
          <div className="strategy-information"><p className="strategy-description">{strategy.description}</p><dl className="strategy-metrics">{strategy.metrics.map((metric) => <div className="strategy-metric" key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl></div>
        </article>)}
      </div>
    </div>
  </section>;
};

export default StrategySection;
