import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faHouse, faUsers } from "@fortawesome/free-solid-svg-icons";
import "./Intro.css";

export function Intro() {
  return (
    <section className="intro-section">
      <div className="intro-content">
        <span className="section-eyebrow">Välkommen in</span>

        <h2>En personlig salong med en varmare digital känsla.</h2>

        <p>
          Hårfint är en frisörsalong i Piteå med fokus på att varje kund ska
          känna sig väl omhändertagen. Den här previewn visar hur deras befintliga
          innehåll hade kunnat presenteras på ett tydligare och mer modernt sätt.
        </p>
      </div>

      <div className="intro-cards">
        <article className="intro-card">
          <div className="intro-icon">
            <FontAwesomeIcon icon={faUsers} />
          </div>

          <h3>Elin, Amanda & Karin</h3>
          <p>
            Teamet bakom salongen kan lyftas fram mer personligt redan tidigt på
            sidan.
          </p>
        </article>

        <article className="intro-card">
          <div className="intro-icon">
            <FontAwesomeIcon icon={faHouse} />
          </div>

          <h3>Kännas som hemma</h3>
          <p>
            En lugn, mysig och avkopplande salongskänsla kan också synas i
            designen.
          </p>
        </article>

        <article className="intro-card">
          <div className="intro-icon">
            <FontAwesomeIcon icon={faHeart} />
          </div>

          <h3>Tydligare bokning</h3>
          <p>
            Bokningen får en mer central plats så att mobilbesökare snabbt hittar
            rätt.
          </p>
        </article>
      </div>
    </section>
  );
}