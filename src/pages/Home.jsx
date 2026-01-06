import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../assets/styles/Home.css";

import all from "../assets/images/shuba-nimcha.png";
import shuba from "../assets/images/shubalar.png";
import nimcha from "../assets/images/nimchalar.png";

import AOS from "aos";
import "aos/dist/aos.css";

export default function Home() {
  const { t } = useTranslation();

  useEffect(() => {
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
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

  useEffect(() => {
    AOS.init({
      duration: 500,
      easing: "ease-out-cubic",
      once: true,
      offset: 20,
    });
  }, []);

  const bgAll = all;
  const bgShuba = shuba;
  const bgNimcha = nimcha;

  return (
    <main className="sofHome" aria-label={t("home_aria")}>
      {/* 1) GENERAL */}
      <section
        className="sofParallax sofParallax--all"
        data-speed="0.22"
        style={{ "--bg": `url(${bgAll})` }}
        aria-label={t("home_all_section_aria")}
      >
        <div className="sofParallax__veil" />

        <div className="sofParallax__container">
          <div className="sofParallax__content">
            <p className="sofParallax__tag" data-aos="fade-right" data-aos-delay="300">{t("home_tag_brand")}</p>

            <h1 className="sofParallax__big" data-aos="fade-right" data-aos-delay="400">
              {t("home_all_title_left")}{" "}
              <span className="sofParallax__amp">&</span>{" "}
              {t("home_all_title_right")}
            </h1>

            <p className="sofParallax__text" data-aos="fade-right" data-aos-delay="500">{t("home_all_text")}</p>

            <div className="sofParallax__actions">
              <NavLink className="sofBtn sofBtn--primary" to="/products" data-aos="fade-right" data-aos-delay="700">
                {t("home_btn_products")}
              </NavLink>
              <NavLink className="sofBtn sofBtn--ghost" to="/contact" data-aos="fade-right" data-aos-delay="600">
                {t("home_btn_contact")}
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
        aria-label={t("home_shuba_section_aria")}
      >
        <div className="sofParallax__veil" />

        <div className="sofParallax__container">
          <div className="sofParallax__content" data-aos="fade-right" data-aos-delay="300">
            <p className="sofParallax__tag">{t("home_tag_collection")}</p>

            <h2 className="sofParallax__big sofParallax__big--thin" data-aos="fade-right" data-aos-delay="400">
              {t("shubalar")}
            </h2>

            <p className="sofParallax__text" data-aos="fade-right" data-aos-delay="500">{t("home_shuba_text")}</p>

            <div className="sofParallax__actions">
              <NavLink className="sofBtn sofBtn--primary" to="/products" data-aos="fade-right" data-aos-delay="700">
                {t("home_btn_view_products")}
              </NavLink>
              <NavLink className="sofBtn sofBtn--ghost" to="/marketplaces" data-aos="fade-right" data-aos-delay="600">
                {t("home_btn_marketplaces")}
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
        aria-label={t("home_nimcha_section_aria")}
      >
        <div className="sofParallax__veil" />

        <div className="sofParallax__container">
          <div className="sofParallax__content">
            <p className="sofParallax__tag" data-aos="fade-right" data-aos-delay="300">{t("home_tag_collection")}</p>

            <h2 className="sofParallax__big sofParallax__big--thin" data-aos="fade-right" data-aos-delay="300">
              {t("nimchalar")}
            </h2>

            <p className="sofParallax__text" data-aos="fade-right" data-aos-delay="500">{t("home_nimcha_text")}</p>

            <div className="sofParallax__actions">
              <NavLink className="sofBtn sofBtn--primary" to="/products" data-aos="fade-right" data-aos-delay="700">
                {t("home_btn_view_products")}
              </NavLink>
              <NavLink className="sofBtn sofBtn--ghost" to="/contact" data-aos="fade-right" data-aos-delay="600">
                {t("home_btn_order_now")}
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
