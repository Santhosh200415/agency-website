import ContactCTA from "../components/ContactCTA/ContactCTA";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";

const jobs = [
  {
    title: "Frontend Developer",
    type: "Full Time",
    location: "Chennai",
    experience: "1-3 Years",
  },
  {
    title: "UI/UX Designer",
    type: "Full Time",
    location: "Remote",
    experience: "2+ Years",
  },
  {
    title: "React Developer",
    type: "Full Time",
    location: "Chennai",
    experience: "1-4 Years",
  },
  {
    title: "Digital Marketing Executive",
    type: "Full Time",
    location: "Chennai",
    experience: "1+ Years",
  },
  {
    title: "AI Engineer",
    type: "Full Time",
    location: "Hybrid",
    experience: "2+ Years",
  },
  {
    title: "Business Development Executive",
    type: "Full Time",
    location: "Chennai",
    experience: "0-2 Years",
  },
];

export default function Careers() {
  return (
    <>
      <section className="about-hero">
        <div className="container">

          <span>CAREERS</span>

          <h1>Build Your Future With Us</h1>

          <p>
            Join our passionate team of designers, developers,
            marketers and innovators. Let's build amazing digital
            experiences together.
          </p>

        </div>
      </section>

      <section
        style={{
          padding: "100px 8%",
          background: "#FFF9F6",
        }}
      >
        <div className="container">

          <h2
            style={{
              textAlign: "center",
              marginBottom: "60px",
            }}
          >
            Current Openings
          </h2>

          <div
            style={{
              display: "grid",
              gap: "30px",
            }}
          >
            {jobs.map((job, index) => (
              <div
                key={index}
                style={{
                  background: "#fff",
                  borderRadius: "20px",
                  padding: "35px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "20px",
                  boxShadow: "0 10px 30px rgba(0,0,0,.08)",
                }}
              >
                <div>

                  <h3>{job.title}</h3>

                  <div
                    style={{
                      display: "flex",
                      gap: "20px",
                      flexWrap: "wrap",
                      marginTop: "15px",
                      color: "#666",
                    }}
                  >
                    <span>
                      <Briefcase size={16} /> {job.type}
                    </span>

                    <span>
                      <MapPin size={16} /> {job.location}
                    </span>

                    <span>
                      <Clock size={16} /> {job.experience}
                    </span>

                  </div>

                </div>

                <button className="btn">
                  Apply Now
                  <ArrowRight size={18} />
                </button>

              </div>
            ))}
          </div>

        </div>
      </section>

      <ContactCTA />
    </>
  );
}