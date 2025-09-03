import React, { useState, useEffect } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) {
      errs.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Invalid email address";
    }
    if (!formData.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #a0c4ff 0%, #caf0f8 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 15px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#1a202c",
      }}
    >
      <div
        style={{
          maxWidth: "400px",
          width: "100%",
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          borderRadius: "16px",
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          padding: "28px 20px",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(15px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
          color: "#111827",
        }}
      >
        <h2
          style={{
            fontWeight: "700",
            fontSize: "1.7rem",
            marginBottom: "20px",
            color: "#0f172a",
            letterSpacing: "1.1px",
            textAlign: "center",
          }}
        >
          Contact Us
        </h2>

        <form
          onSubmit={handleSubmit}
          noValidate
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          {["name", "email", "message"].map((field) => (
            <div
              key={field}
              style={{ display: "flex", flexDirection: "column", gap: "4px" }}
            >
              <label
                htmlFor={field}
                style={{
                  fontWeight: "600",
                  fontSize: "0.9rem",
                  color: "#0f172a",
                }}
              >
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              {field !== "message" ? (
                <input
                  id={field}
                  name={field}
                  type={field === "email" ? "email" : "text"}
                  value={formData[field]}
                  onChange={handleChange}
                  placeholder={
                    field === "name"
                      ? "Your full name"
                      : field === "email"
                      ? "you@example.com"
                      : ""
                  }
                  style={{
                    padding: "7px 12px",
                    fontSize: "0.9rem",
                    borderRadius: "12px",
                    border: errors[field]
                      ? "2px solid #ef4444"
                      : "1.5px solid rgba(15,23,42,0.2)",
                    outline: "none",
                    transition: "border-color 0.3s ease",
                    backgroundColor: "rgba(255, 255, 255, 0.4)",
                    boxShadow: "inset 0 1px 3px rgb(0 0 0 / 0.1)",
                    color: "#0f172a",
                  }}
                />
              ) : (
                <textarea
                  id={field}
                  name={field}
                  rows="2"
                  value={formData[field]}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  style={{
                    padding: "9px 12px",
                    fontSize: "0.9rem",
                    borderRadius: "12px",
                    border: errors[field]
                      ? "2px solid #ef4444"
                      : "1.5px solid rgba(15,23,42,0.2)",
                    outline: "none",
                    transition: "border-color 0.3s ease",
                    resize: "vertical",
                    minHeight: "60px",
                    backgroundColor: "rgba(255, 255, 255, 0.4)",
                    boxShadow: "inset 0 1px 3px rgb(0 0 0 / 0.1)",
                    color: "#0f172a",
                  }}
                />
              )}
              {errors[field] && (
                <span
                  style={{
                    marginTop: "2px",
                    color: "#ef4444",
                    fontWeight: "600",
                    fontSize: "0.8rem",
                  }}
                >
                  {errors[field]}
                </span>
              )}
            </div>
          ))}

          <button
            type="submit"
            style={{
              marginTop: "16px",
              padding: "11px 0",
              backgroundColor: "rgba(15, 23, 42, 0.9)",
              color: "white",
              fontWeight: "700",
              fontSize: "1rem",
              border: "none",
              borderRadius: "16px",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(15, 23, 42, 0.6)",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(15, 23, 42, 1)")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(15, 23, 42, 0.9)")}
          >
            Send Message
          </button>

          {submitted && (
            <div
              onClick={() => setSubmitted(false)}
              role="alert"
              title="Click to dismiss"
              style={{
                marginTop: "20px",
                backgroundColor: "rgba(164, 243, 235, 0.5)",
                color: "#0f766e",
                fontWeight: "600",
                padding: "10px 16px",
                borderRadius: "16px",
                cursor: "pointer",
                userSelect: "none",
                textAlign: "center",
                boxShadow: "0 5px 10px rgba(6, 182, 182, 0.4)",
                letterSpacing: "0.03em",
              }}
            >
              Thank you! Your message has been sent.
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
