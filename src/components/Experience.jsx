import { BadgeCheck, BriefcaseBusiness } from "lucide-react";
import { timeline } from "../data/portfolio.js";

export default function Experience() {
  return (
    <section className="section-shell experience" id="experience">
      <div className="section-heading" data-reveal>
        <span>Experience</span>
        <h2>A learning path shaped by engineering practice and delivery.</h2>
      </div>

      <div className="timeline">
        {timeline.map((item) => (
          <article className="timeline-item" key={`${item.year}-${item.title}`} data-reveal>
            <div className="timeline-marker">
              <BriefcaseBusiness size={20} />
            </div>
            <div className="timeline-content">
              <span>{item.year}</span>
              <h3>{item.title}</h3>
              <strong>{item.place}</strong>
              <p className="timeline-meta">{item.meta}</p>
              <p>{item.details}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="course-highlight" data-reveal>
        <BadgeCheck size={24} />
        <div>
          <strong>Java Full Stack Development Course Completed</strong>
          <span>Strengthened backend, frontend, database, and deployment fundamentals.</span>
        </div>
      </div>
    </section>
  );
}
