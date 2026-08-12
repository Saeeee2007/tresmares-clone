import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

import Navbar from "../../components/Navbar/Navbar";

import strategyData from "../../components/StrategySection/strategyData";

import "./StrategyPage.scss";

const StrategyPage = ({
  title,
  image,
  description,
}) => {
  const pageRef = useRef(null);
  const navigate = useNavigate();

  const currentStrategy = strategyData.find(
    (strategy) =>
      strategy.nav === title
  );

  const goToStrategy = (strategy) => {
    if (
      !strategy ||
      strategy.nav === title
    ) {
      return;
    }

    const transition =
      document.querySelector(
        ".strategy-route-transition"
      );

    if (!transition) {
      navigate(
        `/strategies/${strategy.id}`
      );

      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        navigate(
          `/strategies/${strategy.id}`
        );
      },
    });

    tl.set(transition, {
      scaleX: 0,
      opacity: 1,
    });

    tl.to(transition, {
      scaleX: 1,
      duration: 0.65,
      ease: "power4.inOut",
    });

    tl.to(
      ".strategy-page-main-content",
      {
        y: -30,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
      },
      "-=0.35"
    );
  };


  useEffect(() => {
    const ctx = gsap.context(() => {

      const tl = gsap.timeline();

      tl.fromTo(
        ".strategy-page-image-wrapper",
        {
          clipPath:
            "inset(100% 0 0 0)",
        },
        {
          clipPath:
            "inset(0% 0 0 0)",
          duration: 1.1,
          ease: "power4.inOut",
        }
      );

      tl.fromTo(
        ".strategy-page-image",
        {
          scale: 1.12,
        },
        {
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
        },
        "-=0.8"
      );

      tl.fromTo(
        ".strategy-page-title",
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power4.out",
        },
        "-=0.55"
      );

      tl.fromTo(
        ".strategy-page-description",
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
        },
        "-=0.45"
      );

      tl.fromTo(
        ".strategy-page-metric",
        {
          y: 25,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.45,
          ease: "power2.out",
        },
        "-=0.3"
      );

      tl.fromTo(
        ".strategy-page-red-shape",
        {
          scaleX: 0,
        },
        {
          scaleX: 1,
          duration: 0.7,
          ease: "power4.inOut",
        },
        "-=0.9"
      );

    }, pageRef);

    return () => ctx.revert();

  }, []);


  return (
    <div
      ref={pageRef}
      className="strategy-page"
    >

      <Navbar />

      {/* ============================================
          ROUTE TRANSITION
      ============================================ */}

      <div className="strategy-route-transition" />


      {/* ============================================
          STRATEGY NAVIGATION
      ============================================ */}

      <nav className="strategy-page-navigation">

        {strategyData.map(
          (strategy, index) => (
            <button
              key={strategy.id}
              type="button"
              className={`strategy-page-nav-item ${
                strategy.nav === title
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                goToStrategy(
                  strategy
                )
              }
            >

              <span>
                0{index + 1}
              </span>

              <strong>
                {strategy.nav}
              </strong>

            </button>
          )
        )}

      </nav>


      {/* ============================================
          MAIN
      ============================================ */}

      <main className="strategy-page-main">

        <div className="strategy-page-main-content">

          {/* IMAGE */}

          <div className="strategy-page-image-wrapper">

            <img
              src={image}
              alt={title}
              className="strategy-page-image"
            />

            <div className="strategy-page-red-shape" />

          </div>


          {/* TEXT */}

          <div className="strategy-page-text">

            <span className="strategy-page-label">
              FINANCIAL SOLUTIONS
            </span>

            <h1 className="strategy-page-title">
              {title}
            </h1>

            <p className="strategy-page-description">
              {description}
            </p>


            {/* METRICS */}

            {currentStrategy && (
              <div className="strategy-page-metrics">

                {currentStrategy.metrics.map(
                  (
                    metric,
                    index
                  ) => (
                    <div
                      className="strategy-page-metric"
                      key={index}
                    >

                      <span>
                        {metric.label}
                      </span>

                      <strong>
                        {metric.value}
                      </strong>

                    </div>
                  )
                )}

              </div>
            )}

          </div>

        </div>

      </main>

    </div>
  );
};

export default StrategyPage;