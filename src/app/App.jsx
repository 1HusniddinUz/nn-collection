import "./App.css";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "../components/layout/Header";

// Pages (yo‘llarni o‘zingizning struktura bo‘yicha moslang)
import Home from "../pages/Home.jsx";
import Products from "../pages/Products.jsx";
import About from "../pages/About.jsx";
import Contact from "../pages/Contact.jsx";
import Marketplaces from "../pages/Marketplaces.jsx";
import Footer from "../components/layout/Footer.jsx";

// i18n | MULTI LANG
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import translationsUz from "../locales/translationsUz.js";
import translationsEn from "../locales/translationsEn.js";
import translationsRu from "../locales/translationsRu.js";
import translationsFr from "../locales/translationsFr.js";
import translationsTr from "../locales/translationsTr.js";
import MarketplaceDetails from "../pages/MarketplaceDetails.jsx";
import Loader from "../components/ui/Loader.jsx";
function App() {
  i18n.use(initReactI18next).init({
    resources: {
      uz: { translation: translationsUz },
      tr: { translation: translationsTr },
      ru: { translation: translationsRu },
      fr: { translation: translationsFr },
      en: { translation: translationsEn },
    },
    lng: "uz",
    fallbackLng: "uz",
  });

  const [loading, setLoading] = useState(() => {
    return sessionStorage.getItem("sof_intro_seen") !== "1";
  });

  const handleDone = () => {
    sessionStorage.setItem("sof_intro_seen", "1");
    setLoading(false);
  };
  return (
    <>
      <Header />
      {loading && <Loader onDone={handleDone} minDuration={1100} />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/marketplaces" element={<Marketplaces />} />
        <Route path="/marketplaces/:id" element={<MarketplaceDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
