import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Analyst Intern</h4>
                <h5>Overload Ware Labs Ai</h5>
              </div>
              <h3>Feb 2026</h3>
            </div>
            <p>
              Completed a remote internship as a Data Analyst Intern, applying data analysis techniques such as data cleaning, EDA, and reporting to real-world datasets and business problems. Demonstrated professionalism, dedication, and strong proficiency in analytical workflows, contributing valuable insights to ongoing projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech CSE Undergraduate</h4>
                <h5>Assam University, Silchar</h5>
              </div>
              <h3>2022 - 2026</h3>
            </div>
            <p>
              Pursuing computer science, engineering, and data systems. Maintained a CGPA of 7.0 (Till 7th sem) and developed hands-on programming, analytical thinking, data structures, database management, and collaborative problem-solving skills.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Science Certifications</h4>
                <h5>Oracle & IBM</h5>
              </div>
              <h3>2025 - 2026</h3>
            </div>
            <p>
              Oracle Cloud Infrastructure (OCI) 2025 Certified Data Science Professional and IBM Data Science Certified. Trained in cloud machine learning pipelines, exploratory data analysis, data preparation, modeling, evaluation, and generative AI workflows.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
