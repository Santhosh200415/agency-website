import PortfolioFilter from "../components/PortfolioFilter/PortfolioFilter";
import PortfolioGallery from "../components/PortfolioGallery/PortfolioGallery";
import ContactCTA from "../components/ContactCTA/ContactCTA";

export default function Portfolio() {
  return (
    <>
      <section className="about-hero">
        <div className="container">

          <span>OUR PORTFOLIO</span>

          <h1>Creative Work That Delivers Results</h1>

          <p>
            Explore our latest branding, website development,
            mobile applications, AI solutions and digital marketing
            projects built for ambitious businesses.
          </p>

        </div>
      </section>

      <PortfolioFilter />

      <PortfolioGallery />

      <ContactCTA />
    </>
  );
}