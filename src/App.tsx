import Hero from "./components/Hero";
import Marquee from "./components/sections/Marquee";
import Manifesto from "./components/sections/Manifesto";
import Services from "./components/sections/Services";
import Booking from "./components/sections/Booking";

export default function App() {
  return (
    <main style={{ background: "#0c0905" }}>
      <Hero />
      <Marquee />
      <Manifesto />
      <Services />
      <Booking />
    </main>
  );
}
