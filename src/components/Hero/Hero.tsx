import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCalendarCheck,
  faPhone,
  faWandMagicSparkles,
} from "@fortawesome/free-solid-svg-icons";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <div className="hero-eyebrow">
          <FontAwesomeIcon icon={faWandMagicSparkles} />
          Frisör & Shop i Piteå
        </div>

        <h1>Gör bokningen tydligare på mobil.</h1>

        <p>
          Ett snabbt designförslag som visar hur Hårfints första mobilvy hade
          kunnat bli mer modern, tydlig och bokningsfokuserad.
        </p>

        <div className="hero-actions">
          <a
            className="primary-action"
            href="https://cliento.com/business/harfint-i-norr-ab-harfintnorr/"
            target="_blank"
            rel="noreferrer"
          >
            <FontAwesomeIcon icon={faCalendarCheck} />
            Boka tid online
            <FontAwesomeIcon icon={faArrowRight} />
          </a>

          <a className="secondary-action" href="tel:091161110">
            <FontAwesomeIcon icon={faPhone} />
            Ring salongen
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-image">
          <div className="hero-image-content">
            <span>Klipp · Färg · Slingor</span>
            <strong>Personlig hårvård i Piteå</strong>
          </div>
        </div>
      </div>
    </section>
  );
}