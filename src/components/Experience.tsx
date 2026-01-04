import { useEffect, useRef } from "react";

function Experience() {
  const experiences = [
    {
      role: "Administrative Assistant",
      company: "Kindtex Inc",
      period: "Jan 2022 – Present",
      description:
        "Managing office operations, scheduling, and providing administrative support for the team.",
      icon: "bi-briefcase",
    },
    {
      role: "Customer Service Specialist",
      company: "Prolificmart.com",
      period: "Mar 2021 – Dec 2021",
      description:
        "Handled customer inquiries, processed orders, and maintained excellent service ratings.",
      icon: "bi-headset",
    },
    {
      role: "Documentation & Compliance Assistant",
      company: "Harvaly Ltd",
      period: "Jun 2019 – Feb 2021",
      description:
        "Assisted in document management, record keeping, and compliance audits.",
      icon: "bi-folder2-open",
    },
  ];

  const containerRef = useRef(null);

  useEffect(() => {
    const items = containerRef.current.querySelectorAll(".timeline-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    items.forEach((item) => observer.observe(item));
  }, []);

  return (
    <section id="experience" className="container py-5" ref={containerRef}>
      <h2 className="text-center fw-bold mb-5 text-primary">Experience</h2>

      <div className="timeline position-relative">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className={`timeline-item row g-0 mb-5 align-items-center`}
          >
            <div className="col-2 d-flex justify-content-center">
              <div className="timeline-dot bg-primary rounded-circle d-flex align-items-center justify-content-center">
                <i className={`bi ${exp.icon} text-white`}></i>
              </div>
            </div>
            <div className="col-10">
              <div className="card shadow-sm border-0 p-3">
                <h5 className="fw-bold">{exp.role}</h5>
                <p className="text-secondary mb-1">{exp.company}</p>
                <p className="text-muted mb-2">{exp.period}</p>
                <p>{exp.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
import React from 'react'