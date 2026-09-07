import { useEffect } from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import AboutStats from "../components/AboutStats/AboutStats";
import FinancialSolutions from "../components/FinancialSolutions/FinancialSolutions";
import StrategySection from "../components/StrategySection/StrategySection";
import OurExpansion from "../components/OurExpansion/OurExpansion";
import TeamAndFooter from "../components/TeamAndFooter/TeamAndFooter";
import Contact from "../components/Contact/Contact";
import "./Home.scss";

function Home() {
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight;

      const progress = Math.min(scrollY / maxScroll, 1);


      const scale = 1 + progress * 0.15;

      document.documentElement.style.setProperty("--bg-scale", scale);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="home-page">
      {/* SHARED FIXED BACKGROUND */}
      <div className="shared-bg"></div>

      <Navbar />

      <main>
        {/* HERO */}
        <Hero />

        {/* ABOUT */}
        <About />

        {/* ABOUT STATISTICS */}
        <AboutStats />

        {/* FINANCIAL SOLUTIONS */}
        <FinancialSolutions />

        {/* STRATEGIES */}
        <StrategySection />
              <OurExpansion />

      <TeamAndFooter />

      <Contact />
    
      </main>
    </div>
  );
}

export default Home;
