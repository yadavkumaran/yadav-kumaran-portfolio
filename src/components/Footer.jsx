import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="marquee" aria-hidden="true">
        <span>YADAV KUMARAN - AI & ML - FULL STACK - SOFTWARE ENGINEERING -</span>
        <span>YADAV KUMARAN - AI & ML - FULL STACK - SOFTWARE ENGINEERING -</span>
      </div>
      <div className="footer-inner">
        <img src={`${import.meta.env.BASE_URL}assets/yadav-professional.png`} alt="" loading="lazy" />
        <div>
          <strong>{profile.name}</strong>
          <span>{profile.role}</span>
        </div>
        <a href="#home">
          Back to top
          <ArrowUpRight size={17} />
        </a>
      </div>
      <p>Copyright {new Date().getFullYear()} Yadav Kumaran K N. All rights reserved.</p>
    </footer>
  );
}

