import "bootstrap-icons/font/bootstrap-icons.css";
import { useEffect, useState } from "react";

function Footer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const iconStyle = {
    transition: "transform 0.3s ease, color 0.3s ease, text-shadow 0.3s ease",
    cursor: "pointer",
    color: "white",
    fontSize: "1.2rem", // slightly bigger by default
  };

  const iconHoverStyle = {
    transform: "scale(1.2)",
    color: "#e91e63",
    textShadow: "0 0 8px #e91e63",
  };

  // Additional styles for small screens using media queries in JS
  const responsiveIconStyle = {
    fontSize: "1rem",
  };

  return (
    <footer
      className="bg-dark mb-0"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 1s ease",
        boxShadow: "inset 0 1px 10px rgba(255, 255, 255, 0.1)",
        padding: "0.37rem 1rem", // add horizontal padding for small screens
      }}
    >
      <div className="container text-center">
        <div
          className="mb-2 d-flex justify-content-center gap-3 flex-wrap"
          style={{ rowGap: "8px" }} // add some vertical spacing when wrapping
        >
          {[
            { href: "https://www.facebook.com", icon: "bi-facebook", title: "Facebook" },
            { href: "https://twitter.com", icon: "bi-twitter", title: "Twitter" },
            { href: "https://instagram.com", icon: "bi-instagram", title: "Instagram" },
            { href: "https://linkedin.com", icon: "bi-linkedin", title: "LinkedIn" },
          ].map(({ href, icon, title }) => (
            <a
              key={icon}
              href={href}
              title={title}
              target="_blank"
              rel="noopener noreferrer"
              style={iconStyle}
              className="fs-6"
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, iconHoverStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, iconStyle)}
            >
              <i className={`bi ${icon}`}></i>
            </a>
          ))}
        </div>
        <p
          className="mb-0 small"
          style={{
            lineHeight: "1",
            fontSize: "0.75rem",
            color: "#bbb",
            userSelect: "none",
          }}
        >
          &copy; {new Date().getFullYear()} My Website. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
