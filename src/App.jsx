import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import CursorGlow from "./components/CursorGlow";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import FloatingActions from "./components/FloatingActions";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AboutPage from "./pages/AboutPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <div className="bg-black min-h-screen">
      <CursorGlow />

      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {currentPage === "home" && (
        <>
          <Hero />
          <Skills />
          <Projects />
          <TechStack />
          <Contact />
        </>
      )}

      {currentPage === "about" && (
        <AboutPage setCurrentPage={setCurrentPage} />
      )}

      <Footer />

      <FloatingActions />
    </div>
  );
}
