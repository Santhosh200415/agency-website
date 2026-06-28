import "./Team.css";

import ceo from "../../assets/images/ceo.jpg";

import { Mail, ArrowUpRight } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";

export default function Team() {
  return (
    <section className="team">

      <div className="container">

        <div className="section-title">

          <span>OUR LEADERSHIP</span>

          <h2>Meet Our CEO</h2>

          <p>
            Strong leadership is at the heart of Fourth Dimension.
            Our CEO drives innovation, creativity, strategic growth
            and long-term client success.
          </p>

        </div>

        <div className="ceo-card">

          <div className="ceo-image">

            <img
              src={ceo}
              alt="Shankar B"
            />

          </div>

          <div className="ceo-content">

            <span className="designation">
              Chief Executive Officer
            </span>

            <h2>Shankar B</h2>

            <p>
              Shankar B is the Chief Executive Officer of Fourth
              Dimension. With extensive experience in media,
              advertising and business leadership, he has helped
              build the company into a trusted marketing and media
              partner. His vision is centered on innovation,
              creativity, client success and sustainable growth.
            </p>

            <div className="ceo-info">

              <div>
                <h4>Experience</h4>
                <span>20+ Years</span>
              </div>

              <div>
                <h4>Expertise</h4>
                <span>Business Leadership</span>
              </div>

              <div>
                <h4>Industry</h4>
                <span>Media & Marketing</span>
              </div>

            </div>

            <div className="ceo-social">

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedinIn size={18} />
              </a>

              <a href="mailto:">

                <Mail size={18} />

              </a>

            </div>

            <button className="btn">

              View Profile

              <ArrowUpRight size={18} />

            </button>

          </div>

        </div>

      </div>

    </section>
  );
}