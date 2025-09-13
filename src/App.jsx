import { useEffect, useState } from "react";
import "./App.css";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import TechnicalSection from "./components/TechnicalSection";
import ConnectSection from "./components/ConnectSection";

function App() {
  // Create twinkling stars
  useEffect(() => {
    const createStars = () => {
      const starsContainer = document.querySelector(".stars-background");
      if (starsContainer) {
        starsContainer.innerHTML = "";

        for (let i = 0; i < 150; i++) {
          const star = document.createElement("div");
          star.className = "star";
          star.style.left = Math.random() * 100 + "%";
          star.style.top = Math.random() * 100 + "%";
          // Make stars more visible - larger size range
          const size = Math.random() * 2 + 2; // 2-6px
          star.style.width = size + "px";
          star.style.height = size + "px";
          star.style.background = "white";
          star.style.borderRadius = "50%";
          star.style.position = "absolute";
          starsContainer.appendChild(star);
        }
      }
    };

    // Add a small delay to ensure DOM is ready
    setTimeout(() => {
      createStars();
      console.log("Stars created!");
    }, 100);
  }, []);

  return (
    <div className="app-container">
      {/* Twinkling Stars Background */}
      <div className="stars-background"></div>

      {/* Main Content */}
      <div className="main-content">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <TechnicalSection />
        <ConnectSection />
      </div>
    </div>
  );
}

export default App;
