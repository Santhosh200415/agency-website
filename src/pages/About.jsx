import AboutSection from "../components/About/About";
import WhyChoose from "../components/WhyChoose/WhyChoose";
import Process from "../components/Process/Process";
import Team from "../components/Team/Team";
import Testimonials from "../components/Testimonials/Testimonials";
import ContactCTA from "../components/ContactCTA/ContactCTA";

import "./About.css";

export default function About() {
  return (
    <>

      {/* Hero */}

      <section className="about-hero">

        <div className="container">

          <span>ABOUT OUR AGENCY</span>

          <h1>
            We Create Digital Experiences That Inspire, Engage &
            Drive Business Growth.
          </h1>

          <p>
            We combine creativity, strategy and technology to build
            premium brands, websites and digital products that
            deliver measurable business results.
          </p>

        </div>

      </section>

      <AboutSection />

      <WhyChoose />

      <Process />

      <Team />

      <Testimonials />

      <ContactCTA />

    </>
  );
}