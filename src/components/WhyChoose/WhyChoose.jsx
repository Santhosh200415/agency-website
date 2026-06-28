import "./WhyChoose.css";
import {
  Award,
  Rocket,
  ShieldCheck,
  Users,
} from "lucide-react";

const features = [
  {
    icon: <Award size={45} />,
    title: "Creative Excellence",
    desc: "Award-winning designs that create unforgettable brand experiences."
  },
  {
    icon: <Rocket size={45} />,
    title: "Fast Delivery",
    desc: "Quick turnaround without compromising quality or creativity."
  },
  {
    icon: <ShieldCheck size={45} />,
    title: "Trusted Partner",
    desc: "Long-term partnerships with startups, enterprises and global brands."
  },
  {
    icon: <Users size={45} />,
    title: "Expert Team",
    desc: "Experienced strategists, developers, designers and marketers."
  }
];

export default function WhyChoose() {

  return (

    <section className="why">

      <div className="container">

        <div className="why-title">

          <span>WHY CHOOSE US</span>

          <h2>We Build Brands That Make An Impact.</h2>

          <p>
            Combining creativity, innovation and technology
            to deliver measurable business growth.
          </p>

        </div>

        <div className="why-grid">

          {features.map((item,index)=>(

            <div className="why-card" key={index}>

              <div className="why-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>

          ))}

        </div>

        <div className="why-stats">

          <div>
            <h2>500+</h2>
            <p>Projects Delivered</p>
          </div>

          <div>
            <h2>200+</h2>
            <p>Happy Clients</p>
          </div>

          <div>
            <h2>15+</h2>
            <p>Years Experience</p>
          </div>

          <div>
            <h2>98%</h2>
            <p>Client Satisfaction</p>
          </div>

        </div>

      </div>

    </section>

  )

}