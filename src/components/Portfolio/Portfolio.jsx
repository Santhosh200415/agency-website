import "./Portfolio.css";
import {
  ArrowUpRight,
  Globe,
  Smartphone,
  Palette,
  Brain,
  Megaphone,
  ShoppingBag,
} from "lucide-react";

const projects = [
  {
    icon: <Globe size={32} />,
    title: "Corporate Website",
    category: "Web Development",
  },
  {
    icon: <Smartphone size={32} />,
    title: "Mobile Banking App",
    category: "Mobile App",
  },
  {
    icon: <Palette size={32} />,
    title: "Luxury Brand Identity",
    category: "Branding",
  },
  {
    icon: <Megaphone size={32} />,
    title: "Digital Marketing Campaign",
    category: "Marketing",
  },
  {
    icon: <Brain size={32} />,
    title: "AI Customer Assistant",
    category: "Artificial Intelligence",
  },
  {
    icon: <ShoppingBag size={32} />,
    title: "E-Commerce Platform",
    category: "E-Commerce",
  },
];

export default function Portfolio() {
  return (
    <section className="portfolio">

      <div className="container">

        <div className="portfolio-title">

          <span>OUR WORK</span>

          <h2>Featured Projects</h2>

          <p>
            Explore some of our recent projects that combine
            creativity, strategy, and technology.
          </p>

        </div>

        <div className="portfolio-grid">

          {projects.map((project, index) => (

            <div className="portfolio-card" key={index}>

              <div className="portfolio-icon">
                {project.icon}
              </div>

              <span>{project.category}</span>

              <h3>{project.title}</h3>

              <button>

                View Project

                <ArrowUpRight size={20}/>

              </button>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}