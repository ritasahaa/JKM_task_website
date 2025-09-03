import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const COMPANY_PASSWORD = "839128"; // your company password

const SignUp = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    companyPassword: "",
    password: "",
  });

  const [warning, setWarning] = useState("");

  const companyPassUsed = formData.companyPassword.length > 0;
  const userPassUsed = formData.password.length > 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setWarning("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation logic:
    if (companyPassUsed && formData.companyPassword !== COMPANY_PASSWORD) {
      setWarning("Incorrect company password.");
      return;
    }
    if (!companyPassUsed && !userPassUsed) {
      setWarning("Please enter either company password or create your own password.");
      return;
    }
    if (!formData.name.trim() || !formData.email.trim()) {
      setWarning("Name and Email are required.");
      return;
    }

    // Log in console in sequence: name, email, password used
    console.log("Name:", formData.name);
    console.log("Email:", formData.email);
    if (companyPassUsed) {
      console.log("Password (company password):", formData.companyPassword);
    } else {
      console.log("Password (user password):", formData.password);
    }

    alert("Signup successful! Now you can implement backend or navigate.");

    // You can reset form or navigate somewhere here
    // navigate("/login");
  };

  return (
    <>
      <style>{`
        body, html, #root {
          height: 100%;
          margin: 0;
        }
        .signup-container {
          // background-color: #F87C63;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: Arial, sans-serif;
        }
        .signup-box {
          background: #F87C63;
          padding: 30px 40px;
          border-radius: 10px;
          width: 350px;
          box-shadow: 0 4px 8px rgb(0 0 0 / 0.2);
          text-align: center;
        }
        .signup-box h2 {
          margin-bottom: 20px;
          color: #333;
        }
        .signup-box input {
          width: 100%;
          padding: 10px 12px;
          margin-bottom: 15px;
          border: 1px solid #ccc;
          border-radius: 6px;
          font-size: 14px;
          box-sizing: border-box;
        }
        .signup-box input:disabled {
          background-color: #f0f0f0;
        }
        .signup-box button {
          width: 100%;
          padding: 10px 0;
          background-color: #333;
          color: white;
          font-size: 16px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        .signup-box button:hover {
          background-color: #555;
        }
        .warning-text {
          color: red;
          margin-bottom: 15px;
          font-weight: 600;
          font-size: 14px;
        }
        .login-link {
          margin-top: 15px;
          font-size: 14px;
          color: #333;
          cursor: pointer;
          text-decoration: underline;
        }
        .login-link:hover {
          color: #000;
        }
      `}</style>

      <div className="signup-container">
        <div className="signup-box">
          <h2>Sign Up</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="password"
              name="companyPassword"
              placeholder="Company Password (if given)"
              value={formData.companyPassword}
              onChange={handleChange}
              disabled={userPassUsed}
            />
            <input
              type="password"
              name="password"
              placeholder="Create Password"
              value={formData.password}
              onChange={handleChange}
              disabled={companyPassUsed}
            />
            {warning && <div className="warning-text">{warning}</div>}
            <button type="submit">Sign Up</button>
          </form>
          <div
            className="login-link"
            onClick={() => navigate("/login")}
            tabIndex={0}
            role="button"
            onKeyDown={(e) => { if (e.key === "Enter") navigate("/login"); }}
          >
            Already have an account? Login
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
