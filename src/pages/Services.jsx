import React from "react";

const services = [
  {
    icon: "🖥️",
    title: "Web Development",
    description: "Custom responsive websites using latest technologies.",
  },
  {
    icon: "📱",
    title: "Mobile Apps",
    description: "High-performance mobile apps for Android and iOS.",
  },
  {
    icon: "☁️",
    title: "Cloud Solutions",
    description: "Scalable and secure cloud infrastructure and services.",
  },
  {
    icon: "🔒",
    title: "Cybersecurity",
    description: "Protect your data with advanced security measures.",
  },
  {
    icon: "⚙️",
    title: "DevOps",
    description: "Streamlined deployment and automation solutions.",
  },
  {
    icon: "🤖",
    title: "AI & Machine Learning",
    description: "Smart AI solutions tailored to your business needs.",
  },
  {
    icon: "📊",
    title: "Data Analytics",
    description: "Insightful analytics to drive data-driven decisions.",
  },
  {
    icon: "🌐",
    title: "SEO & Digital Marketing",
    description: "Increase your online presence and reach the right audience.",
  },
];

// Animation keyframes as inline style tag
const animationStyles = `
@keyframes fadeSlideUp {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
`;

const Services= () => {
  return (
    <>
      <style>{animationStyles}</style>

      <section
        style={{
          padding: "60px 20px",
          background: "#f9faff",
          textAlign: "center",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        }}
      >
        <h2
          style={{
            fontSize: "2.5rem",
            color: "#0a183d",
            marginBottom: "40px",
            fontWeight: 700,
          }}
        >
          Our Services
        </h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "30px",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {services.map(({ icon, title, description }, index) => (
            <div
              key={title}
              style={{
                background: "white",
                borderRadius: "12px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
                padding: "30px 25px",
                width: "220px",
                cursor: "default",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                animationName: "fadeSlideUp",
                animationDuration: "0.6s",
                animationFillMode: "forwards",
                animationTimingFunction: "ease-out",
                animationDelay: `${index * 0.3}s`,
                opacity: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow = "0 20px 35px rgba(11,48,91,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.08)";
              }}
            >
              <div
                style={{
                  fontSize: "3rem",
                  marginBottom: "20px",
                  color: "#b71540",
                }}
              >
                {icon}
              </div>
              <h3
                style={{
                  fontSize: "1.3rem",
                  color: "#0a183d",
                  marginBottom: "15px",
                  fontWeight: 600,
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  fontSize: "1rem",
                  color: "#444",
                  lineHeight: "1.5",
                }}
              >
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Services;
