import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AboutPage from "./components/AboutPage/AboutPage";
import PortfolioPage from "./pages/PortfolioPage";
import Team from "./pages/Team";
import Investors from "./pages/Investors";
import Contact from "./pages/Contact";
import PrivateEquity from "./pages/strategyPages/PrivateEquity";
import DirectLending from "./pages/strategyPages/DirectLending";
import FundOfFunds from "./pages/strategyPages/FundOfFunds";
import FundFinancing from "./pages/strategyPages/FundFinancing";

function App() { return <Routes><Route path="/" element={<Home />} /><Route path="/about" element={<AboutPage />} /><Route path="/portfolio" element={<PortfolioPage />} /><Route path="/team" element={<Team />} /><Route path="/investors" element={<Investors />} /><Route path="/contact" element={<Contact />} /><Route path="/financial-solutions" element={<Navigate to="/financial-solutions/private-equity" replace />} /><Route path="/financial-solutions/private-equity" element={<PrivateEquity />} /><Route path="/financial-solutions/direct-lending" element={<DirectLending />} /><Route path="/financial-solutions/fund-of-funds" element={<FundOfFunds />} /><Route path="/financial-solutions/fund-financing" element={<FundFinancing />} /><Route path="/private-equity" element={<PrivateEquity />} /><Route path="/direct-lending" element={<DirectLending />} /><Route path="/fund-of-funds" element={<FundOfFunds />} /><Route path="/fund-financing" element={<FundFinancing />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes>; }
export default App;
