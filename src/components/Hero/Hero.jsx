import "./Hero.scss";

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-visual">
        <img
          src="/Images/Hero.png"
          alt=""
          className="hero-image"
        />

        <div className="hero-dark"></div>
        <div className="hero-bottom-fade"></div>
      </div>

      <div className="hero-content">

        <div className="hero-top">
          <span className="hero-eyebrow">
            TRESMARES CAPITAL
          </span>
        </div>

        <div className="hero-main">

          <h1 className="hero-title">
            <span>Drive</span>
            <span>to</span>
            <span>grow</span>
          </h1>

          <div className="hero-copy">

            <p>
              Tailored financing
              <br />
              for high-growth SMEs
              <br />
              and private equity
              <br />
              managers.
            </p>

            <div className="hero-scroll">
              <span>SCROLL</span>

              <div className="hero-scroll-circle">
                <span>↓</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;