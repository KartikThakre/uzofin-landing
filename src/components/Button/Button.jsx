// Reusable call-to-action link with solid or outline styling and animated arrows.
import { ArrowRight } from "lucide-react";

export default function Button({
  children,
  outline = false,
  href = "#contact",
  onClick,
  className = "",
}) {
  return (
    <a
      className={`button ${outline ? "button--outline" : ""} ${className}`}
      href={href}
      onClick={onClick}>
      <span className="button-label">{children}</span>
      <span className="button-arrow" aria-hidden="true">
        <ArrowRight size={15} strokeWidth={1.7} />
        <ArrowRight size={15} strokeWidth={1.7} />
      </span>
    </a>
  );
}
