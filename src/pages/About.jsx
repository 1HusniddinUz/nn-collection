import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../assets/styles/About.css";
import grey from "../assets/images/grey.png";

import AOS from "aos";
import "aos/dist/aos.css";

export default function About() {
  const { t } = useTranslation();

  useEffect(() => {
    AOS.init({
      duration: 500,
      easing: "ease-out-cubic",
      once: true,
      offset: 20,
    });
  }, []);
  return (
    <main className="sofAbout" aria-label={t("about_aria")}>
      <section className="sofAbout__section">
        <div className="sofAbout__container sofAbout__grid">
          {/* LEFT: IMAGE */}
          <div
            className="sofAbout__imageWrap"
            data-aos="fade-right"
            data-aos-delay="500"
          >
            <img
              className="sofAbout__image"
              src={grey}
              alt={t("about_img_alt")}
              loading="lazy"
            />
          </div>

          {/* RIGHT: TEXT */}
          <div className="sofAbout__content">
            <p
              className="sofAbout__eyebrow"
              data-aos="fade-left"
              data-aos-delay="300"
            >
              {t("about_eyebrow")}
            </p>

            <h1
              className="sofAbout__title"
              data-aos="fade-left"
              data-aos-delay="400"
            >
              {t("about_title")}
            </h1>

            <p
              className="sofAbout__text"
              data-aos="fade-left"
              data-aos-delay="500"
            >
              <b>{t("about_name_bold")}</b> {t("about_p1")}
            </p>

            <p
              className="sofAbout__text"
              data-aos="fade-left"
              data-aos-delay="600"
            >
              {t("about_p2")}
            </p>

            <p
              className="sofAbout__text"
              data-aos="fade-left"
              data-aos-delay="700"
            >
              {t("about_address_label")} <b>{t("about_address_value")}</b>.{" "}
              {t("about_p3")}
            </p>

            <Link
              className="sofAbout__btn"
              to="/contact"
              data-aos="fade-left"
              data-aos-delay="800"
            >
              {t("about_cta")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
