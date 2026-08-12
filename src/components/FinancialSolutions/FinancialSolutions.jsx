import React, { useEffect, useRef, useState } from "react";
import "./FinancialSolutions.scss";

const text = [
  "Our four strategies are service-oriented,",
  "providing tailored financing solutions",
  "across the entire capital structure",
];

const FinancialSolutions = () => {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
        } else {
          setStarted(false);
        }
      },
      {
        threshold: 0.35,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`financial-solutions ${
        started ? "is-active" : ""
      }`}
    >
      <div className="financial-solutions__inner">

        <div className="financial-solutions__label">
          Financial solutions
        </div>

        <div className="financial-solutions__heading">
          {text.map((line, lineIndex) => (
            <div
              className="financial-line"
              key={lineIndex}
            >
              {line.split("").map((letter, letterIndex) => {
                const totalPreviousLetters = text
                  .slice(0, lineIndex)
                  .reduce(
                    (total, previousLine) =>
                      total + previousLine.length,
                    0
                  );

                const characterIndex =
                  totalPreviousLetters + letterIndex;

                return (
                  <span
                    key={letterIndex}
                    className="financial-letter"
                    style={{
                      transitionDelay: `${
                        characterIndex * 0.018
                      }s`,
                    }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </span>
                );
              })}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FinancialSolutions;