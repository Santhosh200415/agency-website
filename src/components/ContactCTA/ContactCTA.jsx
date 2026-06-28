import "./ContactCTA.css";
import { ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="contact-cta">
      <div className="container">
        <div className="contact-cta-box">

          <span>LET'S WORK TOGETHER</span>

          <h2>Ready To Start Your Next Project?</h2>

          <p>
            Let's create something amazing together. We'd love to hear
            about your ideas and help bring them to life.
          </p>

          <div className="contact-cta-buttons">

            <button className="cta-btn-primary">
              Get Started
              <ArrowRight size={18} />
            </button>

            <button className="cta-btn-secondary">
              Contact Us
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}