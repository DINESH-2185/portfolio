import "../styles/Internship.css";

function Internship() {
  return (
    <section className="internship" id="internship">
      <h2 className="section-title">Internships</h2>

      <div className="internship-container">

        {/* Full Stack Internship */}
        <div className="internship-card">
          <h3>Full Stack Developer Intern</h3>

          <h4>Neurospark</h4>

          <span className="intern-type">
            Online Internship • Aug 2025 – Sep 2025
          </span>

          <p>
            Learned the fundamentals of MERN Stack Development using
            MongoDB, Express.js, React.js, and Node.js.
            Built responsive web applications and gained practical
            experience in modern full-stack development.
          </p>
        </div>

        {/* Machine Learning Internship */}
        <div className="internship-card">
          <h3>Machine Learning Intern</h3>

          <h4>DLK Software Solutions</h4>

          <span className="intern-type">
            Offline Internship • May 2026 – Jun 2026
          </span>

          <p>
            Gained hands-on experience in data preprocessing, feature
            engineering, model development, training, and evaluation
            using Python, Pandas, NumPy, and Scikit-learn.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Internship;