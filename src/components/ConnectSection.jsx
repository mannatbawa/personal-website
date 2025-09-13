import { useState, useEffect, useRef } from "react";

const ConnectSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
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

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: "/linkedin.png",
      url: "https://linkedin.com/in/mannatbawa",
    },
    {
      name: "Email",
      icon: "/email.png",
      url: "mailto:mbawa@usc.edu",
    },
    {
      name: "GitHub",
      icon: "/github.png",
      url: "https://github.com/mannatbawa",
    },
  ];

  const handleClick = (url) => {
    window.open(url, "_blank");
  };

  return (
    <div className="connect-section" ref={sectionRef}>
      <div className="connect-container">
        <div className={`connect-header ${isVisible ? "visible" : ""}`}>
          <h2 className="heading-font">
            let's <span style={{ color: "white" }}>connect</span>
          </h2>
        </div>

        {/* Social Links */}
        <div className={`connect-social ${isVisible ? "visible" : ""}`}>
          <div className="social-links-container">
            {socialLinks.map((social, index) => (
              <div
                key={index}
                className={`social-link-item ${isVisible ? "visible" : ""}`}
                style={{ transitionDelay: `${index * 100 + 800}ms` }}
              >
                <div
                  className="social-link-box"
                  onClick={() => handleClick(social.url)}
                  onMouseEnter={() => setHoveredItem(index)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <div className="social-link-content">
                    <div className="social-link-icon">
                      <img
                        src={social.icon}
                        alt={social.name}
                        style={{
                          width: "48px",
                          height: "48px",
                        }}
                      />
                    </div>
                    <h3 className="social-link-title">{social.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Left Card */}
      <div className="footer-card">
        <img
          src="/madeby.png"
          alt="Made by Mannat"
          className="footer-card-image"
        />
      </div>
    </div>
  );
};

export default ConnectSection;
