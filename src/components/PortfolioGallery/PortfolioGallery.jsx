import "./PortfolioGallery.css";
import { ArrowUpRight } from "lucide-react";

import portfolio1 from "../../assets/images/portfolio1.jpg";
import portfolio2 from "../../assets/images/portfolio2.jpg";
import portfolio3 from "../../assets/images/portfolio3.jpg";
import portfolio4 from "../../assets/images/portfolio4.jpg";
import portfolio5 from "../../assets/images/portfolio5.jpg";
import portfolio6 from "../../assets/images/portfolio6.jpg";

const images = [
  portfolio1,
  portfolio2,
  portfolio3,
  portfolio4,
  portfolio5,
  portfolio6,
];

export default function PortfolioGallery() {
  return (
    <section className="portfolio-gallery">
      <div className="container">

        <div className="gallery-grid">

          {images.map((image, index) => (

            <div className="gallery-card" key={index}>

              <img src={image} alt="" />

              <div className="gallery-hover">

                <button>
                  View Project
                  <ArrowUpRight size={18}/>
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}