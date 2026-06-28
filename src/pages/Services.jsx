
import { ArrowUpRight } from "lucide-react";

import portfolio1 from "../assets/images/portfolio1.jpg";
import portfolio2 from "../assets/images/portfolio2.jpg";
import portfolio3 from "../assets/images/portfolio3.jpg";
import portfolio4 from "../assets/images/portfolio4.jpg";
import portfolio5 from "../assets/images/portfolio5.jpg";
import portfolio6 from "../assets/images/portfolio6.jpg";
const services = [
  {
    title: "Branding",
    image: portfolio1,
    description:
      "Create a memorable brand identity with logo design, brand strategy, visual guidelines and creative storytelling.",
  },
  {
    title: "Digital Marketing",
    image: portfolio2,
    description:
      "Increase your online presence through SEO, Social Media Marketing, Google Ads, Meta Ads and lead generation.",
  },
  {
    title: "Website Development",
    image: portfolio3,
    description:
      "Modern responsive websites, corporate websites, landing pages, eCommerce and custom web applications.",
  },
  {
    title: "Mobile Applications",
    image: portfolio4,
    description:
      "Android, iOS and cross-platform mobile app development with attractive UI and smooth performance.",
  },
  {
    title: "Advertising",
    image: portfolio5,
    description:
      "Creative advertising campaigns for digital platforms, outdoor branding, print media and promotional activities.",
  },
  {
    title: "Creative Design",
    image: portfolio6,
    description:
      "UI/UX Design, Social Media Posters, Brochures, Business Profiles, Packaging Design and Motion Graphics.",
  },
];

export default function Services() {
  return (
    <section className="services-page">
      <div className="container">

        <div className="services-header">
          <h1>Our Services</h1>
          <p>
            We deliver creative branding, web development, marketing and
            digital solutions that help businesses grow faster.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>

              <div className="service-image">
                <img src={service.image} alt={service.title} />
              </div>

              <div className="service-content">
                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <button className="service-btn">
                  Learn More
                  <ArrowUpRight size={18} />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}