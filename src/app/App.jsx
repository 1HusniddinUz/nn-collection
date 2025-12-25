import "./App.css";
import { Routes, Route } from "react-router-dom";
import Header from "../components/layout/Header";

// Pages (yo‘llarni o‘zingizning struktura bo‘yicha moslang)
import Home from "../pages/Home.jsx";
import Products from "../pages/Products.jsx";
import About from "../pages/About.jsx";
import Contact from "../pages/Contact.jsx";
import Marketplaces from "../pages/Marketplaces.jsx";
import Footer from "../components/layout/Footer.jsx";
function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/marketplaces" element={<Marketplaces />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
