import { GraduationCap, Languages, MapPin, Target } from "lucide-react";
import { education, languages, profile, stats } from "../data/portfolio.js";

export default function About() {
  return (
    <section className="section-shell about" id="about">
      <div className="section-heading" data-reveal>
        <span>About</span>
        <h2>Building a strong engineering foundation with AI curiosity.</h2>
      </div>

      <div className="about-grid">
        <div className="about-story glass-panel" data-reveal>
          <p>{profile.about}</p>
          <p>{profile.ambition}</p>
          <div className="story-pills">
            <span>
              <MapPin size={16} />
              {profile.location}
            </span>
            <span>
              <Target size={16} />
              Software Engineer + AI Engineer
            </span>
          </div>
        </div>

        <div className="campus-card" data-reveal>
          <img src={`${import.meta.env.BASE_URL}assets/yadav-skcet.jpeg`} alt="Yadav Kumaran at SKCET campus" loading="lazy" />
          <div>
            <strong>SKCET, Coimbatore</strong>
            <span>Computer Science Engineering, AI & ML</span>
          </div>
        </div>

        <div className="about-stack" data-reveal>
          <div className="mini-panel">
            <GraduationCap size={22} />
            <h3>Education</h3>
            {education.map((item) => (
              <article key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.place}</span>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
          <div className="mini-panel">
            <Languages size={22} />
            <h3>Languages</h3>
            <div className="language-list">
              {languages.map((language) => (
                <span key={language}>{language}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="counter-strip" data-reveal>
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

