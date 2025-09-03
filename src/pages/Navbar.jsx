import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const linkStyle = {
    transition: "color 0.3s ease, transform 0.3s ease",
    cursor: "pointer",
    color: "white",
    textDecoration: "none",
  };

  const linkHoverStyle = {
    color: "#20c997", // teal color on hover
    transform: "scale(1.1)",
  };

  const buttonStyleBase = {
    transition:
      "background-color 0.4s ease-in-out, color 0.4s ease-in-out, transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
    borderRadius: "4px",
    fontWeight: "600",
  };

  const loginButtonStyle = {
    ...buttonStyleBase,
    color: "white",
    borderColor: "white",
    backgroundColor: "transparent",
  };

  const loginButtonHoverStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.15)", // subtle white overlay
    color: "white",
    transform: "scale(1.03)",
    boxShadow: "0 4px 8px rgba(255, 255, 255, 0.3)",
  };

  const signupButtonStyle = {
    ...buttonStyleBase,
    color: "#333",
    backgroundColor: "white",
    border: "none",
  };

  const signupButtonHoverStyle = {
    backgroundColor: "#ff4081", // pinkish consistent with logo hover
    color: "white",
    transform: "scale(1.03)",
    boxShadow: "0 4px 12px rgba(255, 64, 129, 0.5)",
  };

  const logoStyle = {
    userSelect: "none",
    fontSize: "1.5rem",
    transition: "color 0.3s ease",
    color: "white",
    fontWeight: "bold",
    textDecoration: "none",
  };

  const logoHoverStyle = {
    color: "#ff4081", // pinkish color on hover
  };

  // For mobile menu styles
  const mobileMenuStyle = {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    backgroundColor: "#0d6efd", // same as bootstrap primary bg
    display: menuOpen ? "block" : "none",
    zIndex: 1000,
  };

  const mobileLinkStyle = {
    display: "block",
    padding: "10px 20px",
    color: "white",
    textDecoration: "none",
  };

  const mobileLinkHoverStyle = {
    backgroundColor: "#198754", // bootstrap success green as highlight
    color: "white",
  };

  return (
    <nav
      className="navbar navbar-light bg-primary w-100 px-4"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 1s ease",
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
        position: "sticky",
        top: 0,
        zIndex: 999,
      }}
    >
      <div className="container-fluid d-flex justify-content-between align-items-center flex-wrap">
        {/* Logo on the Left */}
        <Link
          className="navbar-brand"
          to="/"
          style={logoStyle}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, logoHoverStyle)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, logoStyle)}
        >
          JVM Infotech
        </Link>

        {/* Hamburger for small screens */}
        <button
          className="btn btn-primary d-md-none"
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            border: "none",
            background: "transparent",
            color: "white",
            fontSize: "1.5rem",
            cursor: "pointer",
          }}
        >
          &#9776;
        </button>

        {/* Centered links for medium and larger screens */}
        <div className="d-none d-md-flex justify-content-center flex-grow-1">
          {[
            { to: "/", label: "Home" },
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact Us" },
            { to: "/services", label: "Services" },
          ].map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="nav-link mx-3"
              style={linkStyle}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, linkStyle)}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Login and Signup buttons on the right for medium+ screens */}
        <div className="d-none d-md-flex align-items-center">
          <Link
            to="/login"
            className="btn btn-outline-light me-2"
            style={loginButtonStyle}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, loginButtonHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, loginButtonStyle)}
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="btn"
            style={signupButtonStyle}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, signupButtonHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, signupButtonStyle)}
          >
            Signup
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className="d-md-none" style={mobileMenuStyle}>
          {[
            { to: "/", label: "Home" },
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact Us" },
            { to: "/services", label: "Services" },
            { to: "/login", label: "Login" },
            { to: "/signup", label: "Signup" },
          ].map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              style={mobileLinkStyle}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, mobileLinkHoverStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, mobileLinkStyle)}
              onClick={() => setMenuOpen(false)} // close menu on click
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
