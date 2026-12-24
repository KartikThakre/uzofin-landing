// Full footer containing the brand summary, site links, social links, and copyright.
import { Linkedin, Instagram, Facebook } from "lucide-react";
import Logo from "../../components/Logo/Logo";
export default function Footer() {
  return (
    <footer className="footer section-wrap" id="footer">
      <div className="footer-main">
        <div className="footer-about">
          <Logo footer />
          <p>
            Experience the new age of payments with UzOFin and explore new
            growth opportunities to reach greater heights.
          </p>
        </div>
        <div className="footer-col">
          <h4>PRODUCTS</h4>
          <a href="#suite">AI Banking</a>
          <a href="#suite">Payment</a>
          <a href="#suite">Payout</a>
          <a href="#suite">Merchant Onboarding</a>
          <a href="#suite">FRM</a>
        </div>
        <div className="footer-col">
          <h4>COMPANY</h4>
          <a href="#footer">About Us</a>
          <a href="#footer">Help Center</a>
          <a href="#footer">Contact</a>
        </div>
        <div className="footer-col">
          <h4>LEGAL</h4>
          <a href="#footer">Cookie Policy</a>
          <a href="#footer">Privacy Policy</a>
          <a href="#footer">Terms of Service</a>
        </div>
        <div className="footer-col social-col">
          <h4>SOCIAL</h4>
          <a href="#footer">
            <Linkedin /> /uzofin
          </a>
          <a href="#footer">
            <span className="social-x">𝕏</span> /uzofin
          </a>
          <a href="#footer">
            <Instagram /> /uzofin
          </a>
          <a href="#footer">
            <Facebook /> /uzofin
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Copyright © 2025 UzOFin. All rights reserved.</span>
        <span>India (EN)</span>
      </div>
    </footer>
  );
}
