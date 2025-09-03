import React, { useEffect, useState } from "react";

const About = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Delay setting visible to true to trigger transition
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const images = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          'url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        color: "white",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          zIndex: 1,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "900px",
          margin: "0 auto",
          padding: "80px 20px",
          textAlign: "center",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 1s ease, transform 1s ease",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>About Us</h1>
        <p style={{ fontSize: "1.2rem", lineHeight: 1.6, marginBottom: "2rem" }}>
          Welcome to JVM Infotech! We are passionate about delivering
          top-notch technology solutions that empower businesses to grow and
          innovate. Our expert team works tirelessly to craft seamless digital
          experiences and build scalable web and mobile applications.
        </p>

        {/* Photo gallery */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {images.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`About image ${idx + 1}`}
              style={{
                width: "250px",
                height: "160px",
                objectFit: "cover",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.8s ease ${0.3 + idx * 0.3}s, transform 0.8s ease ${0.3 + idx * 0.3}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
