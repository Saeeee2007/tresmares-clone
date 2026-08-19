import { useEffect } from "react";

import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import AboutStats from "../components/AboutStats/AboutStats";
import FinancialSolutions from "../components/FinancialSolutions/FinancialSolutions";
import StrategySection from "../components/StrategySection/StrategySection";
import OurExpansion from "../components/OurExpansion/OurExpansion";

import "./Home.scss";

const Home = () => {
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight;

      const progress = Math.min(scrollY / maxScroll, 1);

      const scale = 1 + progress * 0.15;

      document.documentElement.style.setProperty(
        "--bg-scale",
        scale
      );
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <main className="home">

      <Navbar />

      <Hero />

      <About />

      <AboutStats />

      <FinancialSolutions />

      <StrategySection />

      <OurExpansion />

    </main>
  );
};

export default Home;