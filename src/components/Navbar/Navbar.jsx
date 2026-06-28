import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../../assets/logo.png";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={sticky ? "navbar sticky" : "navbar"}>
      <div className="container navbar-container">

        {/* Logo */}

        <Link
          to="/"
          className="logo"
          onClick={closeMenu}
        >
          <img
            src={logo}
            alt="Fourth Dimension"
          />
        </Link>

        {/* Navigation */}

        <nav className={menuOpen ? "nav active" : "nav"}>

          <Link to="/" onClick={closeMenu}>
            Home
          </Link>

          <Link to="/about" onClick={closeMenu}>
            About
          </Link>

          <Link to="/services" onClick={closeMenu}>
            Services
          </Link>

          <Link to="/portfolio" onClick={closeMenu}>
            Portfolio
          </Link>

          <Link to="/blog" onClick={closeMenu}>
            Blog
          </Link>

          <Link to="/careers" onClick={closeMenu}>
            Careers
          </Link>

          <Link to="/contact" onClick={closeMenu}>
            Contact
          </Link>

          <button
            className="mobile-proposal-btn"
            onClick={closeMenu}
          >
            Get Proposal
          </button>

        </nav>

        {/* Desktop Button */}

        <button className="proposal-btn">
          Get Proposal
        </button>

        {/* Mobile Button */}

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>
    </header>
  );
}