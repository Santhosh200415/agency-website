import "./About.css";
import aboutImg from "../../assets/images/about.jpg";
import { CheckCircle } from "lucide-react";

export default function About() {

  const features = [
    "Creative Branding Solutions",
    "Modern UI/UX Design",
    "Digital Marketing Strategy",
    "AI & Automation Services"
  ];

  return (

    <section className="about">

      <div className="container about-container">

        <div className="about-image">

          <img src={aboutImg} alt="About Us"/>

        </div>

        <div className="about-content">

          <span className="section-tag">
            ABOUT US
          </span>

          <h2>
            Creating Digital Experiences That Inspire Growth.
          </h2>

          <p>

            We are a full-service creative agency helping businesses
            build memorable brands through strategy, creativity,
            technology, and digital innovation.

          </p>

          <div className="feature-list">

            {features.map((item,index)=>(

              <div className="feature" key={index}>

                <CheckCircle size={22}/>

                <span>{item}</span>

              </div>

            ))}

          </div>

          <div className="about-stats">

            <div>

              <h3>500+</h3>

              <p>Projects</p>

            </div>

            <div>

              <h3>200+</h3>

              <p>Clients</p>

            </div>

            <div>

              <h3>15+</h3>

              <p>Years</p>

            </div>

          </div>

          <button className="about-btn">

            Learn More

          </button>

        </div>

      </div>

    </section>

  )

}