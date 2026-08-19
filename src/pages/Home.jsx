import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import AboutStats from "../components/AboutStats/AboutStats";
import FinancialSolutions from "../components/FinancialSolutions/FinancialSolutions";
import StrategySection from "../components/StrategySection/StrategySection";
import OurExpansion from "../components/OurExpansion/OurExpansion";

const Home = () => {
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
