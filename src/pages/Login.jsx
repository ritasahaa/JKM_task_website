import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [warning, setWarning] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setWarning("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password.trim()) {
      setWarning("Email and Password are required.");
      return;
    }

    console.log("Email:", formData.email);
    console.log("Password:", formData.password);

    alert("Login submitted! You can now implement backend or navigate.");
  };

  return (
    <>
      <style>{`
        body, html, #root {
          height: 100%;
          margin: 0;
          // background: #F87C63;
          font-family: Arial, sans-serif;
        }
        .signin-container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        .signin-box {
          background: white;
          padding: 30px 40px;
          border-radius: 10px;
          width: 350px;
          box-shadow: 0 4px 8px rgb(0 0 0 / 0.2);
          text-align: center;
          color: #333;
        }
        .signin-box h2 {
          margin-bottom: 20px;
          color: #F87C63;
        }
        .signin-box input {
          width: 100%;
          padding: 10px 12px;
          margin-bottom: 15px;
          border: 1.5px solid #F87C63;
          border-radius: 6px;
          font-size: 14px;
          box-sizing: border-box;
          outline: none;
          color: #333;
        }
        .signin-box input::placeholder {
          color: #F87C63;
        }
        .signin-box button {
          width: 100%;
          padding: 10px 0;
          background-color: #F87C63;
          color: white;
          font-weight: bold;
          font-size: 16px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        .signin-box button:hover {
          background-color: #e56552;
        }
        .warning-text {
          color: red;
          margin-bottom: 15px;
          font-weight: 600;
          font-size: 14px;
        }
        .signup-link {
          margin-top: 15px;
          font-size: 14px;
          color: #F87C63;
          cursor: pointer;
          text-decoration: underline;
        }
        .signup-link:hover {
          color: #d7645c;
        }
      `}</style>

      <div className="signin-container">
        <div className="signin-box">
          <h2>Sign In</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            {warning && <div className="warning-text">{warning}</div>}
            <button type="submit">Sign In</button>
          </form>
          <div
            className="signup-link"
            onClick={() => navigate("/signup")}
            tabIndex={0}
            role="button"
            onKeyDown={(e) => {
              if (e.key === "Enter") navigate("/signup");
            }}
          >
            Don't have an account? Sign Up
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
