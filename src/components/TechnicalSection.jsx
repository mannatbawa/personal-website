import { useState, useEffect, useRef } from "react";

const TechnicalSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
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
  const experiences = [
    {
      title: "Northrop Grumman Space Systems Intern",
      bullets: [
        "Streamlined hardware configuration with Mako templates in Python for 10+ test scripts",
        "Built data visualization and anomaly detection tool used by 35+ developers",
      ],
      year: "June 2025 - August 2025",
    },
    {
      title: "Annenberg Web Development Intern",
      bullets: [
        "Manage internal floorplan visualization tool for Annenberg School",
        "Develop consolidated web-resource hub for leadership team",
      ],
      year: "January 2025 - Present",
    },
    {
      title: "CURVE Research Fellow",
      bullets: [
        "Worked on Wearables4Health project, constructing python scripts to fetch 200+ patient's data",
        "Standardized clinical data for 100+ subjects",
      ],
      year: "July 2024 - May 2025",
    },
  ];

  return (
    <div className="technical-section" ref={sectionRef}>
      <div className="technical-container">
        <h2 className={`heading-font ${isVisible ? "visible" : ""}`}>
          technical experiences
        </h2>

        <div className="timeline">
          {experiences.map((experience, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3 className="experience-title">{experience.title}</h3>
                <p className="experience-year">{experience.year}</p>
                <ul
                  className="experience-description"
                  style={{
                    listStyleType: "disc",
                    paddingLeft: "1.5rem",
                    margin: 0,
                    textAlign: "left",
                  }}
                >
                  {experience.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechnicalSection;
