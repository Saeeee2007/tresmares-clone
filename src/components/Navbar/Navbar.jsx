import { Link, NavLink } from "react-router-dom";
import "./Navbar.scss";
import "./NavbarSolutions.scss";
import "./NavbarRestored.scss";

const solutions = [["Private Equity", "/financial-solutions/private-equity", "private-equity"], ["Direct Lending", "/financial-solutions/direct-lending", "direct-lending"], ["Fund of Funds", "/financial-solutions/fund-of-funds", "fund-of-funds"], ["Fund Financing", "/financial-solutions/fund-financing", "fund-financing"]];

const Navbar = () => <header className="navbar"><Link to="/" className="navbar-logo" aria-label="Tresmares Capital home"><span className="navbar-logo__mark">⌁</span><span>TRESMARES</span><small>CAPITAL</small></Link><nav className="navbar-links" aria-label="Primary navigation"><NavLink to="/about">About</NavLink><div className="navbar-solutions"><button type="button" className="navbar-solutions__trigger">Financial Solutions <span>⌄</span></button><div className="navbar-solutions__panel"><div className="navbar-solutions__cards">{solutions.map(([label, to, icon]) => <Link className="navbar-solution" to={to} key={to}><span className={`navbar-solution__icon navbar-solution__icon--${icon}`} /><span>{label}</span></Link>)}</div></div></div><NavLink to="/portfolio">Portfolio</NavLink><NavLink to="/team">Team</NavLink><NavLink to="/investors">Investors</NavLink><NavLink to="/contact">Contact</NavLink></nav><div className="navbar-language">EN</div><Link to="/investors" className="navbar-portal">Investors Portal</Link></header>;
export default Navbar;
