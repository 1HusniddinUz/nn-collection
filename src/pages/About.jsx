import { Link } from "react-router-dom";
import "../assets/styles/About.css";

export default function About() {
  // Vaqtinchalik, faoliyatga mos rasm (keyin o'zingiz local rasmga almashtirasiz)
  const aboutImg =
    "https://images.unsplash.com/photo-1520975682031-a16bf99c3b6e?auto=format&fit=crop&w=1400&q=80";

  return (
    <main className="sofAbout" aria-label="SOF KARAKUL haqida sahifa">
      <section className="sofAbout__section">
        <div className="sofAbout__container sofAbout__grid">
          {/* LEFT: IMAGE */}
          <div className="sofAbout__imageWrap">
            <img
              className="sofAbout__image"
              src={aboutImg}
              alt="SOF KARAKUL — tikuvchilik ustaxonasi muhiti"
              loading="lazy"
            />
          </div>

          {/* RIGHT: TEXT */}
          <div className="sofAbout__content">
            <p className="sofAbout__eyebrow">About</p>

            <h1 className="sofAbout__title">Hunarmand haqida</h1>

            <p className="sofAbout__text">
              <b>Yodgarova Nigora Shaydullayevna</b> — 1995-yildan buyon tikuvchilik
              yo‘nalishida faoliyat yuritib kelayotgan hunarmand. U qorako‘l terisidan
              bosh kiyimlar, shuningdek turli xil kiyimlarni tikishga ixtisoslashgan.
            </p>

            <p className="sofAbout__text">
              Faoliyat jarayonida buyurtmachining ehtiyoj va istaklariga mas’uliyat bilan
              yondashish, material sifati hamda tikuv aniqligiga ustuvor e’tibor berish
              tamoyillari asosiy o‘rinda turadi. Har bir buyurtma bo‘yicha model, o‘lcham va
              dizayn tafsilotlari kelishilgan holda ishlab chiqiladi.
            </p>

            <p className="sofAbout__text">
              Manzil: <b>Buxoro viloyati, Buxoro shahri, Imom Buxoriy MFY, M. Usmon ko‘chasi, 19-uy</b>.
              Buyurtma va hamkorlik masalalari bo‘yicha bog‘lanish uchun kontakt sahifasiga o‘ting.
            </p>

            <Link className="sofAbout__btn" to="/contact">
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
