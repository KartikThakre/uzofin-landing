// Company and integration logos displayed beneath the hero content.
import braveLogo from '../../assets/brave-logo.png';
import partnerLogos from '../../assets/partner-logos-strip.png';

const partners = ['CIRCLE', 'Discord', 'Google', 'jump_', 'Decentraland', 'MΞ MAGIC EDEN'];

export default function PartnerLogos() {
  return (
    <div className="hero-partners">
      <p>POWERING TOOLS AND INTEGRATION FOR COMPANIES AROUND THE WORLD</p>
      <div className="partner-row">
        <img
          className="partner-row__desktop"
          src={partnerLogos}
          alt="Brave, Circle, Discord, Google, Jump, Decentraland, and Magic Eden"
        />
        <div className="partner-row__mobile">
          <img src={braveLogo} alt="Brave" />
          {partners.map(name => <span key={name}>{name}</span>)}
        </div>
      </div>
    </div>
  );
}
