import { Award, Trophy } from "lucide-react";
import { achievements } from "../data/portfolio.js";

export default function Achievements() {
  return (
    <section className="section-shell achievements" id="achievements">
      <div className="section-heading" data-reveal>
        <span>Achievements</span>
        <h2>Proof of consistency, learning, and competitive momentum.</h2>
      </div>

      <div className="achievement-layout">
        <div className="prize-card" data-reveal>
          <Trophy size={42} />
          <strong>INR 1000</strong>
          <span>Cash Prize in Technical Competition</span>
        </div>
        <div className="achievement-list">
          {achievements.map((achievement) => (
            <article key={achievement} data-reveal>
              <Award size={20} />
              <span>{achievement}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
