import { useMemo, useState } from "react";
import { FaInstagram, FaFacebookF, FaTelegramPlane } from "react-icons/fa";
import "../assets/styles/Contact.css";

const TO_EMAIL = "nigoraadgarova872@gmail.com";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", text: "" });

  const emailOk = useMemo(() => /\S+@\S+\.\S+/.test(form.email.trim()), [form.email]);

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
        text: "Iltimos, barcha maydonlarni to‘g‘ri to‘ldiring (xabar kamida 10 ta belgi).",
      });
      return;
    }

    const subject = `SOF KARAKUL — Contact so'rovi (${form.firstName} ${form.lastName})`;

    const body =
      `Yangi so'rov (SOF KARAKUL)\n\n` +
      `Ism: ${form.firstName}\n` +
      `Familiya: ${form.lastName}\n` +
      `Email: ${form.email}\n\n` +
      `Xabar:\n${form.message}\n`;

    const mailto = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Email client ochiladi (Gmail web default bo‘lsa ham ishlashi mumkin)
    window.location.href = mailto;

    setStatus({
      type: "success",
      text: "Email oynasi ochildi. Yuborishni tasdiqlasangiz, so‘rov borib tushadi.",
    });

    setForm(initialForm);
  };

  return (
    <main className="sofContact" aria-label="SOF KARAKUL contact page">
      {/* HERO */}
      <section className="sofContact__hero">
        <div className="sofContact__container sofContact__heroGrid">
          <h1 className="sofContact__heroTitle">Buyurtmalar uchun ochiqmiz.</h1>

          <p className="sofContact__heroText">
            <strong>SOF KARAKUL</strong> — karakul terisidan <b>shuba</b> va <b>nimcha</b> tikish.
            Model, o‘lcham, rang va muddatni yozing — biz Sizga “premium service” bilan qaytamiz.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="sofContact__body">
        <div className="sofContact__container sofContact__bodyGrid">
          <div className="sofContact__left">
            <h2 className="sofContact__title">Bog‘lanish</h2>
            <p className="sofContact__subtitle">
              Narx, o‘lcham, tikuv muddati, yetkazib berish — hammasi bo‘yicha yozavering.
              Biz tezda siz bilan bog‘lanamiz .
            </p>

            {/* SOCIALS */}
            <div className="sofContact__social">
              <a
                className="sofContact__socialBtn"
                href="https://www.facebook.com/share/1FMfEndrBk/"
                target="_blank"
                rel="noreferrer"
                aria-label="SOF KARAKUL Facebook"
                title="Facebook"
              >
                <FaFacebookF />
              </a>

              <a
                className="sofContact__socialBtn"
                href="https://www.instagram.com/nigorayadgarova99"
                target="_blank"
                rel="noreferrer"
                aria-label="SOF KARAKUL Instagram"
                title="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                className="sofContact__socialBtn"
                href="https://t.me/nigora_1829"
                target="_blank"
                rel="noreferrer"
                aria-label="SOF KARAKUL Telegram"
                title="Telegram"
              >
                <FaTelegramPlane />
              </a>
            </div>

            <p className="sofContact__socialHint">
              Ijtimoiy tarmoqlarda ham bemalol yozishingiz mumkin.
            </p>
          </div>

          <div className="sofContact__right">
            <form className="sofContact__form" onSubmit={onSubmit} noValidate>
              <div className="sofContact__row">
                <div className="sofContact__field">
                  <label className="sofContact__label" htmlFor="firstName">
                    Ism <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="Ism"
                    value={form.firstName}
                    onChange={onChange}
                    required
                    className="sofContact__input"
                  />
                </div>

                <div className="sofContact__field">
                  <label className="sofContact__label" htmlFor="lastName">
                    Familiya <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Familiya"
                    value={form.lastName}
                    onChange={onChange}
                    required
                    className="sofContact__input"
                  />
                </div>
              </div>

              <div className="sofContact__field">
                <label className="sofContact__label" htmlFor="email">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="example@gmail.com"
                  value={form.email}
                  onChange={onChange}
                  required
                  className="sofContact__input"
                />
              </div>

              <div className="sofContact__field">
                <label className="sofContact__label" htmlFor="message">
                  Xabar <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Masalan: Nimcha modeli, o‘lcham, rang, yetkazish manzili..."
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

              <button className="sofContact__btn" type="submit">
                Yuborish
              </button>

              <p className="sofContact__hint">
                * Eslatma: “Yuborish” bosilganda email ilovangiz ochiladi — so‘ng “Send”ni u yerda tasdiqlaysiz.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
