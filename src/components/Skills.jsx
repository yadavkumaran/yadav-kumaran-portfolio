import { Code2, Database, Layers, Server, Sparkles, Wrench } from "lucide-react";
import { skills } from "../data/portfolio.js";

const icons = [Code2, Layers, Server, Database, Wrench, Sparkles];

export default function Skills() {
  return (
    <section className="section-shell" id="skills">
      <div className="section-heading" data-reveal>
        <span>Skills</span>
        <h2>Core tools for building practical, modern software.</h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => {
          const Icon = icons[index] || Code2;
          return (
            <article className={`skill-card tone-${skill.tone}`} key={skill.title} data-reveal>
              <div className="skill-top">
                <Icon size={24} />
                <strong>{skill.title}</strong>
              </div>
              <div className="progress" aria-label={`${skill.title} proficiency ${skill.level}%`}>
                <span style={{ width: `${skill.level}%` }} />
              </div>
              <div className="chip-list">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
