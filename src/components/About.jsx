import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">
      <h2 className="section-title">About Me</h2>

      <div className="about-container">

        <div className="about-text">

          <p>
            I am a final-year Computer Science and Engineering student
            passionate about Cloud Computing and Machine Learning.
            I enjoy developing intelligent applications that solve
            real-world problems while continuously improving my technical skills.
          </p>

          <p>
            I have built projects using Python, Machine Learning,
            AWS, React, Node.js, Express.js, and MongoDB.
            My goal is to begin my career as a Cloud and Machine Learning Engineer.
          </p>

          <div className="education">

            <h3>Education</h3>

            <p>
              <strong>B.E. Computer Science and Engineering</strong>
            </p>

            <p>S.A. Engineering College, Chennai</p>

            <p>Expected Graduation: 2027</p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;