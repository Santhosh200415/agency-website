import "./Clients.css";

const logos = [
  "Puthiya Thalaimurai",
  "Puthu Yugam TV",
  "Velugu Telugu Daily",
  "ArtCube AI",
  "Republic TV",
];

export default function Clients() {
  return (
    <section className="clients">
      <div className="container">
        <div className="client-title">
          <span>Trusted By 200+ Businesses Worldwide</span>
          <h2>Our Clients & Partners</h2>
        </div>

        <div className="logo-slider">
          <div className="logo-track">
            {[...logos, ...logos].map((logo, index) => (
              <div className="logo-card" key={index}>
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}