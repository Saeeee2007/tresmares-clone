import "./About.scss";

const About = () => {
  return (
    <section className="about">

      <div className="about-inner">

        {/* LEFT */}

        <div className="about-heading">

          <span className="about-number">
            01
          </span>

          <h2>
            About
            <br />
            Tresmares
          </h2>

        </div>


        {/* RIGHT */}

        <div className="about-content">

          <p className="about-lead">
            A pan-european alternative
            investment firm focused on
            driving SME growth
          </p>

          <p className="about-text">
            Founded in 2014, Tresmares Capital
            is a pan-European alternative
            investment firm focused on driving
            the growth of SMEs.
          </p>

          <p className="about-text">
            We provide tailored financing
            solutions across the entire capital
            structure, combining financial
            expertise with a long-term vision
            and strategic approach.
          </p>

          <a
            href="#about-history"
            className="about-link"
          >
            <span>
              Discover our history
            </span>

            <span className="about-arrow">
              ↗
            </span>
          </a>

        </div>

      </div>

    </section>
  );
};

export default About;