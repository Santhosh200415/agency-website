import { useState } from "react";
import { ChevronDown } from "lucide-react";
import "./FAQ.css";

const faqData = [
  {
    question: "What services do you provide?",
    answer:
      "We provide branding, website development, mobile apps, digital marketing, AI solutions, UI/UX design, and enterprise software development.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Depending on the project scope, timelines range from 2 weeks to several months. We provide a detailed roadmap before starting.",
  },
  {
    question: "Do you offer support after project delivery?",
    answer:
      "Yes. We provide maintenance, technical support, performance optimization, and feature enhancements after launch.",
  },
  {
    question: "Can you work with international clients?",
    answer:
      "Absolutely. We work with businesses across different countries using modern collaboration tools and flexible communication.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className="faq">

      <div className="container">

        <div className="faq-title">

          <span>FAQ</span>

          <h2>Frequently Asked Questions</h2>

          <p>
            Everything you need to know before starting your project with us.
          </p>

        </div>

        <div className="faq-list">

          {faqData.map((item, index) => (

            <div
              key={index}
              className={active === index ? "faq-item active" : "faq-item"}
            >

              <div
                className="faq-question"
                onClick={() => setActive(active === index ? -1 : index)}
              >

                <h3>{item.question}</h3>

                <ChevronDown size={22} />

              </div>

              {active === index && (

                <div className="faq-answer">

                  <p>{item.answer}</p>

                </div>

              )}

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}