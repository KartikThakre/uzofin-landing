// Explains UzOFin benefits using three automatically scrolling feature rows.
import { ArrowUpRight } from "lucide-react";
import useMarquee from "../../hooks/useMarquee";

const features = [
  [
    "Unified Dashboard",
    "Manage banking, payments, and merchants in one place.",
  ],
  [
    "Transparent Pricing",
    "Flexible payment options with clear, predictable pricing.",
  ],
  [
    "Automation At Its Finest",
    "Automate your entire payment process from authorization to settlement.",
  ],
  [
    "Enterprise-Grade Security",
    "Bank-level encryption, compliance, and protection.",
  ],
  [
    "Developer-Friendly APIs",
    "Build, integrate, and launch faster with powerful APIs.",
  ],
  [
    "Scalable Infrastructure",
    "Reliable financial infrastructure that grows with your business.",
  ],
  [
    "Seamless Integrations",
    "Connect your tools and workflows with less friction.",
  ],
  [
    "Real-Time Insights",
    "Make smarter decisions with clear operational visibility.",
  ],
];

const featureRows = [
  [features[0], features[3], features[6]],
  [features[1], features[4], features[7]],
  [features[2], features[5], features[0]],
];

export default function WhyUzofin() {
  const { sectionRef, trackRefs } = useMarquee();

  return (
    <section className="why-section section-wrap" ref={sectionRef}>
      <div className="section-heading">
        <h2>
          Why <span className="gradient-text">UzOFin?</span>
        </h2>
        <p>
          Discover endless creativity with PromptVerse. Generate diverse content effortlessly using prompts. Stay updated with real-time trends, automate tasks, and extract insights from any document or URL. All within a sleek, futuristic design. Create more, effortlessly.
        </p>
      </div>
      <div className="feature-marquees">
        {featureRows.map((row, rowIndex) => (
          <div className="feature-marquee" key={rowIndex}>
            <div
              className="feature-track"
              ref={(element) => {
                trackRefs.current[rowIndex] = element;
              }}>
              {[false, true].map((duplicate) => (
                <div
                  className="feature-group"
                  aria-hidden={duplicate || undefined}
                  key={String(duplicate)}>
                  {row.map(([title, copy], featureIndex) => {
                    const loopRepeat =
                      rowIndex === 2 && featureIndex === row.length - 1;
                    const hidden = duplicate || loopRepeat;

                    return (
                      <a
                        className={`feature${loopRepeat ? " feature--loop-repeat" : ""}`}
                        href="#contact"
                        key={`${title}-${featureIndex}`}
                        aria-hidden={loopRepeat || undefined}
                        tabIndex={hidden ? -1 : undefined}>
                        <ArrowUpRight className="feature-arrow" size={20} />
                        <h3>{title}</h3>
                        <p>{copy}</p>
                      </a>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
