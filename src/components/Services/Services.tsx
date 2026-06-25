import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { services } from "../../data/services";
import "./Services.css";

export function Services() {
  return (
    <section className="services-section">
      <div className="section-heading">
        <span className="section-eyebrow">Snabb överblick</span>
        <h2>Det viktigaste samlat tydligare.</h2>
        <p>
          Istället för att viktig information göms i text kan den delas upp i
          tydliga kort som är lättare att läsa på mobil.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <div className="service-icon">
              <FontAwesomeIcon icon={service.icon} />
            </div>

            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}