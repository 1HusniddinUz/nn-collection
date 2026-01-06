import { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiPlus, FiMinus } from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaTelegramPlane } from "react-icons/fa";
import "../../assets/styles/Navbar.css";
import { useTranslation } from "react-i18next";

import AOS from "aos";
import "aos/dist/aos.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const location = useLocation();

  const { t, i18n } = useTranslation();

  const navClass = ({ isActive }) =>
    isActive ? "sofNav__link is-active" : "sofNav__link";

  const leftOverlayItems = useMemo(() => ["Shubalar", "Nimchalar"], []);

  // Menu ochilganda scroll lock + route o‘zgarsa yopish
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  useEffect(() => {
    setOpen(false);
    setWorkOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // Esc bosilsa yopish
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 500,
      easing: "ease-out-cubic",
      once: true,
      offset: 20,
    });
  }, []);
  // Left panel uchun placeholder bg (keyin o‘zingiz almashtirasiz)
  const drawerBg =
    "https://images.unsplash.com/photo-1520975682031-a16bf99c3b6e?auto=format&fit=crop&w=2200&q=80";

  return (
    <>
      <header className="sofNav" role="banner">
        <div className="sofNav__container">
          <NavLink
            to="/"
            className="sofNav__brand"
            aria-label="SOF KARAKUL home"
            data-aos="fade-right"
            data-aos-delay="500"
          >
            SOF KARAKUL
          </NavLink>

          <div className="sofNav__right">
            {/* xohlasangiz select qoladi (minimal) */}
            <select
              id="select"
              className="sofNav__lang"
              onChange={(e) => i18n.changeLanguage(e.target.value)}
              defaultValue="uz"
              data-aos="fade-left"
              data-aos-delay="500"
            >
              <option value="uz">🇺🇿 O'zbek</option>
              <option value="ru">🇷🇺 Русский</option>
              <option value="en">🇬🇧 English</option>
              <option value="tr">🇹🇷 Türkçe</option>
              <option value="fr">🇫🇷 Français</option>
            </select>
            {/* Cart yo‘q. Faqat menu */}
            <button
              className="sofNav__iconBtn"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              data-aos="fade-left"
              data-aos-delay="900"
            >
              <FiMenu />
            </button>
          </div>
        </div>
      </header>

      {/* DRAWER */}
      <div className={`sofDrawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="sofDrawer__backdrop" onClick={() => setOpen(false)} />

        <div className="sofDrawer__panel" role="dialog" aria-modal="true">
          {/* LEFT VISUAL */}
          <div
            className="sofDrawer__left"
            style={{ backgroundImage: `url(${drawerBg})` }}
            aria-hidden="true"
          >
            <div className="sofDrawer__leftVeil" />
            <div className="sofDrawer__leftText">
              {leftOverlayItems.map((t) => (
                <div key={t} className="sofDrawer__leftLine">
                  {t}
                </div>
              ))}
            </div>
            <div className="sofDrawer__handle">@SOF KARAKUL</div>
          </div>

          {/* RIGHT MENU */}
          <div className="sofDrawer__right">
            <button
              className="sofDrawer__close"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <FiX />
            </button>

            <nav className="sofDrawer__nav" aria-label="Main menu">
              <NavLink to="/" className={navClass}>
                {t(`home`)}
              </NavLink>

              {/* WORK +  (Products + Marketplaces) */}
              <button
                type="button"
                className={`sofNav__link sofNav__linkBtn ${
                  workOpen ? "is-active" : ""
                }`}
                onClick={() => setWorkOpen((p) => !p)}
                aria-expanded={workOpen}
              >
                {t(`catalog`)}{" "}
                <span className="sofNav__plus">
                  {workOpen ? <FiMinus /> : <FiPlus />}
                </span>
              </button>

              <div className={`sofDrawer__sub ${workOpen ? "is-open" : ""}`}>
                <NavLink to="/products" className="sofDrawer__subLink">
                  {t(`products`)}
                </NavLink>
                <NavLink to="/marketplaces" className="sofDrawer__subLink">
                  {t(`marketplaces`)}
                </NavLink>
              </div>

              <NavLink to="/about" className={navClass}>
                {t(`about`)}
              </NavLink>

              <NavLink to="/contact" className={navClass}>
                {t(`contact`)}
              </NavLink>
            </nav>

            <div className="sofDrawer__footer">
              <div className="sofDrawer__social">
                <a
                  className="sofDrawer__socBtn"
                  href="https://www.facebook.com/share/1FMfEndrBk/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <FaFacebookF />
                </a>

                <a
                  className="sofDrawer__socBtn"
                  href="https://www.instagram.com/nigorayadgarova99"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>

                <a
                  className="sofDrawer__socBtn"
                  href="https://t.me/nigora_1829"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Telegram"
                >
                  <FaTelegramPlane />
                </a>
              </div>

              <div className="sofDrawer__mini">Minimal. Premium. No noise.</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
