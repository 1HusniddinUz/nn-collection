import "../assets/styles/Marketplaces.css";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FaExternalLinkAlt } from "react-icons/fa";
import { useTranslation } from "react-i18next";

import AOS from "aos";
import "aos/dist/aos.css";

// Default rasmlar (keyin o‘zingiz almashtirasiz)
import shuba from "../assets/images/qora.png";
import norka from "../assets/images/norka.png";
import brown from "../assets/images/brown.png";
import grey from "../assets/images/grey.png"
const MARKETPLACES_META = {
  wb: {
    id: "wb",
    name: "WILDBERRIES",
    tint: "rgba(167, 122, 92, 0.58)",
    tintSoft: "rgba(167, 122, 92, 0.18)",
    badge: "WB",
    products: [
      {
        id: 1,
        nameKey: "product_karakul_nimcha",
        image: brown,
        href: "https://www.wildberries.ru/catalog/725229193/detail.aspx?targetUrl=GP", // ✅ WB link 1 (real link qo‘ying)
      },
      {
        id: 2,
        nameKey: "product_karakul_shuba",
        image: shuba,
        href: "https://www.wildberries.ru/catalog/726593671/detail.aspx?targetUrl=GP", // ✅ WB link 2
      },
      {
        id: 3,
        nameKey: "product_karakul_pesets",
        image: grey,
        href: "https://www.wildberries.ru/catalog/742757532/detail.aspx?targetUrl=GP", // ✅ WB real link (siz bergan)
      },
    ],
  },

  ozon: {
    id: "ozon",
    name: "OZON",
    tint: "rgba(58, 80, 140, 0.55)",
    tintSoft: "rgba(58, 80, 140, 0.18)",
    badge: "OZ",
    products: [
      {
        id: 1,
        nameKey: "product_karakul_nimcha",
        image: brown,
        href: "https://uz.ozon.com/product/zhilet-mehovoy-1-3322622859/", // ✅ OZON link 1
      },
      {
        id: 2,
        nameKey: "product_karakul_shuba",
        image: shuba,
        href: "https://uz.ozon.com/product/shuba-naturalnaya-1-3280944215/", // ✅ OZON real link (siz bergan)
      },
      {
        id: 3,
        nameKey: "product_karakul_pesets",
        image: norka,
        href: "https://uzum.uz/uz/product/qorakol-shuba-ayollar-2258899", // ✅ OZON link 3
      },
    ],
  },

  yandex: {
    id: "yandex",
    name: "YANDEX MARKET",
    tint: "rgba(32, 28, 26, 0.55)",
    tintSoft: "rgba(32, 28, 26, 0.18)",
    badge: "YM",
    products: [
      {
        id: 1,
        nameKey: "product_karakul_nimcha",
        image: brown,
        href: "https://market.yandex.uz/card/zhaket-zhilet-iz-karakulya-zhenskiy-100-naturalnyy-razmer-5860/4915569083?do-waremd5=NSbfg3Von6jatDRSYO90Wg&businessId=216503443&ogV=-10", // ✅ YM link 1
      },
      {
        id: 2,
        nameKey: "product_karakul_shuba",
        image: shuba,
        href: "https://market.yandex.uz/card/shuba-iz-karakulya-s-vorotnikom-i-rukavami-iz-mekha-pestsa-zhenskaya-chernaya-razmer-48/4955540180?do-waremd5=sH23M1-JIz9JH5-POnheIw&businessId=216503443&ogV=-10", // ✅ YM real link (siz bergan)
      },
      {
        id: 3,
        nameKey: "product_karakul_pesets",
        image: norka,
        href: "https://market.yandex.uz/card/karakulevaya-zhenskaya-shuba-vorotnik-i-rukava-iz-pestsa-r46-sofkarakuluz/4963576486?do-waremd5=GujWsFhhli4F6TqqO61Jmg&businessId=216503443&ogV=-10", // ✅ YM link 3
      },
    ],
  },

  uzum: {
    id: "uzum",
    name: "UZUM MARKET",
    tint: "rgba(126, 68, 132, 0.55)",
    tintSoft: "rgba(126, 68, 132, 0.18)",
    badge: "UZ",
    products: [
      {
        id: 1,
        nameKey: "product_karakul_nimcha",
        image: brown,
        href: "https://uzum.uz/uz/product/qorakol-moynali-jaket-2251618", // ✅ UZUM link 1
      },
      {
        id: 2,
        nameKey: "product_karakul_shuba",
        image: shuba,
        href: "https://uzum.uz/uz/product/qorakol-shuba-pesets-2232546", // ✅ UZUM real link (siz bergan)
      },
      {
        id: 3,
        nameKey: "product_karakul_pesets",
        image: norka,
        href: "https://uzum.uz/uz/product/qorakol-shuba-ayollar-2258899", // ✅ UZUM link 3
      },
    ],
  },
};

export default function MarketplaceDetails({ presetId }) {
  const { t } = useTranslation();
  const params = useParams();

  const mpId = presetId || params.id;
  const meta = MARKETPLACES_META[mpId] || MARKETPLACES_META.ozon;

  const products = meta.products;

  useEffect(() => {
    AOS.init({
      duration: 500,
      easing: "ease-out-cubic",
      once: true,
      offset: 20,
    });
  }, []);

  return (
    <main className="sofMpD" aria-label={t("mpd_aria")}>
      {/* HERO */}
      <section className="sofMp__hero">
        <div className="sofMp__container sofMp__heroGrid">
          <div className="sofMpD__topRow">
            <Link className="sofMpD__back" to="/marketplaces" data-aos="fade-right" data-aos-delay="300">
              ← {t("mpd_back")}
            </Link>

            <div
              className="sofMpD__badge"
              style={{ "--mp-strong": meta.tint, "--mp-soft": meta.tintSoft }}
              aria-hidden="true"
              data-aos="fade-left" data-aos-delay="300"
            >
              {meta.badge}
            </div>
          </div>

          <h1 className="sofMp__title" data-aos="fade-left" data-aos-delay="500" >
            {t("mpd_title", { name: meta.name })}
          </h1>

          <p className="sofMp__text" data-aos="fade-right" data-aos-delay="500">{t("mpd_text", { name: meta.name })}</p>
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section className="sofMp__body">
        <div className="sofMp__container">
          <div className="sofMpD__grid" data-aos="fade-up" data-aos-delay="700" >
            {products.map((p) => {
              const disabled = !p.href || p.href === "#";

              return (
                <a
                  key={p.id}
                  className={`sofMpD__card ${disabled ? "is-disabled" : ""}`}
                  href={disabled ? undefined : p.href}
                  target={disabled ? undefined : "_blank"}
                  rel={disabled ? undefined : "noreferrer"}
                  style={{
                    "--mp-strong": meta.tint,
                    "--mp-soft": meta.tintSoft,
                  }}
                  aria-label={`${t(p.nameKey)} — ${t("mpd_btn_external")}`}
                  onClick={(e) => {
                    if (disabled) e.preventDefault();
                  }}
                >
                  <img
                    className="sofMpD__img"
                    src={p.image}
                    alt={t(p.nameKey)}
                    loading="lazy"
                  />

                  <div className="sofMpD__overlay" aria-hidden="true" />

                  <div className="sofMpD__meta" >
                    <div className="sofMpD__name" >{t(p.nameKey)}</div>

                    <div className="sofMpD__btn">
                      {t("mpd_btn_external")}{" "}
                      {!disabled ? <FaExternalLinkAlt /> : null}
                    </div>

                    <div className="sofMpD__hint">
                      {t("mp_meta_newtab")}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
