import "../assets/styles/Marketplaces.css";
import { useEffect } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import uzum from "../assets/images/marketplaces-icon/uzummarket.png";
import wb from "../assets/images/marketplaces-icon/wb.png";
import ozon from "../assets/images/marketplaces-icon/ozon.png";
import yandex from "../assets/images/marketplaces-icon/yandexmarket.png";

import AOS from "aos";
import "aos/dist/aos.css";

export default function Marketplaces() {
  const { t } = useTranslation();

  const marketplaces = [
    {
      id: "wb",
      name: "WILDBERRIES",
      noteKey: "mp_note_wb",
      href: "https://www.wildberries.ru/catalog/725229193/detail.aspx?targetUrl=GP",
      tint: "rgba(167, 122, 92, 0.58)",
      tintSoft: "rgba(167, 122, 92, 0.18)",
      image: wb,
    },
    {
      id: "ozon",
      name: "OZON",
      noteKey: "mp_note_ozon",
      href: "https://www.ozon.ru/product/shuba-naturalnaya-1-3280944215/?oos_search=false",
      tint: "rgba(58, 80, 140, 0.55)",
      tintSoft: "rgba(58, 80, 140, 0.18)",
      image: ozon,
    },
    {
      id: "yandex",
      name: "YANDEX MARKET",
      noteKey: "mp_note_yandex",
      href: "https://market.yandex.uz/card/slug/4915569083?businessId=216503443&showOriginalKmEmptyOffer=1&_redirectCount=1",
      tint: "rgba(32, 28, 26, 0.55)",
      tintSoft: "rgba(32, 28, 26, 0.18)",
      image: yandex,
    },
    {
      id: "uzum",
      name: "UZUM MARKET",
      noteKey: "mp_note_uzum",
      href: "https://uzum.uz/uz/product/qorakol-shuba-pesets-2232546",
      tint: "rgba(126, 68, 132, 0.55)",
      tintSoft: "rgba(126, 68, 132, 0.18)",
      image: uzum,
    },
  ];

  function MarketplaceCard({ item }) {
    useEffect(() => {
      AOS.init({
        duration: 500,
        easing: "ease-out-cubic",
        once: true,
        offset: 20,
      });
    }, []);
    return (
      <article
        className="sofMpCard"
        style={{
          "--mp-strong": item.tint,
          "--mp-soft": item.tintSoft,
        }}
        aria-label={`${item.name} marketplace card`}
      >
        <div className="sofMpCard__top">
          <div className="sofMpCard__logo" aria-hidden="true">
            <img src={item.image} alt={item.name} />
          </div>

          <div className="sofMpCard__head">
            <div className="sofMpCard__name">{item.name}</div>
            <div className="sofMpCard__note">{t(item.noteKey)}</div>
          </div>
        </div>

        <div className="sofMpCard__bottom">
          {/* ✅ ichki sahifaga o‘tadi: /marketplaces/ozon va h.k. */}
          <Link className="sofMpCard__btn" to={`/marketplaces/${item.id}`}>
            {t("mp_btn_open")} <FaExternalLinkAlt />
          </Link>

          {/* meta: endi bu "newtab" emas — ichki route */}
          <div className="sofMpCard__meta">{t("mp_meta_local")}</div>
        </div>

        <div className="sofMpCard__overlay" aria-hidden="true" />
      </article>
    );
  }

  return (
    <main className="sofMp" aria-label={t("mp_aria")}>
      {/* HERO */}
      <section className="sofMp__hero">
        <div className="sofMp__container sofMp__heroGrid">
          <h1
            className="sofMp__title"
            data-aos="fade-right"
            data-aos-delay="400"
          >
            {t("mp_title")}
          </h1>

          <p className="sofMp__text" data-aos="fade-right" data-aos-delay="500">
            <b>SOF KARAKUL</b> {t("mp_hero_text")}
          </p>
        </div>
      </section>

      {/* GRID */}
      <section className="sofMp__body">
        <div className="sofMp__container">
          <div className="sofMp__grid" data-aos="fade-up" data-aos-delay="500">
            {marketplaces.map((m) => (
              <MarketplaceCard key={m.id} item={m} />
            ))}
          </div>

          {/* Bottom mini-note */}
          <div className="sofMp__foot">
            <div className="sofMp__footLine" />
            <p
              className="sofMp__footText"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              {t("mp_foot_text")}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
