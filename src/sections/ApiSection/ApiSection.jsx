// API-focused callout with a developer-oriented headline and launch button.
import Button from "../../components/Button/Button";
export default function ApiSection() {
  return (
    <section className="api-section" id="api">
      <div className="api-content">
        <h2>
          Build Faster with Our{" "}
          <span className="gradient-text">Powerful API’s</span>
        </h2>
        <p>
          Plug into secure, developer-friendly financial API’s and launch in
          days, not months
        </p>
        <Button className="api-section__button">Start Building</Button>
      </div>
    </section>
  );
}
