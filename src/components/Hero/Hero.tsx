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

        <h1>Välkommen till Hårfint.</h1>

        <p>
          En personlig frisörsalong i Piteå där bokning, kontakt och salongsinformation är enkelt att hitta - direkt från mobilen.

          Hos Elin, Amanda och Karin får du en lugn stund i salongen, personlig service och hårvård med fokus på att du ska känna dig nöjd.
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