import { useLayoutEffect, useMemo, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Navbar/Navbar";
import { contactImages } from "../components/Contact/ContactData";
import { filterOptions, portfolioData } from "../data/portfolioData";
import "./PortfolioPage.scss";
import "./PortfolioContact.scss";

gsap.registerPlugin(ScrollTrigger);
const labels = { strategy: "Strategy", state: "State", geography: "Geography", industry: "Industry" };

const PortfolioPage = () => {
  const [filters, setFilters] = useState({ strategy: "", state: "", geography: "", industry: "" });
  const [page, setPage] = useState(1);
  const perPage = 8;
  const filtered = useMemo(() => portfolioData.filter((item) => Object.entries(filters).every(([key, value]) => !value || item[key] === value)), [filters]);
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);
  const setFilter = (key, value) => { setFilters((current) => ({ ...current, [key]: value })); setPage(1); };
  useLayoutEffect(() => { const ctx = gsap.context(() => gsap.fromTo(".portfolio-page__header, .portfolio-card", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .65, stagger: .055, ease: "power3.out", scrollTrigger: { trigger: ".portfolio-page", start: "top 80%" } })); return () => ctx.revert(); }, [visible]);

  return <main className="portfolio-page">
    <Navbar />
    <header className="portfolio-page__header"><h1>Tresmares<br /><em>Portfolio</em></h1><p>We deliver bespoke financial<br />strategies designed to meet<br />evolving market demands.</p></header>
    <section className="portfolio-page__filter"><p>Filter by</p><div>{Object.keys(labels).map((key) => <label key={key}><span>{labels[key]}</span><select value={filters[key]} onChange={(event) => setFilter(key, event.target.value)}><option value="">{labels[key]}</option>{filterOptions[key].map((option) => <option key={option}>{option}</option>)}</select></label>)}</div><button onClick={() => { setFilters({ strategy: "", state: "", geography: "", industry: "" }); setPage(1); }}>Clean</button></section>
    <section className="portfolio-grid" aria-live="polite">{visible.map((item) => <a className="portfolio-card" key={item.slug} href={`https://www.tresmarescapital.com/en/portfolios/${item.slug}/`} target="_blank" rel="noreferrer"><img className="portfolio-card__image" src={item.image} alt="" loading="lazy" /><img className="portfolio-card__logo" src={item.logo} alt={item.name} /><span>Learn more ↗</span></a>)}{!visible.length && <p className="portfolio-grid__empty">No portfolio companies match these filters.</p>}</section>
    <nav className="portfolio-pagination">{Array.from({ length: pages }, (_, index) => <button className={page === index + 1 ? "is-active" : ""} onClick={() => setPage(index + 1)} key={index}>{index + 1}</button>)}</nav>
    <section className="portfolio-contact" id="contact"><div className="portfolio-contact__main"><a href="mailto:info@tresmarescapital.com">Contact us</a><div className="portfolio-contact__images">{contactImages.map((image) => <figure key={image}><img src={image} alt="" loading="lazy" /></figure>)}</div><nav aria-label="Social links"><a href="https://www.linkedin.com/company/tresmarescapital/" target="_blank" rel="noreferrer" aria-label="Tresmares Capital on LinkedIn">in</a><a href="mailto:info@tresmarescapital.com" aria-label="Email Tresmares Capital">✉</a></nav></div><footer className="portfolio-contact__footer"><nav aria-label="Legal links"><a href="#legal">Legal Notice</a><a href="#privacy">Privacy Policy</a><a href="#cookies">Cookies Policy</a><a href="#whistleblowing">Whistleblowing channel</a><a href="#internal-channel">Internal channel policy</a></nav><span>© 2025 Tresmares Capital is registered with the CNMV.</span></footer></section>
  </main>;
};

export default PortfolioPage;
