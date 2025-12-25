import "../assets/styles/Marketplaces.css";
import { FaExternalLinkAlt } from "react-icons/fa";

const marketplaces = [
  {
    id: "wb",
    name: "WILDBERRIES",
    note: "Assortiment va buyurtmalar — Wildberries platformasida.",
    href: "https://www.wildberries.ru/catalog/725229193/detail.aspx?targetUrl=GP",
    tint: "rgba(167, 122, 92, 0.58)",
    tintSoft: "rgba(167, 122, 92, 0.18)",
    badge: "WB",
  },
  {
    id: "ozon",
    name: "OZON",
    note: "Tezkor ko‘rish va buyurtma — Ozon do‘kon sahifasida.",
    href: "https://www.ozon.ru/product/shuba-naturalnaya-1-3280944215/?oos_search=false",
    tint: "rgba(58, 80, 140, 0.55)",
    tintSoft: "rgba(58, 80, 140, 0.18)",
    badge: "OZ",
  },
  {
    id: "yandex",
    name: "YANDEX MARKET",
    note: "Yandex Market orqali ko‘rish, taqqoslash va buyurtma.",
    href: "https://market.yandex.uz/card/slug/4915569083?businessId=216503443&showOriginalKmEmptyOffer=1&_redirectCount=1",
    tint: "rgba(32, 28, 26, 0.55)",
    tintSoft: "rgba(32, 28, 26, 0.18)",
    badge: "YM",
  },
  {
    id: "uzum",
    name: "UZUM MARKET",
    note: "Uzum Market orqali qulay buyurtma va yetkazib berish.",
    href: "https://uzum.uz/uz/product/qorakol-shuba-pesets-2232546",
    tint: "rgba(126, 68, 132, 0.55)",
    tintSoft: "rgba(126, 68, 132, 0.18)",
    badge: "UZ",
  },
];

function MarketplaceCard({ item }) {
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
          <span>{item.badge}</span>
        </div>

        <div className="sofMpCard__head">
          <div className="sofMpCard__name">{item.name}</div>
          <div className="sofMpCard__note">{item.note}</div>
        </div>
      </div>

      <div className="sofMpCard__bottom">
        <a
          className="sofMpCard__btn"
          href={item.href}
          target="_blank"
          rel="noreferrer"
        >
          View product <FaExternalLinkAlt />
        </a>

        <div className="sofMpCard__meta">
          Link yangi oynada ochiladi
        </div>
      </div>

      <div className="sofMpCard__overlay" aria-hidden="true" />
    </article>
  );
}

export default function Marketplaces() {
  return (
    <main className="sofMp" aria-label="SOF KARAKUL marketplaces">
      {/* HERO */}
      <section className="sofMp__hero">
        <div className="sofMp__container sofMp__heroGrid">
          <h1 className="sofMp__title">Marketplaces</h1>

          <p className="sofMp__text">
            <b>SOF KARAKUL</b> mahsulotlarini quyidagi marketpleyslarda ham topishingiz mumkin.
            Har bir platforma bo‘yicha mahsulot sahifasiga bevosita o‘tish uchun “View product”
            tugmasidan foydalaning.
          </p>
        </div>
      </section>

      {/* GRID */}
      <section className="sofMp__body">
        <div className="sofMp__container">
          <div className="sofMp__grid">
            {marketplaces.map((m) => (
              <MarketplaceCard key={m.id} item={m} />
            ))}
          </div>

          {/* Bottom mini-note */}
          <div className="sofMp__foot">
            <div className="sofMp__footLine" />
            <p className="sofMp__footText">
              Agar platformada mavjudlik yoki o‘lcham bo‘yicha savol bo‘lsa — <b>Contact</b> sahifasi orqali
              yozing. Tezkor javob beramiz.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
