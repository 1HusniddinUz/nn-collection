import { useMemo, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "../assets/styles/Products.css";

import shuba from "../assets/images/qora.png";
import norka from "../assets/images/norka.png";
import grey from "../assets/images/grey.png";
import brown from "../assets/images/brown.png";
import grey1 from "../assets/images/grey1.png";
import orange from "../assets/images/orange.png";

import AOS from "aos";
import "aos/dist/aos.css";

// Local (same-origin) rasm bo'lsa: canvas orqali average color ishlaydi.
// Cross-origin rasm bo'lsa: fallback rang ishlatiladi.
function getAverageColorFromImage(imgEl, sample = 28) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  canvas.width = sample;
  canvas.height = sample;

  try {
    ctx.drawImage(imgEl, 0, 0, sample, sample);
    const { data } = ctx.getImageData(0, 0, sample, sample);

    let r = 0,
      g = 0,
      b = 0,
      count = 0;

    for (let i = 0; i < data.length; i += 4) {
      const alpha = data[i + 3];
      if (alpha < 40) continue;
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      count++;
    }
    if (!count) return null;

    r = Math.round(r / count);
    g = Math.round(g / count);
    b = Math.round(b / count);

    // Overlay ko‘rinishi yumshoq bo‘lsin (premium)
    const soften = (x) => Math.round((x + 255) / 2); // lighten a bit
    const rr = soften(r),
      gg = soften(g),
      bb = soften(b);

    const overlayStrong = `rgba(${rr}, ${gg}, ${bb}, 0.58)`;
    const overlaySoft = `rgba(${rr}, ${gg}, ${bb}, 0.18)`;

    // Text kontrast (luminance)
    const lum = (0.2126 * rr + 0.7152 * gg + 0.0722 * bb) / 255;
    const fg = lum < 0.62 ? "rgba(255,255,255,0.92)" : "rgba(22,18,16,0.92)";
    const fgMuted =
      lum < 0.62 ? "rgba(255,255,255,0.72)" : "rgba(22,18,16,0.62)";

    return { overlayStrong, overlaySoft, fg, fgMuted };
  } catch {
    return null;
  }
}

function ProductCard({ item, name, price }) {
  const [theme, setTheme] = useState({
    overlayStrong: item.overlayStrong,
    overlaySoft: item.overlaySoft,
    fg: "rgba(255,255,255,0.92)",
    fgMuted: "rgba(255,255,255,0.72)",
  });

  const onImgLoad = (e) => {
    const img = e.currentTarget;
    const avg = getAverageColorFromImage(img);
    if (avg) setTheme(avg);
  };

  return (
    <article
      className={`sofProductCard ${item.slot}`}
      style={{
        "--ov-strong": theme.overlayStrong,
        "--ov-soft": theme.overlaySoft,
        "--fg": theme.fg,
        "--fg-muted": theme.fgMuted,
      }}
      tabIndex={0}
      aria-label={`${name}, ${price}`}
    >
      <img
        className="sofProductCard__img"
        src={item.image}
        alt={name}
        loading="lazy"
        onLoad={onImgLoad}
      />

      {/* Hover overlay */}
      <div className="sofProductCard__overlay" aria-hidden="true">
        <div className="sofProductCard__plus">+</div>

        <div className="sofProductCard__meta">
          <div className="sofProductCard__name">{name}</div>
          <div className="sofProductCard__price">{price}</div>
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  const { t } = useTranslation();

  useEffect(() => {
    AOS.init({
      duration: 500,
      easing: "ease-out-cubic",
      once: true,
      offset: 20,
    });
  }, []);

  const items = useMemo(() => {
    return [
      {
        id: 1,
        slot: "slot-a",
        nameKey: "product_karakul_shuba",
        priceValue: "500$",
        image: shuba,
        overlayStrong: "rgba(202,160,123,0.58)",
        overlaySoft: "rgba(202,160,123,0.18)",
      },
      {
        id: 2,
        slot: "slot-b",
        nameKey: "product_karakul_pisesi",
        priceValue: "300$",
        image: norka,
        overlayStrong: "rgba(167,129,98,0.58)",
        overlaySoft: "rgba(167,129,98,0.18)",
      },
      {
        id: 3,
        slot: "slot-c",
        nameKey: "product_telpak",
        priceValue: "400$",
        image: grey,
        overlayStrong: "rgba(181,139,107,0.58)",
        overlaySoft: "rgba(181,139,107,0.18)",
      },
      {
        id: 4,
        slot: "slot-d",
        nameKey: "product_nimcha_karakul",
        priceValue: "400$",
        image: brown,
        overlayStrong: "rgba(127,106,93,0.58)",
        overlaySoft: "rgba(127,106,93,0.18)",
      },
      {
        id: 5,
        slot: "slot-e",
        nameKey: "product_yaktak_atlas",
        priceValue: "200 000 so‘m",
        image: grey1,
        overlayStrong: "rgba(199,179,157,0.58)",
        overlaySoft: "rgba(199,179,157,0.18)",
      },
      {
        id: 6,
        slot: "slot-f",
        nameKey: "product_chopon_anor_gulli",
        priceValue: "300 000 so‘m",
        image: orange,
        overlayStrong: "rgba(161,138,122,0.58)",
        overlaySoft: "rgba(161,138,122,0.18)",
      },
    ];
  }, []);

  return (
    <main className="sofProducts" aria-label="SOF KARAKUL products">
      <section className="sofProducts__wrap">
        <div className="sofProducts__container">
          <div className="sofProducts__head">
            <h1
              className="sofProducts__title"
              data-aos="fade-right"
              data-aos-delay="400"
            >
              {t("products_title")}
            </h1>
            <p
              className="sofProducts__sub"
              data-aos="fade-right"
              data-aos-delay="500"
            >
              {t("products_sub")}
            </p>
          </div>

          <div
            className="sofProducts__grid"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            {items.map((it) => {
              const name = t(it.nameKey);
              const price = `${t("price_label")} ${it.priceValue}`;
              return (
                <ProductCard key={it.id} item={it} name={name} price={price} />
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
