import "../assets/styles/Marketplaces.css";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FaExternalLinkAlt } from "react-icons/fa";
import { useTranslation } from "react-i18next";

import AOS from "aos";
import "aos/dist/aos.css";

// Default rasmlar (keyin o‘zingiz almashtirasiz)
import img1 from "../assets/images/1.jpg";
import img2 from "../assets/images/2.jpg";
import img3 from "../assets/images/3.jpg";
import img4 from "../assets/images/4.jpg"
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
        image: img1,
        href: "https://www.wildberries.ru/catalog/843585456/detail.aspx?targetUrl=GP", // ✅ WB link 1 (real link qo‘ying)
      },
      {
        id: 2,
        nameKey: "product_karakul_shuba",
        image: img2,
        href: "https://www.wildberries.ru/catalog/843587388/detail.aspx?targetUrl=GP", // ✅ WB link 2
      },
      {
        id: 3,
        nameKey: "product_karakul_pesets",
        image: img3,
        href: "https://www.wildberries.ru/catalog/843588673/detail.aspx?targetUrl=GP", // ✅ WB real link (siz bergan)
      },
      {
        id: 4,
        nameKey: "product_karakul_pesets",
        image: img4,
        href: "https://www.wildberries.ru/catalog/843590426/detail.aspx?targetUrl=GP", // ✅ WB real link (siz bergan)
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
        image: img1,
        href: "https://uz.ozon.com/product/zhilet-uteplennyy-1-3548724177/?oos_search=false", // ✅ OZON link 1
      },
      {
        id: 2,
        nameKey: "product_karakul_shuba",
        image: img2,
        href: "https://uz.ozon.com/product/zhilet-uteplennyy-1-3548735186/?oos_search=false", // ✅ OZON real link (siz bergan)
      },
      {
        id: 3,
        nameKey: "product_karakul_pesets",
        image: img3,
        href: "https://uz.ozon.com/product/zhilet-uteplennyy-1-3548738278/?oos_search=false", // ✅ OZON link 3
      },
      {
        id: 4,
        nameKey: "product_karakul_pesets",
        image: img4,
        href: "https://uz.ozon.com/product/palto-1-3548750261/?oos_search=false", // ✅ OZON link 4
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
        image: img1,
        href: "https://market.yandex.uz/card/elegantnyye-zhenskiye-modeli-iz-naturalnogo-karakulya--eto-sochetaniye-premialnogo-kachestva/5189154706?businessId=216503443&showOriginalKmEmptyOffer=1&ogV=-12", // ✅ YM link 1
      },
      {
        id: 2,
        nameKey: "product_karakul_shuba",
        image:  img2,
        href: "https://market.yandex.uz/card/slug/5189153822?businessId=216503443&showOriginalKmEmptyOffer=1&_redirectCount=1", // ✅ YM real link (siz bergan)
      },
      {
        id: 3,
        nameKey: "product_karakul_pesets",
        image: img3,
        href: "https://market.yandex.uz/card/elegantnyye-zhenskiye-modeli-iz-naturalnogo-karakulya--eto-sochetaniye-premialnogo-kachestva/5189141341?businessId=216503443&showOriginalKmEmptyOffer=1&ogV=-12", // ✅ YM link 3
      },
      {
        id: 4,
        nameKey: "product_karakul_pesets",
        image: img4,
        href: "https://market.yandex.uz/card/elegantnyye-zhenskiye-modeli-iz-naturalnogo-karakulya--eto-sochetaniye-premialnogo-kachestva/5189172502?businessId=216503443&showOriginalKmEmptyOffer=1&ogV=-12", // ✅ YM link 3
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
        image: img1,
        href: "https://uzum.uz/uz/product/qorakol-moynali-jaket-2251618", // ✅ UZUM link 1
      },
      {
        id: 2,
        nameKey: "product_karakul_shuba",
        image: img2,
        href: "https://uzum.uz/uz/product/qorakol-shuba-pesets-2232546", // ✅ UZUM real link (siz bergan)
      },
      {
        id: 3,
        nameKey: "product_karakul_pesets",
        image: img3,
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
                    {/* <div className="sofMpD__name" >{t(p.nameKey)}</div> */}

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
