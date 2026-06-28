import ContactCTA from "../components/ContactCTA/ContactCTA";

export default function Blog() {
  return (
    <>
      <section className="about-hero">
        <div className="container">

          <span>OUR BLOG</span>

          <h1>Insights, Ideas & Digital Innovation</h1>

          <p>
            Read our latest articles on branding, web development,
            AI, digital marketing, UI/UX and technology trends.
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
            Latest Articles
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(320px,1fr))",
              gap: "30px",
            }}
          >
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                style={{
                  background: "#fff",
                  padding: "35px",
                  borderRadius: "20px",
                  boxShadow: "0 10px 30px rgba(0,0,0,.08)",
                }}
              >
                <h3>Blog Article {item}</h3>

                <p style={{ margin: "20px 0" }}>
                  Discover industry insights, creative inspiration,
                  technology updates and business strategies.
                </p>

                <button className="btn">
                  Read More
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