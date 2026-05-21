import Hero from "./components/Hero";
import Marquee from "./components/sections/Marquee";
import Manifesto from "./components/sections/Manifesto";
import Services from "./components/sections/Services";
import Booking from "./components/sections/Booking";
import Footer from "./components/sections/Footer";

export default function App() {
  return (
    <>
      {/* Film grain overlay */}
      <div id="grain" aria-hidden="true" />

      <main style={{ background: "#f0ece6" }}>
        <Hero />
        <Marquee />
        <Manifesto />
        <Services />
        <Booking />
        <Footer />
      </main>
    </>
  );
}
