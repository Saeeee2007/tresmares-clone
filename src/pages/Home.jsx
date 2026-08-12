import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import AboutStats from "../components/AboutStats/AboutStats";
import FinancialSolutions from "../components/FinancialSolutions/FinancialSolutions";
import StrategySection from "../components/StrategySection/StrategySection";

const Home = () => {
  return (
    <div className="home-page">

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
      </main>

    </div>
  );
};

export default Home;