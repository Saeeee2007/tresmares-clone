import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import strategyData from "./strategyData";
import "./StrategySection.scss";

gsap.registerPlugin(ScrollTrigger);

// Safe component to prevent join() crashes on missing/undefined title arrays
const StrategyTitle = ({ lines }) => {
  if (!lines) return null;
  const titleText = Array.isArray(lines) ? lines.join(" ") : lines;
  return <h2 className="strategy-title">{titleText}</h2>;
};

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
    {Array.from({ length: 5 }, (_, index) => (
      <span className="strategy-red-block" key={index}>
        <i className="strategy-red-block-motion" />
      </span>
    ))}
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
      cta: panel.querySelector(".strategy-cta"),
    }));

    const redBlockSets = panels.map((panel) =>
      gsap.utils.toArray(".strategy-red-block", panel)
    );

    const expandedBlocks = [
      { x: 86, y: -48, scaleX: 5.1, scaleY: 1.45, rotation: -7 },
      { x: -112, y: 86, scaleX: 5.3, scaleY: 1.5, rotation: 7 },
      { scaleX: 0.01, scaleY: 0.01 },
      { scaleX: 0.01, scaleY: 0.01 },
      { scaleX: 0.01, scaleY: 0.01 },
    ];

    const fourBlockFormation = [
      { x: -18, y: 12, scaleX: 1.18, scaleY: 0.82, rotation: -8 },
      { x: 28, y: -12, scaleX: 1.12, scaleY: 1.06, rotation: 8 },
      { x: -18, y: -28, scaleX: 0.94, scaleY: 0.94, rotation: -6 },
      { x: 26, y: 22, scaleX: 1.04, scaleY: 0.9, rotation: 6 },
      { x: 0, y: 0, scaleX: 0.01, scaleY: 0.01, rotation: 0 },
    ];

    redBlockSets.forEach((blocks) => {
      blocks.forEach((block, index) => {
        gsap.set(block, { ...expandedBlocks[index], transformOrigin: "50% 50%" });
      });
    });

    parts.forEach((part, index) => {
      gsap.set(part.panel, { autoAlpha: 1, clipPath: index === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" });
      gsap.set(part.image, { yPercent: index === 0 ? 0 : 20 });
      gsap.set(part.title, { autoAlpha: index === 0 ? 1 : 0 });
      gsap.set([part.description, part.metrics, part.cta], { autoAlpha: index === 0 ? 1 : 0, yPercent: index === 0 ? 0 : 30 });
    });

   const redMotion = [
      ...gsap.utils.toArray(".strategy-red-orbit--outer", section).map((target) => gsap.to(target, { rotation: 360, duration: 14, repeat: -1, ease: "none", transformOrigin: "50% 50%" })),
      ...gsap.utils.toArray(".strategy-red-orbit--inner", section).map((target) => gsap.to(target, { rotation: -360, duration: 10, repeat: -1, ease: "none", transformOrigin: "50% 50%" })),
      ...gsap.utils.toArray(".strategy-red-dot", section).map((target) => gsap.to(target, { scale: 1.45, opacity: 0.4, duration: 1.55, repeat: -1, yoyo: true, ease: "sine.inOut", transformOrigin: "50% 50%" }))
    ];

    const timeline = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      scrollTrigger: {
        trigger: section, start: "top top", end: "bottom bottom", scrub: 1.6, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => setActiveIndex((current) => {
          const next = Math.min(strategyData.length - 1, Math.round(self.progress * (strategyData.length - 1)));
          return current === next ? current : next;
        }),
      },
    });

    timeline
      .fromTo(parts[0].image, { yPercent: -10 }, { yPercent: 0, duration: 0.18 }, 0)
      .fromTo([parts[0].description, parts[0].metrics, parts[0].cta], { yPercent: 15, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.18 }, 0);

    redBlockSets[0].forEach((block, index) => {
      timeline.to(block, { ...fourBlockFormation[index], ease: "power3.out", duration: 0.18 }, 0);
    });

    parts.slice(1).forEach((next, index) => {
      const previous = parts[index];
      const at = 0.18 + (index * 0.27);
      timeline
        .to(previous.image, { yPercent: -16, duration: 0.26 }, at)
        .to(previous.title, { autoAlpha: 0, yPercent: -8, duration: 0.2 }, at)
        .to([previous.description, previous.metrics, previous.cta], { yPercent: -20, autoAlpha: 0, duration: 0.2 }, at)
        .to(next.panel, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.26 }, at)
        .to(next.image, { yPercent: 0, duration: 0.26 }, at)
        .to(next.title, { autoAlpha: 1, yPercent: 0, duration: 0.24 }, at + 0.04)
        .to([next.description, next.metrics, next.cta], { yPercent: 0, autoAlpha: 1, duration: 0.22 }, at + 0.05);

      redBlockSets[index + 1].forEach((block, blockIndex) => {
        timeline.to(block, { ...fourBlockFormation[blockIndex], ease: "power3.out", duration: 0.22 }, at + 0.03);
      });
    });

    return () => { redMotion.forEach((tween) => tween.kill()); timeline.kill(); };
  }, { scope: sectionRef });

  return (
    <section className="strategy-section" id="portfolio" ref={sectionRef} aria-label="Investment strategies">
      <div className="strategy-stage">
        <nav className="strategy-navigation" aria-label="Choose a strategy">
          {strategyData.map((strategy, index) => (
            <button
              className={`strategy-nav-item ${activeIndex === index ? "is-active" : ""}`}
              type="button"
              key={strategy.id}
              onClick={() => selectStrategy(index)}
              aria-current={activeIndex === index ? "true" : undefined}
            >
              <span className="strategy-nav-text">{strategy.nav ?? strategy.navText}</span>
            </button>
          ))}
        </nav>
        <div className="strategy-panels">
          {strategyData.map((strategy, index) => (
            <article className="strategy-panel" key={strategy.id} aria-hidden={activeIndex !== index}>
              <div className="strategy-visual">
                <img className="strategy-image" src={strategy.image} alt="" draggable="false" />
              </div>
              <RedOrnament variant={strategy.ornament} />
              <RedBlocks variant={strategy.ornament} />
              <StrategyTitle lines={strategy.title ?? [strategy.titleLine1, strategy.titleLine2]} />
              <div className="strategy-information">
                <p className="strategy-description">{strategy.description}</p>
                <Link className="strategy-cta" to={`/financial-solutions/${strategy.id}`}>Know more <span aria-hidden="true">↗</span></Link>
                <dl className="strategy-metrics">
                  {strategy.metrics.map((metric) => (
                    <div className="strategy-metric" key={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StrategySection;
