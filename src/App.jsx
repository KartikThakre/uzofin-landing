// Root application shell that composes the page sections in their display order.
import Navbar from "./components/Navbar/Navbar";
import Preloader from "./components/Preloader/Preloader";
import SoundToggle from "./components/SoundToggle/SoundToggle";
import Hero from "./sections/Hero/Hero";
import FinancialSuite from "./sections/FinancialSuite/FinancialSuite";
import ApiSection from "./sections/ApiSection/ApiSection";
import WhyUzofin from "./sections/WhyUzofin/WhyUzofin";
import IndustryStandard from "./sections/IndustryStandard/IndustryStandard";
import FinalCTA from "./sections/FinalCTA/FinalCTA";
import Footer from "./sections/Footer/Footer";
import usePageAnimations from "./hooks/usePageAnimations";

export default function App() {
  usePageAnimations();
  return (
    <>
      <Preloader />
      <main>
        <div className="hero-sticky-scope">
          <Navbar />
          <Hero />
        </div>
        <FinancialSuite />
        <ApiSection />
        <WhyUzofin />
        <IndustryStandard />
        <FinalCTA />
      </main>
      <Footer />
      <SoundToggle />
    </>
  );
}
