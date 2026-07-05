import "../styles/Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">Projects</h2>

      <div className="projects-container">

        {/* Brain Tumor Prediction */}
        <div className="project-card">
          <h3>🧠 Brain Tumor Prediction</h3>

          <p>
            Developed a machine learning model to predict brain tumors using
            patient data through preprocessing, feature encoding, model
            training, and evaluation.
          </p>

          <div className="tech-stack">
            <span className="tech">Python</span>
            <span className="tech">Pandas</span>
            <span className="tech">NumPy</span>
            <span className="tech">Scikit-learn</span>
            <span className="tech">Matplotlib</span>
          </div>
        </div>

        {/* Rental Home Finder */}
        <div className="project-card">
          <h3>🏠 Rental Home Finder</h3>

          <p>
            Developed a full-stack MERN application that helps newcomers find
            rental homes in Chennai with authentication, property listings,
            and search functionality.
          </p>

          <div className="tech-stack">
            <span className="tech">MongoDB</span>
            <span className="tech">Express.js</span>
            <span className="tech">React</span>
            <span className="tech">Node.js</span>
            <span className="tech">HTML</span>
            <span className="tech">CSS</span>
            <span className="tech">JavaScript</span>
          </div>
        </div>

        {/* Travel Wishlist */}
        <div className="project-card">
          <h3>✈️ Travel Wishlist</h3>

          <p>
            Built a React application to manage travel destinations with
            categories, notes, budget tracking, and wishlist management.
          </p>

          <div className="tech-stack">
            <span className="tech">React</span>
            <span className="tech">JavaScript</span>
            <span className="tech">HTML</span>
            <span className="tech">CSS</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;