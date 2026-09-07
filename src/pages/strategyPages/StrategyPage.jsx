import { useState } from 'react';
import './StrategyPage.scss';

const STRATEGY_DATA = [
  {
    id: '01',
    number: '01',
    navText: 'Direct Lending',
    titleLine1: 'DIRECT',
    titleLine2: 'LENDING',
    image: '/images/strategy-1.jpg',
    description:
      'Providing tailored debt financing solutions to mid-market companies across Southern Europe.',
    metrics: [
      { label: 'TARGET AUM', value: '€500M' },
      { label: 'DEAL SIZE', value: '€15M-50M' },
      { label: 'HORIZON', value: '5-7 YRS' },
      { label: 'REGION', value: 'SOUTHERN EU' },
    ],
  },
  {
    id: '02',
    number: '02',
    navText: 'Fund of Funds',
    titleLine1: 'FUND OF',
    titleLine2: 'FUNDS',
    image: '/images/strategy-2.jpg',
    description:
      'Investing in top-tier private equity and private credit managers with proven track records.',
    metrics: [
      { label: 'TARGET AUM', value: '€300M' },
      { label: 'COMMITMENT', value: '€10M-30M' },
      { label: 'HORIZON', value: '8-10 YRS' },
      { label: 'FOCUS', value: 'PRIMARY & SEC' },
    ],
  },
  {
    id: '03',
    number: '03',
    navText: 'Flexible Finance',
    titleLine1: 'FLEXIBLE',
    titleLine2: 'FINANCE',
    image: '/images/strategy-3.jpg',
    description:
      'Hybrid capital structures designed for complex situations requiring bespoke capital solutions.',
    metrics: [
      { label: 'TARGET AUM', value: '€200M' },
      { label: 'DEAL SIZE', value: '€10M-40M' },
      { label: 'HORIZON', value: '3-5 YRS' },
      { label: 'STRUCTURE', value: 'HYBRID' },
    ],
  },
];

export default function StrategySection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeData = STRATEGY_DATA[activeIndex];

  return (
    <section className="strategy-section">
      <div className="strategy-stage">
        {/* Navigation */}
        <nav className="strategy-navigation" aria-label="Strategy Navigation">
          {STRATEGY_DATA.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`strategy-nav-item ${index === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <span className="strategy-nav-number">{item.number}</span>
              <span className="strategy-nav-text">{item.navText}</span>
            </button>
          ))}
        </nav>

        {/* Dynamic Panel Content */}
        <div className="strategy-panels">
          <div className="strategy-panel active">
            {/* Visual & Media */}
            <div className="strategy-visual">
              <img
                src={activeData.image}
                alt={activeData.navText}
                className="strategy-image"
              />
            </div>

            {/* Title Overlay */}
            <h2 className="strategy-title">
              <span className="strategy-title-line">{activeData.titleLine1}</span>
              <span className="strategy-title-line">{activeData.titleLine2}</span>
            </h2>

            {/* Information & Metrics */}
            <div className="strategy-information">
              <p className="strategy-description">{activeData.description}</p>
              <div className="strategy-metrics">
                {activeData.metrics.map((metric, idx) => (
                  <div key={idx} className="strategy-metric">
                    <span className="strategy-metric-label">{metric.label}</span>
                    <span className="strategy-metric-value">{metric.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Counter */}
        <div className="strategy-counter">
          <span className="strategy-current">0{activeIndex + 1}</span>
          <span className="strategy-counter-line" />
          <span>0{STRATEGY_DATA.length}</span>
        </div>

        {/* Action Button */}
        <button type="button" className="strategy-open" aria-label="Open details">
          <span>↗</span>
        </button>
      </div>
    </section>
  );
}
