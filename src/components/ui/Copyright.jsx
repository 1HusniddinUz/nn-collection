import { FaTelegramPlane, FaInstagram, FaFacebookF } from "react-icons/fa";
import "../../assets/styles/Copyright.css";

const Copyright = () => {
  return (
    <footer id="sofFooter" aria-label="SOF KARAKUL footer">
      <div className="sofFooter__container">

        {/* RIGHT: socials + credits */}
        <div className="sofFooter__right">
          <div className="sofFooter__social" aria-label="Social links">
            <a
              className="sofFooter__socBtn"
              href="https://t.me/+998900804496"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              title="Telegram"
            >
              <FaTelegramPlane />
            </a>

            <a
              className="sofFooter__socBtn"
              href="https://instagram.com/naz_nura1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <FaInstagram />
            </a>
          </div>

          <div className="sofFooter__copy">
            <a
              className="sofFooter__copyLink"
              href="https://t.me/xusni_axi"
              target="_blank"
              rel="noopener noreferrer"
            >
              Designed by KHALIMOV
            </a>
            <span className="sofFooter__copyText">Biznesingizni biz bilan barpo eting</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Copyright;
