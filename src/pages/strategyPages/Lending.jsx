import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Navbar from "../../components/Navbar/Navbar";
import SiteContact from "../../components/Contact/Contact";
import "./Lending.scss";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const stats = [
  { label: "Launch", value: "2020" },
  { label: "AUMs", value: "€3.0 BN" },
  { label: "Structure", value: "Permanent Capital" },
  { label: "Portfolio", value: "75 Companies", accent: true },
  { label: "Ticket", value: "€5-75M" },
  { label: "Employees", value: "+25" },
];

const products = [
  {
    name: ["Senior", "Debt"],
    instruments: ["Term Loan A/B", "FOLO", "Unitranche"],
    opportunity:
      "Tailored financing that can combine amortizing tranches (TLA) and bullet tranches (TLB). Investment tickets can reach up to €75M with a loan term of up to 7 years.",
  },
  {
    name: ["Junior", "Capital"],
    instruments: ["Mezzanine", "HoldCo PIK"],
    opportunity:
      "These solutions, typically used in sponsor-led leveraged transactions, provide additional structural flexibility and may include features such as subordinated ranking and interest capitalization.",
  },
  {
    name: ["Convertible", "Instruments"],
    instruments: ["Senior debt convertible to equity"],
    opportunity:
      "Initially structured as senior debt, these products offer the potential to convert into equity upon the achievement of specific business milestones, aligning financing with performance linked triggers.",
  },
];

// Placeholder portfolio companies — swap "name" for the real logo image
// and "image" for the real hover photo once assets are ready.
const portfolioLogos = [
  { name: "Bollo Natural Fruit", image: "bollo.jpg" },
  { name: "Prodesa", image: "prodesa.jpg" },
  { name: "Espublico", image: "espublico.jpg" },
  { name: "FormasPack", image: "formaspack.jpg" },
  { name: "Kave Home", image: "kave-home.jpg" },
  { name: "Rujamar", image: "rujamar.jpg" },
  { name: "Veezu", image: "veezu.jpg" },
  { name: "NOX", image: "nox.jpg" },
];

const otherSolutions = [
  {
    id: "private-equity",
    name: ["Private", "Equity"],
    strategy:
      "We lead in supporting high-growth SMEs with minority capital solutions, both through direct and active investments as well as passive co-investments with other fund managers. We enable founders and management teams to retain day-to-day control while benefiting from our financial expertise and strategic vision.",
    stats: [
      { label: "AUMs", value: "€550m+" },
      { label: "EBITDA", value: "€1m ↔ €25m" },
      { label: "Ticket", value: "€5m ↔ €35m" },
      { label: "Employees", value: "10" },
    ],
  },
  {
    id: "fund-of-funds",
    // TODO: fill in real copy/stats once available — collapsed by default
    name: ["Fund", "of Funds"],
    strategy: "",
    stats: [],
  },
  {
    id: "fund-financing",
    // TODO: fill in real copy/stats once available — collapsed by default
    name: ["Fund", "Financing"],
    strategy: "",
    stats: [],
  },
];

// Splits a heading into per-word spans (so wrapping stays natural)
// with each letter inside its own span, so gsap can animate them one by one.
const splitIntoLetters = (text) =>
  text.split(" ").map((word, wordIndex) => (
    <span className="word" key={wordIndex}>
      {word.split("").map((char, charIndex) => (
        <span className="letter" key={charIndex}>
          {char}
        </span>
      ))}
    </span>
  ));

// Reveals a split-into-letters heading one letter at a time, tied to
// scroll position. Attach the returned ref to the heading element.
const useLetterReveal = () => {
  const ref = useRef(null);

  useGSAP(
    () => {
      const letters = ref.current.querySelectorAll(".letter");

      gsap.to(letters, {
        opacity: 1,
        stagger: 0.03,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "top 20%",
          scrub: 0.5,
          // markers: true, // uncomment while debugging to see the trigger line on screen
        },
      });
    },
    { scope: ref }
  );

  return ref;
};

