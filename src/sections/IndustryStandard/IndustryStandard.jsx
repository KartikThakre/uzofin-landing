// Horizontally looping card section highlighting reliability and integration standards.
import { ArrowUpRight, CircleCheck } from "lucide-react";

const standards = [
  [
    "Easy to customize",
    "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. Know more.",
  ],
  [
    "Scalability & Integration",
    "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. Know more.",
  ],
  [
    "Step-by-step guide",
    "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. Know more.",
  ],
  ["Reliable & secure", "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. Know more."],
];
// Duplicate cards so the wide track can cover large screens and loop smoothly.
const group = [...standards, ...standards];
const cards = [...group, ...group];

export default function IndustryStandard() {
  return (
    <section className="standard-section">
      <div className="standard-glow" />
      <div className="standard-heading">
        <span>24/7 support</span>
        <h2>
          Industry <b>Standard</b>
        </h2>
      </div>
      <div className="standard-viewport">
        <div className="standard-track standard-track--loop">
          {cards.map(([title, copy], index) => (
            <article
              className="standard-card"
              key={index}
              aria-hidden={index >= standards.length}>
              <h3>{title}</h3>
              <p>{copy}</p>
              <a
                href="#contact"
                tabIndex={index >= standards.length ? -1 : undefined}>
                Know more <ArrowUpRight size={13} />
              </a>
              <CircleCheck
                className="standard-check"
                size={24}
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
