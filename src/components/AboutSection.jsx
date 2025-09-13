import { useState, useEffect, useRef } from "react";
import luckyMeImage from "../lucky-me.png";
import momDadImage from "../mom-dad.jpeg";
import mehrCocoImage from "../mehr-coco.jpeg";

const AboutSection = () => {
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
    <div className="about-section" ref={sectionRef}>
      <div className="about-container">
        <div className={`about-content ${isVisible ? "visible" : ""}`}>
          <h2 className={`heading-font ${isVisible ? "visible" : ""}`}>
            man/nuth, ਮੰਨਤ
          </h2>

          <div className="about-text">
            <p className="body-font" style={{ color: "white" }}>
              I'm a Computer Science Major at USC. I love working with people
              and the satisfaction of a solved problem.
            </p>

            <p className="body-font" style={{ color: "white" }}>
              I'm a big foodie, love making my own coffee, and sitting all day
              at a coffee shop. Currently reading: Factfulness by Hans Rosling.
            </p>
          </div>
        </div>

        <div className={`about-photos ${isVisible ? "visible" : ""}`}>
          <div className="photo-container">
            {/* Main rectangular photo */}
            <div className="mehr-coco-photo">
              <img
                src={mehrCocoImage}
                alt="mehr and coco"
                className="mehr-coco-image"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>

            <div className="main-photo rectangular-photo">
              <img
                src={luckyMeImage}
                alt="card"
                className="profile-image"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
            </div>

            <div className="mom-dad-photo">
              <img
                src={momDadImage}
                alt="mom and dad"
                className="mom-dad-image"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
