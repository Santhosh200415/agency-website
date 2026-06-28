import "./PortfolioFilter.css";
import { useState } from "react";

const filters = [
  "Branding",
  "Web Design",
  "Development",
  "Mobile App",
  "AI",
  "Marketing",
];

export default function PortfolioFilter() {
  const [active, setActive] = useState("All");

  return (
    <section className="portfolio-filter">

      <div className="container">

        <div className="filter-heading">

          <span>OUR WORK</span>

          <h2>Featured Projects</h2>

          <p>
            Discover how we transform ideas into powerful digital
            experiences through creativity, strategy, and innovation.
          </p>

        </div>

        <div className="filter-buttons">

          {filters.map((item) => (

            <button
              key={item}
              className={active === item ? "active-filter" : ""}
              onClick={() => setActive(item)}
            >
              {item}
            </button>

          ))}

        </div>

      </div>

    </section>
  );
}