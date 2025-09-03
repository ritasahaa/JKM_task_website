import React, { useState, useEffect, useRef } from "react";

const GetInTouch = () => {
  const vantaRef = useRef(null);
  const vantaEffect = useRef(null);
  const [err, setErr] = useState({});
  const [phoneValue, setPhoneValue] = useState("");
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);

    // Dynamically load scripts
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
      });
    };

    let isMounted = true;

    Promise.all([
      loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r121/three.min.js'),
      loadScript('https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.globe.min.js')
    ]).then(() => {
      if (window.VANTA && vantaRef.current && isMounted) {
        vantaEffect.current = window.VANTA.GLOBE({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          scale: 1.00,
          scaleMobile: 1.00
        });
      }
    });

    return () => {
      isMounted = false;
      if (vantaEffect.current) {
        vantaEffect.current.destroy();
      }
    };
  }, []);

  const handlePhoneClick = (e) => {
    e.preventDefault();
    const input = prompt("Please enter your phone number (10 digits):", phoneValue);
    if (input !== null) {
      const cleaned = input.trim();
      if (/^\d{10}$/.test(cleaned)) {
        setPhoneValue(cleaned);
        setErr((prev) => ({ ...prev, phone: undefined }));
      } else {
        alert("Invalid phone number. Please enter exactly 10 digits.");
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.target).entries());
    const errors = {};

    if (!formData.name?.trim() || formData.name.length < 3) errors.name = "Min 3 chars";
    if (!/\S+@\S+\.\S+/.test(formData.email || "")) errors.email = "Invalid email";
    if (!formData.message?.trim() || formData.message.length < 10) errors.message = "Min 10 chars";
    if (formData.phone && !/^\d{10}$/.test(formData.phone)) errors.phone = "Invalid phone number";

    if (Object.keys(errors).length) return setErr(errors);

    alert("You have submitted the form!");
    console.log(formData);
    e.target.reset();
    setPhoneValue("");
    setErr({});
  };

  return (
    <div style={{ position: "relative", width: "100%", minHeight: "100vh" }}>
      <div
        ref={vantaRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      />
      <div style={{ position: "relative", zIndex: 1, padding: "40px 20px", boxSizing: "border-box" }}>
        {/* Intro Section */}
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto 30px auto",
            textAlign: "center",
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(0)" : "translateY(25px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <h2 style={{ fontWeight: "800", color: "#b71540", marginBottom: "10px" }}>
            Empowering Ideas, Engineering Success.
          </h2>
          <p style={{ fontSize: "1rem", color: "#fff", lineHeight: "1.6" }}>
            At <strong>JVM Infotech</strong>, we believe technology should work <em>for</em> you, not against you.
            From innovative software solutions to tailored IT services, our mission is to bridge the gap between
            your vision and real-world results. Our passionate team delivers cutting-edge solutions that drive
            growth, efficiency, and transformation. Whether you’re a startup making your mark or an enterprise
            aiming to scale, we turn ideas into impactful reality.
          </p>
        </div>

        {/* Contact Section */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            maxWidth: "900px",
            margin: "0 auto",
            alignItems: "stretch",
          }}
        >
          {/* Form */}
          <div
            style={{
              flex: "1 1 320px",
              background: "#fff",
              borderRadius: "12px",
              padding: "20px",
              boxSizing: "border-box",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <form onSubmit={handleSubmit} style={{ width: "100%" }}>
              <h3
                style={{
                  textAlign: "center",
                  fontWeight: "700",
                  color: "#b71540",
                  marginBottom: "15px",
                }}
              >
                Get in Touch
              </h3>

              <div className="mb-2">
                <input
                  name="name"
                  placeholder="Name"
                  className="form-control"
                  type="text"
                  style={{ padding: "8px", fontSize: "0.9rem", borderRadius: "5px" }}
                />
                {err.name && <div className="text-danger small">{err.name}</div>}
              </div>

              <div className="mb-2">
                <input
                  name="email"
                  placeholder="Email"
                  className="form-control"
                  type="email"
                  style={{ padding: "8px", fontSize: "0.9rem", borderRadius: "5px" }}
                />
                {err.email && <div className="text-danger small">{err.email}</div>}
              </div>

              <div className="mb-2">
                <textarea
                  name="message"
                  placeholder="Message"
                  className="form-control"
                  rows="3"
                  style={{ padding: "8px", fontSize: "0.9rem", borderRadius: "5px", resize: "none" }}
                />
                {err.message && <div className="text-danger small">{err.message}</div>}
              </div>

              <div className="mb-2">
                <input
                  name="phone"
                  placeholder="Phone"
                  className="form-control"
                  type="tel"
                  value={phoneValue}
                  onClick={handlePhoneClick}
                  readOnly
                  style={{ padding: "8px", fontSize: "0.9rem", borderRadius: "5px", cursor: "pointer" }}
                />
                {err.phone && <div className="text-danger small">{err.phone}</div>}
              </div>

              <button
                type="submit"
                style={{
                  padding: "9px",
                  fontWeight: "700",
                  fontSize: "1rem",
                  borderRadius: "7px",
                  backgroundColor: "#b71540",
                  color: "#fff",
                  border: "none",
                  width: "100%",
                  cursor: "pointer",
                }}
              >
                Send
              </button>
            </form>
          </div>

          {/* Google Map */}
          <div
            style={{
              flex: "1 1 320px",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83926451257!2d77.06889784907493!3d28.527280101570655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d028791c7ef4d%3A0x372c1e4a5a0c0a74!2sNew%20Delhi%2C%20Delhi%2C%20India!5e0!3m2!1sen!2sus!4v1691726500000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "100%" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetInTouch;