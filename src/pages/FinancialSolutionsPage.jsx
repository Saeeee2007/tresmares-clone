import { useEffect } from "react";
import FinancialSolutions from "../components/FinancialSolutions/FinancialSolutions";
import StrategySection from "../components/StrategySection/StrategySection";
import "./FinancialSolutionsPage.scss";

const FinancialSolutionsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="financial-solutions-page">
      <FinancialSolutions />
      <StrategySection />
    </main>
  );
};

export default FinancialSolutionsPage;
