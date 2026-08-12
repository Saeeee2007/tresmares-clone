import "./Hero.scss";

const Hero = () => {
  return (
    <section className="hero">

      {/* Background image */}
      <div className="hero-image"></div>

      {/* Dark overlay */}
      <div className="hero-overlay"></div>

      <div className="hero-content">

        <p className="hero-label">
          TRESMARES CAPITAL
        </p>

        <h1 className="hero-title">
          <span>Drive</span>
          <span>Growth.</span>
        </h1>

        <div className="hero-bottom">

          <p className="hero-description">
            We invest in companies and entrepreneurs with the ambition
            to create lasting value.
          </p>

          <div className="hero-scroll">
            <span>SCROLL TO EXPLORE</span>

            <div className="scroll-circle">
              ↓
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;