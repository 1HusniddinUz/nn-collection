import { useMemo, useState } from "react";
import "../assets/styles/Products.css";

function svgPlaceholder({ title = "SOF KARAKUL", a = "#caa07b", b = "#3a2e27" }) {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${a}"/>
        <stop offset="1" stop-color="${b}"/>
      </linearGradient>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
        <feComponentTransfer>
          <feFuncA type="table" tableValues="0 0.18"/>
        </feComponentTransfer>
      </filter>
    </defs>
    <rect width="1200" height="900" fill="url(#g)"/>
    <rect width="1200" height="900" filter="url(#grain)" opacity="0.35"/>
    <rect x="70" y="70" width="1060" height="760" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)"/>
    <text x="90" y="155" fill="rgba(255,255,255,0.9)" font-size="44" font-family="Arial, sans-serif" letter-spacing="2">
      ${title}
    </text>
    <text x="90" y="210" fill="rgba(255,255,255,0.75)" font-size="20" font-family="Arial, sans-serif">
      Premium karakul wear • Placeholder image
    </text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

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

    let r = 0, g = 0, b = 0, count = 0;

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
    const rr = soften(r), gg = soften(g), bb = soften(b);

    const overlayStrong = `rgba(${rr}, ${gg}, ${bb}, 0.58)`;
    const overlaySoft = `rgba(${rr}, ${gg}, ${bb}, 0.18)`;

    // Text kontrast (luminance)
    const lum = (0.2126 * rr + 0.7152 * gg + 0.0722 * bb) / 255;
    const fg = lum < 0.62 ? "rgba(255,255,255,0.92)" : "rgba(22,18,16,0.92)";
    const fgMuted = lum < 0.62 ? "rgba(255,255,255,0.72)" : "rgba(22,18,16,0.62)";

    return { overlayStrong, overlaySoft, fg, fgMuted };
  } catch {
    return null;
  }
}

function ProductCard({ item }) {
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
      aria-label={`${item.name}, ${item.price}`}
    >
      <img
        className="sofProductCard__img"
        src={item.image}
        alt={item.name}
        loading="lazy"
        onLoad={onImgLoad}
      />

      {/* Hover overlay */}
      <div className="sofProductCard__overlay" aria-hidden="true">
        <div className="sofProductCard__plus">+</div>

        <div className="sofProductCard__meta">
          <div className="sofProductCard__name">{item.name}</div>
          <div className="sofProductCard__price">{item.price}</div>
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  const items = useMemo(() => {
    return [
      {
        id: 1,
        slot: "slot-a",
        name: "Karakul shuba",
        price: "Narxi: so‘rov asosida",
        image: svgPlaceholder({ a: "#caa07b", b: "#2d2621" }),
        overlayStrong: "rgba(202,160,123,0.58)",
        overlaySoft: "rgba(202,160,123,0.18)",
      },
      {
        id: 2,
        slot: "slot-b",
        name: "Karakul nimcha",
        price: "Narxi: so‘rov asosida",
        image: svgPlaceholder({ a: "#a78162", b: "#1f1b18" }),
        overlayStrong: "rgba(167,129,98,0.58)",
        overlaySoft: "rgba(167,129,98,0.18)",
      },
      {
        id: 3,
        slot: "slot-c",
        name: "Bosh kiyim (telpak)",
        price: "Narxi: so‘rov asosida",
        image: svgPlaceholder({ a: "#b58b6b", b: "#3b2e26" }),
        overlayStrong: "rgba(181,139,107,0.58)",
        overlaySoft: "rgba(181,139,107,0.18)",
      },
      {
        id: 4,
        slot: "slot-d",
        name: "Nimcha — klassik",
        price: "Narxi: so‘rov asosida",
        image: svgPlaceholder({ a: "#7f6a5d", b: "#201b17" }),
        overlayStrong: "rgba(127,106,93,0.58)",
        overlaySoft: "rgba(127,106,93,0.18)",
      },
      {
        id: 5,
        slot: "slot-e",
        name: "Shuba — premium",
        price: "Narxi: so‘rov asosida",
        image: svgPlaceholder({ a: "#c7b39d", b: "#3a2e27" }),
        overlayStrong: "rgba(199,179,157,0.58)",
        overlaySoft: "rgba(199,179,157,0.18)",
      },
      {
        id: 6,
        slot: "slot-f",
        name: "Bosh kiyim — variant",
        price: "Narxi: so‘rov asosida",
        image: svgPlaceholder({ a: "#a18a7a", b: "#241f1b" }),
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
            <h1 className="sofProducts__title">Products</h1>
            <p className="sofProducts__sub">
              Karakul terisidan shuba, nimcha va bosh kiyimlar. Model va narx bo‘yicha
              aniqlik uchun bog‘laning.
            </p>
          </div>

          <div className="sofProducts__grid">
            {items.map((it) => (
              <ProductCard key={it.id} item={it} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
