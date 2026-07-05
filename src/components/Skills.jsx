import "../styles/Skills.css";

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="section-title">Technical Skills</h2>

      <div className="skills-container">

        <div className="skill-card">
          <h3>Programming</h3>
          <p>Python</p>
        </div>

        <div className="skill-card">
          <h3>Machine Learning</h3>
          <p>Scikit-learn, Pandas, NumPy, Matplotlib</p>
        </div>

        <div className="skill-card">
          <h3>Cloud</h3>
          <p>AWS</p>
        </div>

        <div className="skill-card">
          <h3>Frontend</h3>
          <p>HTML, CSS, React (Basics)</p>
        </div>

        <div className="skill-card">
          <h3>Backend</h3>
          <p>Node.js (Basics), Express.js (Basics)</p>
        </div>

        <div className="skill-card">
          <h3>Database</h3>
          <p>MongoDB (Basics)</p>
        </div>

        <div className="skill-card">
          <h3>Tools</h3>
          <p>Git, GitHub, VS Code, Jupyter Notebook</p>
        </div>

      </div>
    </section>
  );
}

export default Skills;