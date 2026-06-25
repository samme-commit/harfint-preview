import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faClock,
  faEnvelope,
  faLocationDot,
  faMapLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import "./ContactSection.css";

export function ContactSection() {
  return (
    <section className="contact-section">
      <div className="section-heading">
        <span className="section-eyebrow">Kontakt</span>
        <h2>Allt kunden behöver hitta snabbt.</h2>
        <p>
          Telefon, adress, öppettider och bokning kan samlas i tydliga kort
          istället för att ligga utspritt längre ner på sidan.
        </p>
      </div>

      <div className="contact-grid">
        <article className="contact-card primary-contact-card">
          <div className="contact-icon">
            <FontAwesomeIcon icon={faCalendarCheck} />
          </div>

          <h3>Boka tid</h3>
          <p>
            Boka online eller ring salongen om du är osäker på vilken tjänst du
            ska välja.
          </p>

          <a href="https://cliento.com/business/harfint-i-norr-ab-harfintnorr/">
            Boka tid online
          </a>
        </article>

        <article className="contact-card">
          <div className="contact-icon">
            <FontAwesomeIcon icon={faPhone} />
          </div>

          <h3>Kontakt</h3>

          <div className="contact-lines">
            <a href="tel:091161110">
              <FontAwesomeIcon icon={faPhone} />
              0911 – 611 10
            </a>

            <a href="mailto:elin@studioharfint.se">
              <FontAwesomeIcon icon={faEnvelope} />
              elin@studioharfint.se
            </a>
          </div>
        </article>

        <article className="contact-card">
          <div className="contact-icon">
            <FontAwesomeIcon icon={faClock} />
          </div>

          <h3>Öppettider</h3>

          <div className="opening-hours">
            <span>Mån–Fre</span>
            <strong>09:00–17:00</strong>

            <span>Lördag</span>
            <strong>Stängt</strong>

            <span>Söndag</span>
            <strong>Stängt</strong>
          </div>
        </article>

        <article className="contact-card">
          <div className="contact-icon">
            <FontAwesomeIcon icon={faMapLocationDot} />
          </div>

          <h3>Hitta hit</h3>

          <p>
            Hårfint i Norr AB
            <br />
            Fläktgatan 10
            <br />
            941 47 Piteå
          </p>

          <span className="location-note">
            <FontAwesomeIcon icon={faLocationDot} />
            Vid Back City, nära Arken Zoo och Piteå Thai Shop.
          </span>
        </article>
      </div>
    </section>
  );
}