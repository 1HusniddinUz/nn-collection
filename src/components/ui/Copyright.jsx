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
              href="https://t.me/nigora_1829"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              title="Telegram"
            >
              <FaTelegramPlane />
            </a>

            <a
              className="sofFooter__socBtn"
              href="https://www.instagram.com/nigorayadgarova99"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <FaInstagram />
            </a>

            {/* xohlasangiz FB ham qo'shilib turadi (link bo'lsa) */}
            <a
              className="sofFooter__socBtn"
              href="https://www.facebook.com/share/1FMfEndrBk/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
            >
              <FaFacebookF />
            </a>
          </div>

          <div className="sofFooter__copy">
            <a
              className="sofFooter__copyLink"
              href="https://t.me/buxoro_tadbirkorlar_klubi"
              target="_blank"
              rel="noopener noreferrer"
            >
              © 2025 Buxoro tadbirkorlar biznes klubi
            </a>
            <span className="sofFooter__copyText">Biznesingizni biz bilan barpo eting</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Copyright;
