import React, { useEffect, useRef, useState } from "react";
import "./FinancialSolutions.scss";

const text = [
  "Our four strategies are service-oriented,",
  "providing tailored financing solutions",
  "across the entire capital structure",
];

const FinancialSolutions = () => {
  const sectionRef = useRef(null);
  const [hasRevealed, setHasRevealed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        setHasRevealed(true);
        observer.unobserve(entry.target);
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
      id="financial-solutions"
      className={`financial-solutions ${hasRevealed ? "is-active" : ""}`}
      aria-labelledby="financial-solutions-title"
    >
      <div className="financial-solutions__inner">

        <p className="financial-solutions__label">
          Financial solutions
        </p>

        <h2 id="financial-solutions-title" className="financial-solutions__heading">
          {text.map((line, lineIndex) => (
            <span className="financial-line" key={lineIndex}>
              {line.split(" ").map((word, wordIndex) => {
                const totalPreviousLetters = text
                  .slice(0, lineIndex)
                  .reduce(
                    (total, previousLine) =>
                      total + previousLine.replaceAll(" ", "").length,
                    0
                  );

                return (
                  <React.Fragment key={`${word}-${wordIndex}`}>
                    <span className="financial-word">
                      {word.split("").map((letter, letterIndex) => {
                        const previousWords = line
                          .split(" ")
                          .slice(0, wordIndex)
                          .join("").length;
                        const characterIndex = totalPreviousLetters + previousWords + letterIndex;

                        return (
                          <span
                            key={letterIndex}
                            className="financial-letter"
                            style={{ transitionDelay: `${characterIndex * 0.018}s` }}
                          >
                            {letter}
                          </span>
                        );
                      })}
                    </span>
                    {wordIndex < line.split(" ").length - 1 && " "}
                  </React.Fragment>
                );
              })}
            </span>
          ))}
        </h2>

      </div>
    </section>
  );
};

export default FinancialSolutions;
