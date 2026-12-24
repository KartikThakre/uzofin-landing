// Primary hero section containing the value proposition, CTA buttons, and partner proof.
import heroLeft from '../../assets/figma/Frame L.webp';
import heroRight from '../../assets/figma/Frame R.webp';
import Button from '../../components/Button/Button';
import PartnerLogos from '../PartnerLogos/PartnerLogos';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <img className="hero-art hero-art--left" src={heroLeft} alt="" aria-hidden="true" />
      <img className="hero-art hero-art--right" src={heroRight} alt="" aria-hidden="true" />
      <div className="hero-content">
        <h1>AI-powered <span className="gradient-text">Banking &amp; Payment Solutions</span><br/>built for Modern Businesses</h1>
        <p className="hero-copy">UzOFin brings intelligent automation, real-time payments, and seamless financial<br className="desktop-break"/> operations together so you can scale without friction.</p>
        <div className="hero-actions"><Button>Start Building</Button><Button outline href="#api">Read Docs</Button></div>
      </div>
      <PartnerLogos/>
    </section>
  );
}
