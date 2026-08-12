import { useRef } from "react";
import { useNavigate } from "react-router-dom";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import strategyData from "./strategyData";
import "./StrategySection.scss";

gsap.registerPlugin(ScrollTrigger);

const StrategySection = () => {
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      const panels = gsap.utils.toArray(
        ".strategy-panel"
      );

      const navItems = gsap.utils.toArray(
        ".strategy-nav-item"
      );

      if (!panels.length) return;

      /*
      =====================================================
      INITIAL STATE
      =====================================================
      */

      gsap.set(panels, {
        autoAlpha: 0,
      });

      gsap.set(panels[0], {
        autoAlpha: 1,
      });

      panels.forEach((panel, index) => {
        const image = panel.querySelector(
          ".strategy-image"
        );

        const title = panel.querySelector(
          ".strategy-title"
        );

        const description = panel.querySelector(
          ".strategy-description"
        );

        const metrics = panel.querySelectorAll(
          ".strategy-metric"
        );

        const redLayer = panel.querySelector(
          ".strategy-red-layer"
        );

        const redOrbit = panel.querySelector(
          ".strategy-red-orbit"
        );

        const redOrbitInner = panel.querySelector(
          ".strategy-red-orbit-inner"
        );

        const redDot = panel.querySelector(
          ".strategy-red-dot"
        );

        gsap.set(image, {
          scale: index === 0 ? 1 : 1.12,
          opacity: index === 0 ? 1 : 0,
        });

        gsap.set(title, {
          y: index === 0 ? 0 : 45,
          opacity: index === 0 ? 1 : 0,
        });

        gsap.set(description, {
          y: index === 0 ? 0 : 25,
          opacity: index === 0 ? 1 : 0,
        });

        gsap.set(metrics, {
          y: index === 0 ? 0 : 20,
          opacity: index === 0 ? 1 : 0,
        });

        gsap.set(redLayer, {
          opacity: index === 0 ? 1 : 0,
          scale: index === 0 ? 1 : 0.8,
        });

        /*
        Organic red animation
        */

        if (redOrbit) {
          gsap.set(redOrbit, {
            transformOrigin: "50% 50%",
          });
        }

        if (redOrbitInner) {
          gsap.set(redOrbitInner, {
            transformOrigin: "50% 50%",
          });
        }

        if (redDot) {
          gsap.set(redDot, {
            transformOrigin: "50% 50%",
          });
        }
      });

      /*
      =====================================================
      CONTINUOUS RED MOTION
      =====================================================
      */

      panels.forEach((panel) => {
        const orbit = panel.querySelector(
          ".strategy-red-orbit"
        );

        const innerOrbit = panel.querySelector(
          ".strategy-red-orbit-inner"
        );

        const dot = panel.querySelector(
          ".strategy-red-dot"
        );

        const smallDot = panel.querySelector(
          ".strategy-red-small-dot"
        );

        if (orbit) {
          gsap.to(orbit, {
            rotation: 360,
            duration: 18,
            repeat: -1,
            ease: "none",
          });
        }

        if (innerOrbit) {
          gsap.to(innerOrbit, {
            rotation: -360,
            duration: 13,
            repeat: -1,
            ease: "none",
          });
        }

        if (dot) {
          gsap.to(dot, {
            scale: 1.45,
            opacity: 0.45,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        if (smallDot) {
          gsap.to(smallDot, {
            scale: 0.55,
            opacity: 0.25,
            duration: 1.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      });

      /*
      =====================================================
      ACTIVE STATE
      =====================================================
      */

      const updateActiveState = (index) => {
        navItems.forEach(
          (item, itemIndex) => {
            item.classList.toggle(
              "active",
              itemIndex === index
            );
          }
        );

        const current =
          section.querySelector(
            ".strategy-current"
          );

        if (current) {
          current.textContent =
            String(index + 1).padStart(2, "0");
        }
      };

      updateActiveState(0);

      /*
      =====================================================
      MASTER SCROLL TIMELINE
      =====================================================
      */

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.inOut",
        },

        scrollTrigger: {
          trigger: section,

          start: "top top",

          end: `+=${panels.length * 100}vh`,

          pin: true,

          scrub: 1.15,

          anticipatePin: 1,

          invalidateOnRefresh: true,

          onUpdate: (self) => {
            const progress = self.progress;

            const index = Math.min(
              panels.length - 1,
              Math.floor(
                progress * panels.length
              )
            );

            updateActiveState(index);
          },
        },
      });

      /*
      =====================================================
      FIRST PANEL INTRO
      =====================================================
      */

      const firstPanel = panels[0];

      const firstImage =
        firstPanel.querySelector(
          ".strategy-image"
        );

      const firstTitle =
        firstPanel.querySelector(
          ".strategy-title"
        );

      const firstDescription =
        firstPanel.querySelector(
          ".strategy-description"
        );

      const firstMetrics =
        firstPanel.querySelectorAll(
          ".strategy-metric"
        );

      const firstRedLayer =
        firstPanel.querySelector(
          ".strategy-red-layer"
        );

      gsap.set(firstImage, {
        scale: 1.08,
        opacity: 0,
      });

      gsap.set(firstTitle, {
        y: 45,
        opacity: 0,
      });

      gsap.set(firstDescription, {
        y: 30,
        opacity: 0,
      });

      gsap.set(firstMetrics, {
        y: 20,
        opacity: 0,
      });

      gsap.set(firstRedLayer, {
        scale: 0.82,
        opacity: 0,
      });

      timeline
        .to(
          firstImage,
          {
            scale: 1,
            opacity: 1,
            duration: 0.9,
          },
          0
        )

        .to(
          firstRedLayer,
          {
            scale: 1,
            opacity: 1,
            duration: 0.9,
          },
          0
        )

        .to(
          firstTitle,
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
          },
          0.12
        )

        .to(
          firstDescription,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
          },
          0.25
        )

        .to(
          firstMetrics,
          {
            y: 0,
            opacity: 1,
            stagger: 0.06,
            duration: 0.45,
          },
          0.32
        );

      /*
      =====================================================
      STRATEGY TRANSITIONS
      =====================================================
      */

      panels.forEach(
        (panel, index) => {
          if (index === 0) return;

          const previous =
            panels[index - 1];

          const previousImage =
            previous.querySelector(
              ".strategy-image"
            );

          const previousTitle =
            previous.querySelector(
              ".strategy-title"
            );

          const previousDescription =
            previous.querySelector(
              ".strategy-description"
            );

          const previousMetrics =
            previous.querySelectorAll(
              ".strategy-metric"
            );

          const previousRed =
            previous.querySelector(
              ".strategy-red-layer"
            );

          const image =
            panel.querySelector(
              ".strategy-image"
            );

          const title =
            panel.querySelector(
              ".strategy-title"
            );

          const description =
            panel.querySelector(
              ".strategy-description"
            );

          const metrics =
            panel.querySelectorAll(
              ".strategy-metric"
            );

          const redLayer =
            panel.querySelector(
              ".strategy-red-layer"
            );

          /*
          Incoming initial state
          */

          gsap.set(panel, {
            autoAlpha: 0,
          });

          gsap.set(image, {
            scale: 1.12,
            opacity: 0,
          });

          gsap.set(title, {
            y: 45,
            opacity: 0,
          });

          gsap.set(description, {
            y: 25,
            opacity: 0,
          });

          gsap.set(metrics, {
            y: 20,
            opacity: 0,
          });

          gsap.set(redLayer, {
            scale: 0.82,
            opacity: 0,
          });

          /*
          Transition label
          */

          const position =
            index;

          /*
          OUTGOING
          */

          timeline
            .to(
              previousImage,
              {
                scale: 1.08,
                opacity: 0,
                duration: 0.55,
              },
              position
            )

            .to(
              previousTitle,
              {
                y: -35,
                opacity: 0,
                duration: 0.42,
              },
              position
            )

            .to(
              previousDescription,
              {
                y: -20,
                opacity: 0,
                duration: 0.38,
              },
              position
            )

            .to(
              previousMetrics,
              {
                y: -15,
                opacity: 0,
                stagger: 0.025,
                duration: 0.32,
              },
              position
            )

            .to(
              previousRed,
              {
                scale: 1.08,
                opacity: 0,
                duration: 0.45,
              },
              position
            )

            /*
            Incoming
            */

            .set(
              panel,
              {
                autoAlpha: 1,
              },
              position + 0.22
            )

            .to(
              image,
              {
                scale: 1,
                opacity: 1,
                duration: 0.7,
              },
              position + 0.22
            )

            .to(
              redLayer,
              {
                scale: 1,
                opacity: 1,
                duration: 0.7,
              },
              position + 0.22
            )

            .to(
              title,
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
              },
              position + 0.32
            )

            .to(
              description,
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
              },
              position + 0.43
            )

            .to(
              metrics,
              {
                y: 0,
                opacity: 1,
                stagger: 0.05,
                duration: 0.42,
              },
              position + 0.5
            );
        }
      );

      /*
      =====================================================
      NAVIGATION CLICK
      =====================================================
      */

      const navigationHandlers = [];

      navItems.forEach(
        (item, index) => {
          const handler = () => {
            navigate(
              strategyData[index].path ||
                `/${strategyData[index].id}`
            );
          };

          item.addEventListener(
            "click",
            handler
          );

          navigationHandlers.push({
            item,
            handler,
          });
        }
      );

      /*
      =====================================================
      CLEANUP
      =====================================================
      */

      return () => {
        navigationHandlers.forEach(
          ({ item, handler }) => {
            item.removeEventListener(
              "click",
              handler
            );
          }
        );

        timeline.scrollTrigger?.kill();

        timeline.kill();

        panels.forEach((panel) => {
          gsap.killTweensOf(panel);
          gsap.killTweensOf(
            panel.querySelectorAll("*")
          );
        });
      };
    },
    {
      scope: sectionRef,
      dependencies: [navigate],
    }
  );

  /*
  =========================================================
  NAVIGATION ROUTES
  =========================================================
  */

  const getStrategyPath = (strategy) => {
    const paths = {
      "private-equity":
        "/private-equity",

      "direct-lending":
        "/direct-lending",

      "fund-of-funds":
        "/fund-of-funds",

      "fund-financing":
        "/fund-financing",
    };

    return (
      paths[strategy.id] ||
      `/${strategy.id}`
    );
  };

  /*
  =========================================================
  RENDER
  =========================================================
  */

  return (
    <section
      ref={sectionRef}
      className="strategy-section"
    >
      <div className="strategy-stage">

        {/* ================================================
            LEFT NAVIGATION
        ================================================= */}

        <nav
          className="strategy-navigation"
          aria-label="Investment strategies"
        >
          {strategyData.map(
            (strategy, index) => (
              <button
                key={strategy.id}
                type="button"
                className={`strategy-nav-item ${
                  index === 0
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  navigate(
                    getStrategyPath(
                      strategy
                    )
                  )
                }
              >
                <span className="strategy-nav-number">
                  {String(index + 1).padStart(
                    2,
                    "0"
                  )}
                </span>

                <span className="strategy-nav-text">
                  {strategy.nav}
                </span>
              </button>
            )
          )}
        </nav>

        {/* ================================================
            PANELS
        ================================================= */}

        <div className="strategy-panels">

          {strategyData.map(
            (strategy, index) => (
              <article
                key={strategy.id}
                className={`strategy-panel ${
                  index === 0
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  navigate(
                    getStrategyPath(
                      strategy
                    )
                  )
                }
                role="link"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    navigate(
                      getStrategyPath(
                        strategy
                      )
                    );
                  }
                }}
              >

                {/* ==========================================
                    ORGANIC RED ANIMATION
                =========================================== */}

                <div className="strategy-red-layer">

                  <svg
                    className="strategy-red-svg"
                    viewBox="0 0 800 800"
                    aria-hidden="true"
                  >

                    {/* Main organic orbit */}

                    <ellipse
                      className="strategy-red-orbit"
                      cx="400"
                      cy="400"
                      rx="265"
                      ry="310"
                    />

                    {/* Secondary orbit */}

                    <ellipse
                      className="strategy-red-orbit-inner"
                      cx="400"
                      cy="400"
                      rx="205"
                      ry="270"
                    />

                    {/* Organic curved loop */}

                    <path
                      className="strategy-red-curve"
                      d="
                        M 180 500
                        C 240 210,
                          490 120,
                          620 290
                        C 720 420,
                          620 610,
                          450 650
                        C 270 690,
                          140 620,
                          180 500
                      "
                    />

                    {/* Small secondary curve */}

                    <path
                      className="strategy-red-curve strategy-red-curve-small"
                      d="
                        M 230 370
                        C 330 180,
                          550 190,
                          620 370
                        C 680 520,
                          510 650,
                          330 600
                      "
                    />

                    {/* Main red point */}

                    <circle
                      className="strategy-red-dot"
                      cx="618"
                      cy="292"
                      r="9"
                    />

                    {/* Secondary red point */}

                    <circle
                      className="strategy-red-small-dot"
                      cx="230"
                      cy="370"
                      r="5"
                    />

                  </svg>
                </div>

                {/* ==========================================
                    IMAGE
                =========================================== */}

                <div className="strategy-visual">
                  <img
                    src={strategy.image}
                    alt=""
                    className="strategy-image"
                    draggable="false"
                  />
                </div>

                {/* ==========================================
                    TITLE
                =========================================== */}

                <h2 className="strategy-title">
                  {strategy.title.map(
                    (line, lineIndex) => (
                      <span
                        key={lineIndex}
                        className="strategy-title-line"
                      >
                        {line}
                      </span>
                    )
                  )}
                </h2>

                {/* ==========================================
                    RIGHT INFORMATION
                =========================================== */}

                <div className="strategy-information">

                  <p className="strategy-description">
                    {strategy.description}
                  </p>

                  <div className="strategy-metrics">
                    {strategy.metrics.map(
                      (
                        metric,
                        metricIndex
                      ) => (
                        <div
                          className="strategy-metric"
                          key={`${strategy.id}-${metricIndex}`}
                        >
                          <span className="strategy-metric-label">
                            {metric.label}
                          </span>

                          <span className="strategy-metric-value">
                            {metric.value}
                          </span>
                        </div>
                      )
                    )}
                  </div>

                </div>

                {/* ==========================================
                    OPEN BUTTON
                =========================================== */}

                <button
                  type="button"
                  className="strategy-open"
                  aria-label={`Open ${strategy.nav}`}
                  onClick={(event) => {
                    event.stopPropagation();

                    navigate(
                      getStrategyPath(
                        strategy
                      )
                    );
                  }}
                >
                  <span>↗</span>
                </button>

              </article>
            )
          )}

        </div>

        {/* ================================================
            COUNTER
        ================================================= */}

        <div className="strategy-counter">
          <span className="strategy-current">
            01
          </span>

          <span className="strategy-counter-line" />

          <span>
            {String(
              strategyData.length
            ).padStart(2, "0")}
          </span>
        </div>

      </div>
    </section>
  );
};

export default StrategySection;