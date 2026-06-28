import "./Testimonials.css";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "John Anderson",
    company: "TechNova Inc.",
    review:
      "Their team completely transformed our digital presence. Professional, creative and always on time.",
  },
  {
    name: "Sarah Williams",
    company: "Bright Solutions",
    review:
      "Outstanding experience from strategy to execution. Our business growth exceeded expectations.",
  },
  {
    name: "Michael Brown",
    company: "Global Vision",
    review:
      "Highly recommended! Their creativity and technical expertise helped us launch successfully.",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials">

      <div className="container">

        <div className="testimonial-title">

          <span>TESTIMONIALS</span>

          <h2>What Our Clients Say</h2>

          <p>
            Building long-term relationships through creativity,
            innovation and measurable business results.
          </p>

        </div>

        <div className="testimonial-grid">

          {testimonials.map((item, index) => (

            <div className="testimonial-card" key={index}>

              <div className="stars">

                <Star fill="#D4AF37" color="#D4AF37"/>
                <Star fill="#D4AF37" color="#D4AF37"/>
                <Star fill="#D4AF37" color="#D4AF37"/>
                <Star fill="#D4AF37" color="#D4AF37"/>
                <Star fill="#D4AF37" color="#D4AF37"/>

              </div>

              <p className="review">
                "{item.review}"
              </p>

              <div className="client">

                <div className="avatar">
                  {item.name.charAt(0)}
                </div>

                <div>

                  <h4>{item.name}</h4>

                  <span>{item.company}</span>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}