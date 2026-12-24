// Final conversion section with demonstration and AI-building actions.
import Button from "../../components/Button/Button";
export default function FinalCTA() {
  return (
    <section className="final-cta" id="contact">
      <h2>
        The future of your
        <br />
        industry <span className="gradient-text">starts here</span>
      </h2>
      <div className="hero-actions">
        <Button>Book a Demo</Button>
        <Button outline>Build AI</Button>
      </div>
    </section>
  );
}
