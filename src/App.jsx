import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

import PrivateEquity from "./pages/strategyPages/PrivateEquity";
import DirectLending from "./pages/strategyPages/DirectLending";
import FundOfFunds from "./pages/strategyPages/FundOfFunds";
import FundFinancing from "./pages/strategyPages/FundFinancing";
import Portfolio from "./pages/Portfolio";
import Investors from "./pages/Investors";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar/Navbar";
import Equity from "./pages/Equity";
import Lending from "./pages/Lending";
import Finance from "./pages/Finance";
import Fund from "./pages/Fund";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* STRATEGY PAGES */}
        <Route
          path="/private-equity"
          element={<PrivateEquity />}
        />

        <Route
          path="/direct-lending"
          element={<DirectLending />}
        />

        <Route
          path="/fund-of-funds"
          element={<FundOfFunds />}
        />

        <Route
          path="/fund-financing"
          element={<FundFinancing />}
        />

        {/* OTHER PAGES */}
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/investors" element={<Investors />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/equity" element={<Equity />} />
        <Route path="/lending" element={<Lending />} />
        <Route path="/fund" element={<Fund />} />
        <Route path="/finance" element={<Finance />} />

        {/* FALLBACK */}
        <Route
          path="*"
          element={<Home />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;