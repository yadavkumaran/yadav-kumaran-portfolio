import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setHidden(currentY > lastY && currentY > 120);
      lastY = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jumpTo = (id) => {
    setOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`navbar ${hidden ? "navbar-hidden" : ""}`}>
      <a className="brand" href="#home" aria-label="Yadav Kumaran home">
        <span>YK</span>
        <strong>Yadav</strong>
      </a>

      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <button key={item} type="button" onClick={() => jumpTo(item)}>
            {item}
          </button>
        ))}
      </nav>

      <a className="nav-contact magnetic" href="mailto:yadavkumaran22200@gmail.com">
        Hire Me
      </a>

      <button className="menu-button" type="button" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>

      <div className={`mobile-panel ${open ? "is-open" : ""}`}>
        {navItems.map((item) => (
          <button key={item} type="button" onClick={() => jumpTo(item)}>
            {item}
          </button>
        ))}
      </div>
    </header>
  );
}
