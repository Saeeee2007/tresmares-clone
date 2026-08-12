import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

import PrivateEquity from "./pages/strategyPages/PrivateEquity";
import DirectLending from "./pages/strategyPages/DirectLending";
import FundOfFunds from "./pages/strategyPages/FundOfFunds";
import FundFinancing from "./pages/strategyPages/FundFinancing";

function App() {
  return (
    <BrowserRouter>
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