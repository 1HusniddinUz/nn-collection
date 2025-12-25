import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../assets/styles/Home.css";
import Allimage from "../assets/images/shuba-nimcha.png"
import bgShuba from "../assets/images/shubalar.png"
import bgNimcha from "../assets/images/nimchalar.png"
export default function Home() {
  useEffect(() => {
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const isSmall = window.matchMedia?.("(max-width: 820px)")?.matches;

    // Mobile/reduce motion bo'lsa: parallaxni o'chiramiz (UX + performance)
    if (reduceMotion || isSmall) return;

    const sections = Array.from(document.querySelectorAll(".sofParallax"));
    if (!sections.length) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        const speed = Number(el.dataset.speed || 0.25);
        // rect.top: viewportga nisbatan, shuni speed bilan yumshoq offset qilamiz
        const offset = Math.round(-rect.top * speed);
        el.style.setProperty("--parallax", `${offset}px`);
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);


  return (
    <main className="sofHome" aria-label="SOF KARAKUL home page">
      {/* 1) GENERAL */}
      <section
        className="sofParallax sofParallax--all"
        data-speed="0.22"
        style={{ "--bg": `url(${Allimage})` }}
        aria-label="Umumiy kolleksiya — shuba va nimcha"
      >
        <div className="sofParallax__veil" />

        <div className="sofParallax__container">
          <div className="sofParallax__content">
            <p className="sofParallax__tag">SOF KARAKUL</p>

            <h1 className="sofParallax__big">
              Shubalar <span className="sofParallax__amp">&</span> Nimchalar
            </h1>

            <p className="sofParallax__text">
              Qorako‘l terisidan tikiladigan shuba va nimchalar — nafis ko‘rinish,
              aniq tikuv va ehtiyotkor yondashuv. Buyurtma bo‘yicha model va o‘lcham
              kelishilgan holda tayyorlanadi.
            </p>

            <div className="sofParallax__actions">
              <NavLink className="sofBtn sofBtn--primary" to="/products">
                Products
              </NavLink>
              <NavLink className="sofBtn sofBtn--ghost" to="/contact">
                Contact
              </NavLink>
            </div>
          </div>
        </div>

        <div className="sofParallax__scrollHint" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* 2) SHUBALAR */}
      <section
        className="sofParallax sofParallax--shuba"
        data-speed="0.28"
        style={{ "--bg": `url(${bgShuba})` }}
        aria-label="Shubalar bo‘limi"
      >
        <div className="sofParallax__veil" />

        <div className="sofParallax__container">
          <div className="sofParallax__content">
            <p className="sofParallax__tag">Collection</p>

            <h2 className="sofParallax__big sofParallax__big--thin">Shubalar</h2>

            <p className="sofParallax__text">
              Klassik va zamonaviy modeldagi shubalar. Material tanlovi, fason,
              o‘lcham va yakuniy ko‘rinish bo‘yicha individual yondashuv.
            </p>

            <div className="sofParallax__actions">
              <NavLink className="sofBtn sofBtn--primary" to="/products">
                View products
              </NavLink>
              <NavLink className="sofBtn sofBtn--ghost" to="/marketplaces">
                Marketplaces
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* 3) NIMCHALAR */}
      <section
        className="sofParallax sofParallax--nimcha"
        data-speed="0.30"
        style={{ "--bg": `url(${bgNimcha})` }}
        aria-label="Nimchalar bo‘limi"
      >
        <div className="sofParallax__veil" />

        <div className="sofParallax__container">
          <div className="sofParallax__content">
            <p className="sofParallax__tag">Collection</p>

            <h2 className="sofParallax__big sofParallax__big--thin">Nimchalar</h2>

            <p className="sofParallax__text">
              Yengil va qulay nimchalar: kundalik va marosim uslubi uchun mos.
              Buyurtma bo‘yicha rang va detal tanlovi mumkin.
            </p>

            <div className="sofParallax__actions">
              <NavLink className="sofBtn sofBtn--primary" to="/products">
                View products
              </NavLink>
              <NavLink className="sofBtn sofBtn--ghost" to="/contact">
                Order now
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
