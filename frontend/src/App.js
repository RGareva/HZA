import React from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import VideoSection from "./components/VideoSection";
import WhatIsEvent from "./components/WhatIsEvent";
import ForYou from "./components/ForYou";
import NotForYou from "./components/NotForYou";
import SystemSection from "./components/SystemSection";
import AboutPhilip from "./components/AboutPhilip";
import TicketsSection from "./components/TicketsSection";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <VideoSection />
      <WhatIsEvent />
      <ForYou />
      <NotForYou />
      <SystemSection />
      <AboutPhilip />
      <TicketsSection />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