const Lending = () => {
  const approachHeadingRef = useLetterReveal();
  const productsHeadingRef = useLetterReveal();
  const trustHeadingRef = useLetterReveal();
  const [openSolution, setOpenSolution] = useState(0); // Private Equity open by default

  return (
    <main className="lending-page">
      <Navbar />
      <div className="lending-hero">
        <div className="lending-hero__geometry" aria-hidden="true">
          <i className="lending-hero__tile lending-hero__tile--one" />
          <i className="lending-hero__tile lending-hero__tile--two" />
          <i className="lending-hero__tile lending-hero__tile--three" />
          <i className="lending-hero__tile lending-hero__tile--four" />
        </div>
        <div className="lending-hero__content">
          <h1 className="lending-hero__title">
            <span className="lending-hero__title-line">Direct</span>
            <span className="lending-hero__title-line lending-hero__title-line--indent">
              Lending
            </span>
          </h1>

          <p className="lending-hero__copy">
            We combine strong origination capabilities with in-depth,
            data-driven market analysis to provide tailored credit solutions
            for high-growth European companies.
          </p>

          <dl className="lending-hero__stats">
            {stats.map((stat) => (
              <div className="lending-hero__stat" key={stat.label}>
                <dt className={stat.accent ? "lending-hero__stat-label--accent" : ""}>
                  {stat.label}
                </dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section className="lending-approach">
        <img className="lending-approach__media lending-approach__media--top" src="/Images/direct-lending/04direct-lending-solution.jpg" alt="Crystal formation" />
        <img className="lending-approach__media lending-approach__media--side" src="/Images/direct-lending/01direct-lending-solution.jpg" alt="Mountain landscape" />

        <div className="lending-approach__content">
          <h2 className="lending-approach__title" ref={approachHeadingRef}>
            {splitIntoLetters(
              "Disciplined analysis to build strong, lasting client relationships"
            )}
          </h2>

          <p className="lending-approach__copy">
            We adopt rigorous risk assessment and flexible structuring,
            enabling us to maintain long-term relationships with companies
            and sponsors seeking non-dilutive capital to scale their
            projects.
          </p>
        </div>
      </section>

      <section className="lending-gallery">
        <img className="lending-gallery__media lending-gallery__media--wide" src="/Images/direct-lending/02direct-lending-solution.jpg" alt="Coastal landscape" />
        <img className="lending-gallery__media lending-gallery__media--tall" src="/Images/direct-lending/direct_lending_gallery_04.jpg" alt="Mountain landscape" />
      </section>

      <section className="lending-products">
        <div className="lending-products__pattern" aria-hidden="true" />

        <p className="lending-products__intro">
          We offer flexible financing solutions tailored to each SME and
          manager, with three types of structurable products from our
          permanent capital fund.
        </p>

        <h2 className="lending-products__title" ref={productsHeadingRef}>
          {splitIntoLetters("Our Products")}
        </h2>

        <div className="lending-products__table">
          <div className="lending-products__row lending-products__row--head">
            <span>Product Type</span>
            <span>Instruments</span>
            <span>Opportunity Type</span>
          </div>

          {products.map((product) => (
            <div className="lending-products__row" key={product.name.join(" ")}>
              <h3 className="lending-products__name">
                {product.name.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h3>

              <ul className="lending-products__instruments">
                {product.instruments.map((instrument) => (
                  <li key={instrument}>{instrument}</li>
                ))}
              </ul>

              <p className="lending-products__opportunity">{product.opportunity}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lending-trust">
        <div className="lending-trust__pattern" aria-hidden="true" />

        <h2 className="lending-trust__title" ref={trustHeadingRef}>
          {splitIntoLetters("More than 75 companies trusted")}
          <br />
          {splitIntoLetters("Tresmares Capital")}
        </h2>

        <div className="lending-trust__marquee">
          <div className="lending-trust__track">
            {[...portfolioLogos, ...portfolioLogos].map((company, i) => (
              <div className="lending-trust__card" key={`${company.name}-${i}`}>
                <span className="lending-trust__logo">{company.name}</span>
                <img
                  className="lending-trust__hover-media"
                  src={`/Images/direct-lending/companies/${company.image}`}
                  alt=""
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lending-solutions">
        <div className="lending-solutions__header">
          <span>Other Solutions</span>
          <span>Strategy</span>
        </div>

        {otherSolutions.map((item, index) => {
          const isOpen = openSolution === index;
          const prevOpen = openSolution === index - 1;
          const showDivider = index > 0 && !isOpen && !prevOpen;

          return (
            <div
              className={`lending-solutions__item${isOpen ? " is-open" : ""}`}
              key={item.id}
            >
              {index > 0 && (
                <div className="lending-solutions__divider">
                  {showDivider && <span className="lending-solutions__dot" />}
                </div>
              )}

              <div className="lending-solutions__row">
                <h3 className="lending-solutions__name">
                  <span>
                    {item.name[0]}
                    <sup>®</sup>
                  </span>
                  <span>{item.name[1]}</span>
                </h3>

                {isOpen && item.strategy && (
                  <>
                    <div className="lending-solutions__graphic" aria-hidden="true" />
                    <div className="lending-solutions__strategy">
                      <p>{item.strategy}</p>
                      <button type="button" className="lending-solutions__link">
                        Know more
                      </button>
                    </div>
                  </>
                )}

                <button
                  type="button"
                  className="lending-solutions__toggle"
                  aria-expanded={isOpen}
                  onClick={() => setOpenSolution(isOpen ? -1 : index)}
                >
                  {isOpen ? "↑" : "↓"}
                </button>
              </div>

              {isOpen && item.stats.length > 0 && (
                <dl className="lending-solutions__stats">
                  {item.stats.map((stat) => (
                    <div key={stat.label}>
                      <dt>{stat.label}</dt>
                      <dd>{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          );
        })}
      </section>
      <SiteContact />
    </main>
  );
};

export default Lending;
