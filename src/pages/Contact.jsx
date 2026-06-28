import "./Contact.css";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
} from "lucide-react";

export default function Contact() {
  return (
    <section className="contact-page">

      <div className="container">

        {/* Header */}

        <div className="contact-header">

          <span>CONTACT US</span>

          <h1>Let's Build Your Next Digital Success Story</h1>

          <p>
            Have an idea, project, or business challenge? Our experts are
            ready to help you transform it into a successful digital solution.
          </p>

        </div>

        {/* Main Section */}

        <div className="contact-box">

          {/* LEFT PANEL */}

          <div className="contact-left">

            <div className="left-top">

              <h2>Get In Touch</h2>

              <p>
                We'd love to hear about your project. Contact us through any
                of the following methods.
              </p>

            </div>

            <div className="contact-item">

              <div className="icon">
                <Phone />
              </div>

              <div>

                <h4>Phone</h4>

                <span>+91 XXXXX XXXXX</span>

              </div>

            </div>

            <div className="contact-item">

              <div className="icon">
                <Mail />
              </div>

              <div>

                <h4>Email</h4>

                <span> xxxxxxxxxxxxxx </span>

              </div>

            </div>

            <div className="contact-item">

              <div className="icon">
                <MapPin />
              </div>

              <div>

                <h4>Head Office</h4>

                <span>
                  Shyamala Towers,
                  3rd Floor,
                  Arcot Road,
                  Saligramam,
                  Chennai - 600093
                </span>

              </div>

            </div>

            <div className="contact-item">

              <div className="icon">
                <Clock />
              </div>

              <div>

                <h4>Working Hours</h4>

                <span>
                  Mon - Fri : 09:00 AM - 06:00 PM
                  <br />
                  Saturday : 09:00 AM - 01:00 PM
                </span>

              </div>

            </div>

            <div className="office-grid">

              <div className="office">

                <h5>Chennai</h5>

                <p>Head Office</p>

              </div>

              <div className="office">

                <h5>Mumbai</h5>

                <p>Regional Office</p>

              </div>

              <div className="office">

                <h5>Delhi</h5>

                <p>Regional Office</p>

              </div>

            </div>

          </div>

          {/* RIGHT PANEL */}

          <div className="contact-right">

            <div className="form-header">

              <span>START YOUR PROJECT</span>

              <h2>Request A Free Consultation</h2>

            </div>

            <form>

              <div className="two-column">

                <input
                  type="text"
                  placeholder="Full Name"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                />

              </div>

              <div className="two-column">

                <input
                  type="text"
                  placeholder="Phone Number"
                />

                <input
                  type="text"
                  placeholder="Company Name"
                />

              </div>

              <select>

                <option>Select Service</option>

                <option>Website Development</option>

                <option>Mobile App Development</option>

                <option>UI/UX Design</option>

                <option>Digital Marketing</option>

                <option>Branding</option>

                <option>Staff Augmentation</option>

              </select>

              <textarea
                rows="7"
                placeholder="Tell us about your project..."
              ></textarea>

              <button type="submit">

                Send Message

                <Send size={18} />

              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}