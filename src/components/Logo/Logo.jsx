// UzOFin brand link that switches between the small and footer logo assets.
import logoImage from "../../assets/uzofin-logo-small.png";
import footerLogoImage from "../../assets/uzofin-logo-footer.png";

export default function Logo({ footer = false }) {
  return (
    <a
      className={`brand ${footer ? "brand--footer" : ""}`}
      href="#top"
      aria-label="UzOFin home">
      <img src={footer ? footerLogoImage : logoImage} alt="" />
    </a>
  );
}
