function Skills() {
  const skills = [
    { title: "Administrative Support", icon: "bi-briefcase" },
    { title: "Customer Service", icon: "bi-headset" },
    { title: "Documentation Management", icon: "bi-folder2-open" },
    { title: "Compliance Assistance", icon: "bi-shield-check" },
    { title: "Email & Calendar Management", icon: "bi-envelope-paper" },
    { title: "Data Entry & Reporting", icon: "bi-bar-chart-line" },
  ];

  return (
    <section id="skills" className="bg-light py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-5 text-primary">
          My Skill Set
        </h2>

        <div className="row g-4">
          {skills.map((skill, index) => (
            <div className="col-sm-6 col-md-4" key={index}>
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <i className={`bi ${skill.icon} fs-1 mb-3`}></i>
                <h5 className="fw-semibold">{skill.title}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
import React from 'react'