import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EventsSection from "./components/EventsSection";
import WhatIsBotLeague from "./components/WhatIsBotLeague";
import UserJourney from "./components/UserJourney";
import Categories from "./components/Categories";
import Disciplines from "./components/Disciplines";
import WhyRegister from "./components/WhyRegister";
import JoinEcosystem from "./components/JoinEcosystem";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-arena-bg">
      <Navbar />
      <main>
        <Hero />
        <EventsSection />
        <WhatIsBotLeague />
        <UserJourney />
        <Categories />
        <Disciplines />
        <WhyRegister />
        <JoinEcosystem />
      </main>
      <Footer />
    </div>
  );
}
