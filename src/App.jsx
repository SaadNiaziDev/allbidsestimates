import { HashRouter, Route, Routes } from "react-router-dom"

import AboutPage from "./pages/AboutPage"
import ContactPage from "./pages/ContactPage"
import GuideDetailPage from "./pages/GuideDetailPage"
import GuidesPage from "./pages/GuidesPage"
import HomePage from "./pages/HomePage"
import ServicesPage from "./pages/ServicesPage"
import TradeDetailPage from "./pages/TradeDetailPage"
import TradesPage from "./pages/TradesPage"

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/trades" element={<TradesPage />} />
        <Route path="/trades/:slug" element={<TradeDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/guides" element={<GuidesPage />} />
        <Route path="/guides/:slug" element={<GuideDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </HashRouter>
  )
}

export default App
