import { useEffect, useRef, useState } from "react";
import "./AboutStats.scss";

const stats = [
  {
    label: "Foundation year",
    value: "2014",
    number: "2014",
    prefix: "",
  },
  {
    label: "Millions of € invested per company",
    value: "4-75",
    number: "4-75",
    prefix: "",
  },
  {
    label: "Millions of € committed",
    value: "+3.500",
    number: "3.500",
    prefix: "+",
  },
  {
    label: "Companies in 5 countries",
    value: "+100",
    number: "100",
    prefix: "+",
  },
  {
    label: "Employees",
    value: "+60",
    number: "60",
    prefix: "+",
  },
  {
    label: "Millions of € invested",
    value: "2.000",
    number: "2.000",
    prefix: "+",
  },
];

const AboutStats = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [countStarted, setCountStarted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);

          setTimeout(() => {
            setCountStarted(true);
          }, 300);

          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`about-stats ${visible ? "is-visible" : ""}`}
    >
      {/* =====================================
          LEFT CONTENT
      ====================================== */}

      <div className="about-stats__intro">
        <div className="about-stats__intro-inner">

          <p className="about-stats__description">
            Founded in 2014, it currently has a team of over 60
            professionals across its three offices in Madrid,
            London, and Frankfurt, from where it can execute
            transactions across Europe.
          </p>

          <a
            href="#"
            className="about-stats__link"
            onClick={(e) => e.preventDefault()}
          >
            <span>Discover our history</span>

            <span className="about-stats__arrow">
              ↗
            </span>
          </a>

        </div>
      </div>


      {/* =====================================
          RIGHT STATISTICS
      ====================================== */}

      <div className="about-stats__grid">

        {stats.map((stat, index) => (
          <StatCard
            key={stat.label}
            stat={stat}
            index={index}
            countStarted={countStarted}
          />
        ))}

      </div>

    </section>
  );
};


/* =========================================
   STAT CARD
========================================= */

const StatCard = ({ stat, index, countStarted }) => {

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!countStarted) return;

    const duration = 1400;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;

      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out
      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      setCount(
        Math.floor(stat.number * easedProgress)
      );

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(stat.number);
      }
    };

    requestAnimationFrame(animate);

  }, [countStarted, stat.number]);


  const formattedNumber =
    count >= 1000
      ? count.toLocaleString("de-DE")
      : count;


  return (
    <article
      className={`stat-card stat-card--${index + 1}`}
      style={{
        "--delay": `${index * 120}ms`,
      }}
    >

      <div className="stat-card__label">
        {stat.label}
      </div>

      <div className="stat-card__number">

        {countStarted ? (
          <>
            {stat.prefix}
            {formattedNumber}
          </>
        ) : (
          "0"
        )}

      </div>

    </article>
  );
};

export default AboutStats;