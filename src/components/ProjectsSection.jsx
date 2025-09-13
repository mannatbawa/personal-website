import { useState, useEffect, useRef } from "react";

const ProjectsSection = () => {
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
  const projects = [
    {
      title: "Daily Trojan Weekly Quiz",
      description:
        "Weekly news quiz for the Daily Trojan newspaper, currently in beta testing phase.",
      url: "https://dailytrojan-quiz.vercel.app/",
    },
    {
      title: "Annenberg Floorplan Visualizer",
      description:
        "Internal floorplan visualization tool for USC's Annenberg, guiding renovation plans.",
      url: "https://mannatbawa.github.io/interactivefloorplan/",
    },
    {
      title: "USC Zeher",
      description:
        "A collaborative platform connecting USC students with local opportunities, events, and community resources.",
      url: "https://usczeher.com",
    },
    {
      title: "Progress Bar Project",
      description:
        "My first ever React project, constantly updating school progress bar",
      url: "https://mannat-progressbar.vercel.app",
    },
  ];

  const skills = [
    "React",
    "Node.js",
    "Supabase",
    "Postgres",
    "Express",
    "Tailwind CSS",
    "Figma",
    "Vercel",
    "Github",
  ];

  return (
    <div className="projects-section" ref={sectionRef}>
      <div className="projects-container">
        <h2 className={`heading-font ${isVisible ? "visible" : ""}`}>
          my projects
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-box">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-button"
              >
                View Project
              </a>
            </div>
          ))}
        </div>

        <div className="all-skills-section">
          <div className="all-skills-tags">
            {skills.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsSection;
