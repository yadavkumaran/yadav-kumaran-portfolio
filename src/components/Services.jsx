import { BrainCircuit, Code, MonitorSmartphone, ServerCog, Sparkles } from "lucide-react";
import { services } from "../data/portfolio.js";

const icons = [Sparkles, Code, MonitorSmartphone, ServerCog, BrainCircuit];

export default function Services() {
  return (
    <section className="section-shell services" id="services">
      <div className="section-heading" data-reveal>
        <span>Services</span>
        <h2>Focused development support for students, founders, and teams.</h2>
      </div>

      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = icons[index] || Code;
          return (
            <article className="service-card" key={service.title} data-reveal>
              <Icon size={25} />
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
