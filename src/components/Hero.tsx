import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/images/profile.jpg";

function Hero() {
  const floatAnimation = {
    animate: {
      y: [0, -20, 0], // vertical floating
      x: [0, 10, 0],  // slight horizontal shift
      rotate: [0, 5, -5, 0],
      transition: {
        y: { duration: 4, repeat: Infinity, repeatType: "mirror" },
        x: { duration: 6, repeat: Infinity, repeatType: "mirror" },
        rotate: { duration: 8, repeat: Infinity, repeatType: "mirror" },
      },
    },
  };

  return (
    <section className="vh-100 position-relative d-flex align-items-center overflow-hidden bg-gradient">
      {/* Floating Shapes */}
      <motion.div
        className="shape shape-1"
        {...floatAnimation}
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          backgroundColor: "rgba(231, 84, 128, 0.3)",
          position: "absolute",
          top: "10%",
          left: "5%",
          zIndex: 0,
        }}
      />
      <motion.div
        className="shape shape-2"
        {...floatAnimation}
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          backgroundColor: "rgba(155, 126, 222, 0.3)",
          position: "absolute",
          top: "40%",
          right: "10%",
          zIndex: 0,
        }}
      />

      <div className="container position-relative z-1">
        <div className="row align-items-center">
          {/* Profile Image */}
          <div className="col-md-5 text-center mb-4 mb-md-0">
            <img
              src={profile}
              alt="Unique Abera"
              className="img-fluid rounded-circle shadow border border-5 border--primary"
              style={{ width: "260px", height: "260px", objectFit: "cover" }}
            />
          </div>

          {/* Text Content */}
          <div className="col-md-7 text-center text-md-start">
            <h1 className="display-5 fw-bold text-gray-800">
              Hi, I'm <span className="text-primary">Unique Abera</span>
            </h1>
            <p className="lead mt-3 text-gray-700">
              Administrative Assistant | Customer Service Specialist <br />
              Documentation & Compliance Assistant
            </p>
            <div className="mt-4">
              <a href="#contact" className="btn btn-primary btn-lg me-3">
                Contact Me
              </a>
              <a href="#about" className="btn btn-outline-secondary btn-lg">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
