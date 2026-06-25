import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faPhone } from "@fortawesome/free-solid-svg-icons";
import "./StickyBooking.css";

export function StickyBooking() {
  return (
    <div className="sticky-booking">
      <a className="sticky-primary" href="https://cliento.com/business/harfint-i-norr-ab-harfintnorr/">
        <FontAwesomeIcon icon={faCalendarCheck} />
        Boka tid online
      </a>

      <a className="sticky-secondary" href="tel:091161110">
        <FontAwesomeIcon icon={faPhone} />
        Ring
      </a>
    </div>
  );
}