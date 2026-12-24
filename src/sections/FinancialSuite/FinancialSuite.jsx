// Financial suite overview with headline metrics, decorative art, and offering cards.
import Stat from "./Stat";
import RibbonArt from "./RibbonArt";
import { offerings } from "../../data/offerings";
export default function FinancialSuite() {
  return (
    <section className="suite section-wrap" id="suite">
      <div className="suite-top">
        <h2>
          Your Business Pays Are Now
          <br />
          Faster and Secure
        </h2>
        <div className="stats-stack">
          <Stat value="11.5M+" label="TRANSACTIONS PROCESSED MONTHLY" />
          <Stat value="99.9%" label="PLATFORM UPTIME AND RELIABILITY" />
          <Stat
            value="70% Faster"
            label="MERCHANT ONBOARDING WITH AI AUTOMATION"
          />
        </div>
      </div>
      <div className="suite-visual">
        <RibbonArt />
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
      </div>
      <div className="suite-intro">
        <h2>
          Our Intelligent
          <br />
          Financial Suite
        </h2>
        <p>
          <b>•</b> Tools That Accelerate Every Step Of Your Financial Workflow.
        </p>
      </div>
      {offerings.map((item) => (
        <article className={`suite-item ${item.className}`} key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.copy}</p>
          <strong>
            {item.value !== "100%" && <b aria-hidden="true">•</b>}
            {item.value}
          </strong>
          <small>{item.label}</small>
        </article>
      ))}
    </section>
  );
}
