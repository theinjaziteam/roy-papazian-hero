import Hero from "./components/Hero";
import Services from "./components/sections/Services";
import Booking from "./components/sections/Booking";

export default function App() {
  return (
    <main className="bg-[#f0ece6]">
      <Hero />
      <Services />
      <Booking />
    </main>
  );
}
