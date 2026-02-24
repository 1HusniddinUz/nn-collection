import { useMemo, useState, useEffect } from "react";
import { FaInstagram, FaTelegramPlane } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import "../assets/styles/Contact.css";

import AOS from "aos";
import "aos/dist/aos.css";

// Yangi kontakt ma'lumotlari
const BRAND_NAME = "NAZ NURA";
const PHONE_NUMBER = "+998900804496";
const PHONE_HREF = "tel:+998900804496";
const TELEGRAM_URL = "https://t.me/+998900804496";
const INSTAGRAM_URL = "https://instagram.com/naz_nura1";
const MAP_URL =
  "https://yandex.ru/navi?rtext=39.775982,64.444495~39.767553,64.431649&rtt=auto";
const ADDRESS_TEXT = "M.Tarobir, BUXORO O`ZBAKON 40 UY";

// Agar email ham o'zgarsa, shu yerda almashtiring:
const TO_EMAIL = "nigoraadgarova872@gmail.com";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
};

export default function Contact() {
  const { t } = useTranslation();

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", text: "" });

  const emailOk = useMemo(
    () => /\S+@\S+\.\S+/.test(form.email.trim()),
    [form.email]
  );

  const isValid = useMemo(() => {
    return (
      form.firstName.trim() &&
      form.lastName.trim() &&
      emailOk &&
      form.message.trim().length >= 10
    );
  }, [form.firstName, form.lastName, form.message, emailOk]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (status.text) setStatus({ type: "", text: "" });
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (!isValid) {
      setStatus({
        type: "error",
        text: t("contact_error_invalid"),
      });
      return;
    }

    const subject = t("contact_mail_subject", {
      firstName: form.firstName,
      lastName: form.lastName,
    });

    const body = t("contact_mail_body", {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      message: form.message,
    });

    const mailto = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;

    setStatus({
      type: "success",
      text: t("contact_success_opened"),
    });

    setForm(initialForm);
  };

  useEffect(() => {
    AOS.init({
      duration: 500,
      easing: "ease-out-cubic",
      once: true,
      offset: 20,
    });
  }, []);

  return (
    <main className="sofContact" aria-label={t("contact_aria")}>
      {/* HERO */}
      <section className="sofContact__hero">
        <div className="sofContact__container sofContact__heroGrid">
          <h1
            className="sofContact__heroTitle"
            data-aos="fade-right"
            data-aos-delay="500"
          >
            {t("contact_hero_title")}
          </h1>

          <p
            className="sofContact__heroText"
            data-aos="fade-left"
            data-aos-delay="500"
          >
            <strong>{BRAND_NAME}</strong> — {t("contact_hero_text")}
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="sofContact__body">
        <div className="sofContact__container sofContact__bodyGrid">
          <div className="sofContact__left">
            <h2
              className="sofContact__title"
              data-aos="fade-right"
              data-aos-delay="800"
            >
              {t("contact_title")}
            </h2>

            <p
              className="sofContact__subtitle"
              data-aos="fade-right"
              data-aos-delay="900"
            >
              {t("contact_subtitle")}
            </p>

            {/* CONTACT INFO */}
            <div data-aos="fade-right" data-aos-delay="950">
              <p className="sofContact__socialHint" style={{ marginBottom: 8 }}>
                <strong>Telefon:</strong>{" "}
                <a href={PHONE_HREF} target="_self" rel="noreferrer">
                  {PHONE_NUMBER}
                </a>
              </p>

              <p className="sofContact__socialHint" style={{ marginBottom: 8 }}>
                <strong>Manzil:</strong> {ADDRESS_TEXT}
              </p>

              <p className="sofContact__socialHint" style={{ marginBottom: 16 }}>
                <a href={MAP_URL} target="_blank" rel="noreferrer">
                  📍 Xaritada ko‘rish (Yandex Navigator)
                </a>
              </p>
            </div>

            {/* SOCIALS */}
            <div className="sofContact__social">
              <a
                className="sofContact__socialBtn"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={`${BRAND_NAME} Instagram`}
                title="Instagram"
                data-aos="fade-right"
                data-aos-delay="1000"
              >
                <FaInstagram />
              </a>

              <a
                className="sofContact__socialBtn"
                href={TELEGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={`${BRAND_NAME} Telegram`}
                title="Telegram"
                data-aos="fade-right"
                data-aos-delay="1100"
              >
                <FaTelegramPlane />
              </a>
            </div>

            <p
              className="sofContact__socialHint"
              data-aos="fade-right"
              data-aos-delay="1200"
            >
              {t("contact_social_hint")}
            </p>
          </div>

          <div className="sofContact__right">
            <form className="sofContact__form" onSubmit={onSubmit} noValidate>
              <div className="sofContact__row">
                <div
                  className="sofContact__field"
                  data-aos="fade-left"
                  data-aos-delay="500"
                >
                  <label className="sofContact__label" htmlFor="firstName">
                    {t("contact_firstname")} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    placeholder={t("contact_firstname_ph")}
                    value={form.firstName}
                    onChange={onChange}
                    required
                    className="sofContact__input"
                  />
                </div>

                <div
                  className="sofContact__field"
                  data-aos="fade-left"
                  data-aos-delay="700"
                >
                  <label className="sofContact__label" htmlFor="lastName">
                    {t("contact_lastname")} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    placeholder={t("contact_lastname_ph")}
                    value={form.lastName}
                    onChange={onChange}
                    required
                    className="sofContact__input"
                  />
                </div>
              </div>

              <div
                className="sofContact__field"
                data-aos="fade-left"
                data-aos-delay="900"
              >
                <label className="sofContact__label" htmlFor="email">
                  {t("contact_email")} <span aria-hidden="true">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={t("contact_email_ph")}
                  value={form.email}
                  onChange={onChange}
                  required
                  className="sofContact__input"
                />
              </div>

              <div
                className="sofContact__field"
                data-aos="fade-left"
                data-aos-delay="1000"
              >
                <label className="sofContact__label" htmlFor="message">
                  {t("contact_message")} <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder={t("contact_message_ph")}
                  value={form.message}
                  onChange={onChange}
                  required
                  className="sofContact__textarea"
                  rows={8}
                />
              </div>

              {status.text ? (
                <p
                  className={`sofContact__status sofContact__status--${status.type}`}
                  role="status"
                  aria-live="polite"
                >
                  {status.text}
                </p>
              ) : null}

              <button
                className="sofContact__btn"
                type="submit"
                data-aos="fade-left"
                data-aos-delay="1200"
              >
                {t("contact_btn_send")}
              </button>

              <p
                className="sofContact__hint"
                data-aos="fade-left"
                data-aos-delay="1400"
              >
                {t("contact_hint")}
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}