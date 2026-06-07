import { useEffect, useState } from "react";
import { ArrowDown, Download, Mail, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { profile, rotatingRoles, stats } from "../data/portfolio.js";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % rotatingRoles.length);
    }, 2200);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy" data-reveal>
        <p className="eyebrow">
          <Sparkles size={16} />
          AI engineer in the making
        </p>
        <h1>
          YADAV
          <span>KUMARAN</span>
        </h1>
        <div className="role-line" aria-live="polite">
          <span>{rotatingRoles[roleIndex]}</span>
        </div>
        <p className="hero-summary">{profile.headline}</p>

        <div className="hero-actions">
          <a className="button primary magnetic" href="#projects">
            View Projects
            <ArrowDown size={18} />
          </a>
          <a className="button secondary magnetic" href={`${import.meta.env.BASE_URL}Yadav-Kumaran-KN-Resume.txt`} download>
            Download Resume
            <Download size={18} />
          </a>
          <a className="button ghost magnetic" href="mailto:yadavkumaran22200@gmail.com">
            Contact Me
            <Mail size={18} />
          </a>
        </div>

        <div className="hero-stats" aria-label="Portfolio statistics">
          {stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.95, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <div className="portrait-frame">
          <img src={`${import.meta.env.BASE_URL}assets/yadav-professional.png`} alt="Professional portrait of Yadav Kumaran" loading="eager" />
        </div>
        <div className="visual-caption">
          <span>Available for full stack and AI-focused projects</span>
        </div>
      </motion.div>
    </section>
  );
}

