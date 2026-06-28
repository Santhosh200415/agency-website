import "./Footer.css";

import { Mail, Phone, MapPin } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-container">

        {/* Company */}

        <div className="footer-col">

          <h2 className="footer-logo">
            <span>4D</span> Studio
          </h2>

          <p>
            We create premium digital experiences through branding,
            websites, mobile applications, AI solutions and
            digital marketing.
          </p>

          <div className="socials">

            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

            <a href="#">
              <FaXTwitter />
            </a>

          </div>

        </div>

        {/* Links */}

        <div className="footer-col">

          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/portfolio">Portfolio</a>
          <a href="/contact">Contact</a>

        </div>

        {/* Services */}

        <div className="footer-col">

          <h3>Services</h3>

          <a href="#">Branding</a>
          <a href="#">Website Development</a>
          <a href="#">Mobile Apps</a>
          <a href="#">Digital Marketing</a>
          <a href="#">AI Solutions</a>

        </div>

        {/* Contact */}

        <div className="footer-col">

          <h3>Contact</h3>

          <div className="contact-item">
            <Phone size={18} />
            <span>+91 98765 43210</span>
          </div>

          <div className="contact-item">
            <Mail size={18} />
            <span>hello@4dstudio.com</span>
          </div>

          <div className="contact-item">
            <MapPin size={18} />
            <span>Chennai, Tamil Nadu, India</span>
          </div>

        </div>

      </div>

      <div className="footer-bottom">
        © 2026 4D Studio. All Rights Reserved.
      </div>

    </footer>
  );
}