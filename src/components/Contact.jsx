import { Github, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useState } from "react";
import { profile } from "../data/portfolio.js";

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Instagram: Instagram,
  LeetCode: Send
};

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const message = form.get("message");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "visitor"}`);
    const body = encodeURIComponent(message || "Hi Yadav, I would like to connect.");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section className="section-shell contact" id="contact">
      <div className="section-heading" data-reveal>
        <span>Contact</span>
        <h2>Have an idea, internship opportunity, or project? Let us build it.</h2>
      </div>

      <div className="contact-grid">
        <div className="contact-card glass-panel" data-reveal>
          <img src={`${import.meta.env.BASE_URL}assets/yadav-headshot.png`} alt="Yadav Kumaran headshot" loading="lazy" />
          <div className="contact-lines">
            <a href={`mailto:${profile.email}`}>
              <Mail size={18} />
              {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
              <Phone size={18} />
              {profile.phone}
            </a>
            <span>
              <MapPin size={18} />
              {profile.location}
            </span>
          </div>
          <a className="whatsapp magnetic" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">
            <MessageCircle size={18} />
            WhatsApp Me
          </a>
        </div>

        <form className="contact-form glass-panel" onSubmit={onSubmit} data-reveal>
          <label>
            Name
            <input name="name" type="text" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" placeholder="your@email.com" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" placeholder="Tell me about your project or opportunity" required />
          </label>
          <button className="button primary magnetic" type="submit">
            Send Message
            <Send size={18} />
          </button>
          {sent && <p className="form-note">Opening your email app with the message ready.</p>}
        </form>
      </div>

      <div className="social-row" data-reveal>
        {profile.socials.map((social) => {
          const Icon = socialIcons[social.label] || Send;
          return (
            <a key={social.label} href={social.href} aria-label={social.label}>
              <Icon size={18} />
              {social.label}
            </a>
          );
        })}
      </div>
    </section>
  );
}

