import "./Process.css";
import {
  Search,
  Lightbulb,
  PencilRuler,
  Code2,
  Rocket,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: <Search size={34} />,
    title: "Discovery",
    desc: "Understanding your business, goals and target audience.",
  },
  {
    number: "02",
    icon: <Lightbulb size={34} />,
    title: "Strategy",
    desc: "Creating a roadmap for branding, marketing and development.",
  },
  {
    number: "03",
    icon: <PencilRuler size={34} />,
    title: "Design",
    desc: "Designing beautiful and user-focused digital experiences.",
  },
  {
    number: "04",
    icon: <Code2 size={34} />,
    title: "Development",
    desc: "Building scalable websites, apps and enterprise solutions.",
  },
  {
    number: "05",
    icon: <Rocket size={34} />,
    title: "Launch & Growth",
    desc: "Deploying, optimizing and growing your business continuously.",
  },
];

export default function Process() {
  return (
    <section className="process">

      <div className="container">

        <div className="process-title">

          <span>OUR PROCESS</span>

          <h2>How We Transform Ideas Into Success</h2>

          <p>
            Every successful project follows a structured and transparent
            workflow that keeps our clients involved from start to finish.
          </p>

        </div>

        <div className="process-grid">

          {steps.map((step) => (

            <div className="process-card" key={step.number}>

              <div className="process-number">
                {step.number}
              </div>

              <div className="process-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.desc}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}