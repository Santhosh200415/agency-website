import "./Hero.css";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="container hero-content">

        <div className="hero-left">

          <span className="hero-tag">
            Creative • Branding • Digital • Technology
          </span>

          <h1>
            Building
            <span> Extraordinary </span>
            Brands For The
            Digital Future.
          </h1>

          <p>
            We help ambitious businesses grow through branding,
            advertising, digital marketing, websites, mobile apps,
            AI solutions, and creative experiences.
          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              Start Project
              <ArrowRight size={20}/>
            </button>

            <button className="secondary-btn">
              Our Portfolio
            </button>

          </div>

          <div className="hero-stats">

            <div>
              <h2>500+</h2>
              <span>Projects</span>
            </div>

            <div>
              <h2>200+</h2>
              <span>Clients</span>
            </div>

            <div>
              <h2>15+</h2>
              <span>Years</span>
            </div>

          </div>

        </div>

        <div className="hero-right">

          <img
            src="/hero-image.png"
            alt="Agency"
          />

        </div>

      </div>

    </section>
  );
}