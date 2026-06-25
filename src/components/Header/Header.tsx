import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faScissors } from "@fortawesome/free-solid-svg-icons";
import "./Header.css";

export function Header() {
  return (
    <header className="preview-header">
      <a className="preview-logo" href="#top" aria-label="Hårfint preview home">
        <span>
          <FontAwesomeIcon icon={faScissors} />
        </span>
        Hårfint
      </a>

      <a className="preview-header-button" href="https://cliento.com/business/harfint-i-norr-ab-harfintnorr/">
        <FontAwesomeIcon icon={faCalendarCheck} />
        Boka
      </a>
    </header>
  );
}