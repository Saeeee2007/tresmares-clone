import "./Navbar.scss";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">

      {/* LOGO */}
      <a href="/" className="navbar-logo">
        TRESMARES
      </a>


      {/* NAVIGATION */}
      <nav className="navbar-links">

        <a href="#about">
          About
        </a>

        <a href="#financial-solutions">
          Financial Solutions
        </a>

        <Link to="/portfolio">
         Portfolio
        </Link>

        <Link to="/investors">
         Investors
        </Link>

        <Link to="/team">
         Team
        </Link>

        <Link to="/contact">
         Contact
        </Link>

      </nav>


      {/* CONTACT BUTTON */}
      <a href="#contact" className="navbar-button">
        <span>Contact us</span>

        <span className="navbar-arrow">
          ↗
        </span>
      </a>

    </header>
  );
};

export default Navbar;