import { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import SiteContact from "../../components/Contact/Contact";
import "./FundOfFunds.scss";

const images = {
  gallery: "https://www.tresmarescapital.com/wp-content/uploads/2025/11/fund_of_funds_gallery_01.jpg",
  solutionOne: "https://www.tresmarescapital.com/wp-content/uploads/2025/10/01fund-of-funds-solution.jpg",
  solutionTwo: "https://www.tresmarescapital.com/wp-content/uploads/2025/10/02fund-of-funds-solution.jpg",
  solutionThree: "https://www.tresmarescapital.com/wp-content/uploads/2025/10/03fund-of-funds-solution.jpg",
};

const stats = [
  { label: "Launch", value: "2025" },
  { label: "AUMs", value: "€600M+" },
  { label: "Funds", value: "2 Actives" },
  { label: "Target Segment", value: "Retail" },
  { label: "Strategy", value: "FoF PE & Secondaries" },
  { label: "Employees", value: "+5" },
];

const funds = [
  {
    name: "Tresmares European Mid-Market Managers",
    launchPlan: "September 2025",
    tesis:
      "A fund of approximately €200M, designed to invest in around 20 leading private equity managers in Europe, with fund sizes of up to €3bn.",
  },
  {
    name: "Tresmares Secondaries",
    launchPlan: "January 2024",
    tesis:
      "A €190M global strategy focused on secondary investments in private equity funds and portfolio companies.",
  },
];

const lendingStats = [
  { label: "AUMs", value: "€2.3bn+" },
  { label: "EBITDA", value: "€2m ↔ €25m" },
  { label: "Ticket", value: "€5m ↔ €75m" },
  { label: "Employees", value: "25" },
];

const financingStats = [
  { label: "AUMs", value: "€150m" },
  { label: "Transactions", value: "+15" },
  { label: "Ticket", value: "€5m ↔ €50m" },
  { label: "Employees", value: "2" },
];

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

const Fund = () => {
  const [lendingOpen, setLendingOpen] = useState(true);
  const [financingOpen, setFinancingOpen] = useState(true);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="fund-page">
      <Navbar />
      <div className="fund-hero">
        <div className="fund-hero__geometry" aria-hidden="true">
          <i className="fund-hero__circle fund-hero__circle--top" />
          <i className="fund-hero__circle fund-hero__circle--bottom" />
        </div>
        <div className="fund-hero__content">
          <h1 className="fund-hero__title">
            <span className="fund-hero__title-line">Fund of</span>
            <span className="fund-hero__title-line fund-hero__title-line--indent">
              Funds
            </span>
          </h1>

          <p className="fund-hero__copy">
            We access buyout and growth strategies through our market
            insight and relationships across the industry, aiming to build
            portfolios diversified by size, sector, and geography.
          </p>

          <dl className="fund-hero__stats">
            {stats.map((stat) => (
              <div className="fund-hero__stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section className="fund-approach">
        <div className="fund-approach__media fund-approach__media--top" style={{ backgroundImage: `url(${images.gallery})` }} />
        <div className="fund-approach__media fund-approach__media--side" style={{ backgroundImage: `url(${images.solutionOne})` }} />

        <div className="fund-approach__content">
          <h2 className="fund-approach__title">
            We enhance the investor experience and operational efficiency.
          </h2>

          <p className="fund-approach__copy">
            Through a strategy built on two core pillars, we provide
            investors with institutional access to private equity
            opportunities, while seeking to enhance the investor experience
            and the manager&rsquo;s operational efficiency.
          </p>
        </div>
      </section>

      <section className="fund-gallery">
        <div className="fund-gallery__media fund-gallery__media--wide" style={{ backgroundImage: `url(${images.solutionTwo})` }} />
        <div className="fund-gallery__media fund-gallery__media--tall" style={{ backgroundImage: `url(${images.solutionThree})` }} />
      </section>

      <section className="fund-overview">
        <div className="fund-overview__pattern" aria-hidden="true" />

        <p className="fund-overview__intro">
          We invest in leading Buyout and Growth strategies through a
          selective fund portfolio, supporting consistently performing
          managers and generating long-term value through disciplined
          diversification.
        </p>

        <h2 className="fund-overview__title">
          <span>Fund</span>
          <span className="fund-overview__title-fade">Overview</span>
        </h2>

        <div className="fund-overview__table">
          <div className="fund-overview__row fund-overview__row--head">
            <span>Financing type</span>
            <span>Launch plan</span>
            <span>Tesis</span>
          </div>

          {funds.map((fund) => (
            <div className="fund-overview__row" key={fund.name}>
              <h3 className="fund-overview__name">{fund.name}</h3>
              <p className="fund-overview__launch">{fund.launchPlan}</p>
              <p className="fund-overview__tesis">{fund.tesis}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="fund-solutions">
        <div className="fund-solutions__header">
          <span className="fund-solutions__label">Other Solutions</span>
          <span className="fund-solutions__label">Strategy</span>
        </div>

        <div className="fund-solutions__content">
          <h2 className="fund-solutions__title">
            Private Equity<sup>&reg;</sup>
          </h2>

          <div className="fund-solutions__aside">
            <button
              className="fund-solutions__scroll-top"
              aria-label="Scroll to top"
              onClick={scrollToTop}
            >
              <ArrowIcon />
            </button>

            <p className="fund-solutions__copy">
              We lead in supporting high-growth SMEs with minority capital
              solutions, both through direct and active investments as well
              as passive co-investments with other fund managers. We enable
              founders and management teams to retain day-to-day control
              while benefiting from our financial expertise and strategic
              vision.
            </p>

            <a className="fund-solutions__link" href="#">
              Know more
            </a>
          </div>
        </div>

        <svg className="fund-solutions__media" viewBox="0 0 168 190" fill="none">
          <path d="M0 60L168 0V70L0 130V60Z" fill="#f5f5f5" />
          <path d="M0 130L168 70V140L0 190V130Z" fill="#f5f5f5" />
        </svg>
      </section>

      <div className="fund-accordion">
        <div
          className={`fund-accordion-item ${
            lendingOpen ? "fund-accordion-item--open" : ""
          }`}
        >
          <div className="fund-accordion-item__head">
            <button
              className="fund-accordion-item__title"
              onClick={() => setLendingOpen((prev) => !prev)}
            >
              <span>
                Direct<sup>&reg;</sup>
              </span>
              <span>Lending</span>
            </button>

            <div className="fund-accordion-item__aside">
              <button
                className={`fund-accordion-item__toggle ${
                  lendingOpen ? "" : "fund-accordion-item__toggle--closed"
                }`}
                aria-label={lendingOpen ? "Collapse" : "Expand"}
                onClick={() => setLendingOpen((prev) => !prev)}
              >
                <ArrowIcon />
              </button>

              <p className="fund-accordion-item__copy">
                We offer financing opportunities across the entire capital
                structure, through senior debt or subordinated junior debt
                instruments. We focus on designing financial structures
                tailored to each company&rsquo;s growth stage and the
                specific characteristics of its shareholders.
              </p>

              <a className="fund-accordion-item__link" href="#">
                Know more
              </a>
            </div>
          </div>

          <div className="fund-accordion-item__body">
            <div className="fund-accordion-item__body-inner">
              <svg
                className="fund-accordion-item__media"
                viewBox="0 0 168 190"
                fill="none"
              >
                <rect
                  x="0"
                  y="0"
                  width="75"
                  height="85"
                  fill="#f2f2f2"
                  transform="skewX(-10)"
                />
                <rect
                  x="93"
                  y="0"
                  width="75"
                  height="85"
                  fill="#f2f2f2"
                  transform="skewX(10)"
                />
                <rect
                  x="0"
                  y="105"
                  width="75"
                  height="85"
                  fill="#f2f2f2"
                  transform="skewX(10)"
                />
                <rect
                  x="93"
                  y="105"
                  width="75"
                  height="85"
                  fill="#f2f2f2"
                  transform="skewX(-10)"
                />
              </svg>

              <dl className="fund-accordion-item__stats">
                {lendingStats.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div
          className={`fund-accordion-item ${
            financingOpen ? "fund-accordion-item--open" : ""
          }`}
        >
          <div className="fund-accordion-item__head">
            <button
              className="fund-accordion-item__title"
              onClick={() => setFinancingOpen((prev) => !prev)}
            >
              <span>
                Fund<sup>&reg;</sup>
              </span>
              <span>Financing</span>
            </button>

            <div className="fund-accordion-item__aside">
              <button
                className={`fund-accordion-item__toggle ${
                  financingOpen ? "" : "fund-accordion-item__toggle--closed"
                }`}
                aria-label={financingOpen ? "Collapse" : "Expand"}
                onClick={() => setFinancingOpen((prev) => !prev)}
              >
                <ArrowIcon />
              </button>

              <p className="fund-accordion-item__copy">
                We provide tailored capital solutions for private equity
                sponsors and managers, enhancing fund liquidity and
                operational flexibility. Through a diversified platform
                &mdash;including NAV-based lending, subscription facilities,
                GP financing, and bridge solutions&mdash; Tresmares supports
                the evolving needs of institutional investors and fund
                structures.
              </p>

              <a className="fund-accordion-item__link" href="#">
                Know more
              </a>
            </div>
          </div>

          <div className="fund-accordion-item__body">
            <div className="fund-accordion-item__body-inner">
              <svg
                className="fund-accordion-item__media"
                viewBox="0 0 168 190"
                fill="none"
              >
                <path d="M14 95a70 70 0 0 1 140 0Z" fill="#f2f2f2" />
                <path
                  d="M14 95a70 70 0 0 0 140 0Z"
                  fill="#f2f2f2"
                  opacity="0.6"
                />
              </svg>

              <dl className="fund-accordion-item__stats">
                {financingStats.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
      <SiteContact />
    </main>
  );
};

export default Fund;
