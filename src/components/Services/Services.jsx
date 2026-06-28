import "./Services.css";
import {
  Palette,
  Monitor,
  Smartphone,
  Megaphone,
  Brain,
  Cloud,
} from "lucide-react";

const services = [
  {
    icon: <Palette size={45} />,
    title: "Brand Strategy",
    desc: "Build powerful brands with creative identity, positioning, and visual storytelling.",
  },
  {
    icon: <Monitor size={45} />,
    title: "Website Development",
    desc: "Modern responsive websites built with React, Next.js, and enterprise technologies.",
  },
  {
    icon: <Smartphone size={45} />,
    title: "Mobile Apps",
    desc: "Native Android, iOS and Cross-platform mobile applications for businesses.",
  },
  {
    icon: <Megaphone size={45} />,
    title: "Digital Marketing",
    desc: "SEO, Google Ads, Meta Ads, social media marketing and lead generation.",
  },
  {
    icon: <Brain size={45} />,
    title: "AI Solutions",
    desc: "AI chatbots, automation, machine learning and intelligent business solutions.",
  },
  {
    icon: <Cloud size={45} />,
    title: "Television commercial, Digital TVC and Web Series",
    desc: "Promote a product or service Build brand awareness, Increase sales",
  },
];

export default function Services() {
  return (
    <section className="services">

      <div className="container">

        <div className="services-heading">

          <span>OUR SERVICES</span>

          <h2>
            Smart Solutions For Modern Businesses
          </h2>

          <p>
            We combine creativity, technology and innovation
            to deliver business-focused digital solutions.
          </p>

        </div>

        <div className="services-grid">

          {services.map((service, index) => (

            <div className="service-card" key={index}>

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.desc}</p>

              <button>
                Learn More →
              </button>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}