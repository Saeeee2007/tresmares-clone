import "./About.scss";

const About = () => {
  return (
    <section className="about-section">

      <div className="about-background">
        <img
          src="/Images/mountain.png"
          alt=""
          className="about-mountain"
        />
      </div>

      <div className="about-content">

        <p className="about-label">
          About Tresmares
        </p>

        <h2 className="about-title">
          A pan-european alternative
          <br />
          investment firm focused on driving
          <br />
          SME growth
        </h2>

      </div>

      <div className="about-dot"></div>

    </section>
  );
};

export default About;