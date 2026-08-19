import { useEffect, useRef, useState } from "react";
import "./About.scss";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {

        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section ref={sectionRef} className={`about-section ${isVisible ? "in-view" : ""}`}>

      <div className="about-content">

        <p className="about-label">
          About Tresmares
        </p>

        <h2 className="about-title">
          <span className="word-line">
            <span className="word" style={{ "--i": 1 }}>A</span>{" "}
            <span className="word" style={{ "--i": 2 }}>pan-european</span>{" "}
            <span className="word" style={{ "--i": 3 }}>alternative</span>
          </span>
          <span className="word-line">
            <span className="word" style={{ "--i": 4 }}>investment</span>{" "}
            <span className="word" style={{ "--i": 5 }}>firm</span>{" "}
            <span className="word" style={{ "--i": 6 }}>focused</span>{" "}
            <span className="word" style={{ "--i": 7 }}>on</span>{" "}
            <span className="word" style={{ "--i": 8 }}>driving</span>
          </span>
          <span className="word-line">
            <span className="word" style={{ "--i": 9 }}>SME</span>{" "}
            <span className="word" style={{ "--i": 10 }}>growth</span>
          </span>
        </h2>

      </div>

      <div className="about-dot"></div>

    </section>
  );
};

export default About;