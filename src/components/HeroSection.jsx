import { useState, useEffect, useRef } from "react";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div className="hero-section" ref={sectionRef}>
      <div className="hero-content">
        <div className={`hero-title ${isVisible ? "visible" : ""}`}>
          <h1 className="heading-font">
            hey, i'm <br />
            <span className="heading-font-baskerville">mannat</span>
          </h1>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
