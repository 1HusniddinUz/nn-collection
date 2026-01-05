import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../assets/styles/About.css";
import grey from "../assets/images/grey.png";

export default function About() {
  const { t } = useTranslation();

  return (
    <main className="sofAbout" aria-label={t("about_aria")}>
      <section className="sofAbout__section">
        <div className="sofAbout__container sofAbout__grid">
          {/* LEFT: IMAGE */}
          <div className="sofAbout__imageWrap">
            <img
              className="sofAbout__image"
              src={grey}
              alt={t("about_img_alt")}
              loading="lazy"
            />
          </div>

          {/* RIGHT: TEXT */}
          <div className="sofAbout__content">
            <p className="sofAbout__eyebrow">{t("about_eyebrow")}</p>

            <h1 className="sofAbout__title">{t("about_title")}</h1>

            <p className="sofAbout__text">
              <b>{t("about_name_bold")}</b> {t("about_p1")}
            </p>

            <p className="sofAbout__text">{t("about_p2")}</p>

            <p className="sofAbout__text">
              {t("about_address_label")}{" "}
              <b>{t("about_address_value")}</b>. {t("about_p3")}
            </p>

            <Link className="sofAbout__btn" to="/contact">
              {t("about_cta")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
