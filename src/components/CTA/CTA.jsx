import "./CTA.css";
import { ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="contact-cta">

      <div className="container">

        <div className="contact-cta-box">

          <span>LET'S WORK TOGETHER</span>

          <h2>
            Ready To Transform Your Business
            With Creative Digital Solutions?
          </h2>

          <p>
            Whether you need a stunning website, mobile application,
            branding, AI solution, or digital marketing strategy,
            our team is ready to bring your vision to life.
          </p>

          <div className="contact-cta-buttons">

            <button className="cta-btn-primary">
              Start Your Project
              <ArrowRight size={20}/>
            </button>

            <button className="cta-btn-secondary">
              Schedule a Meeting
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}