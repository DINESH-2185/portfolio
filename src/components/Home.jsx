import "../styles/Home.css";
import profile from "../assets/profile.jpeg";
import resume from "../assets/Resume.pdf";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <p className="greeting">Hi, I'm</p>

        <h1 className="name">
          DINESH <span>KUMAR</span>
        </h1>

        <h2 className="title">
          Aspiring Cloud & Machine Learning Engineer
        </h2>

        <p className="description">
          Passionate about building intelligent and cloud-based solutions
          using Python, Machine Learning, AWS, and modern web technologies.
          Continuously learning and building real-world applications to enhance
          my technical skills.
        </p>

        <div className="buttons">
          <a href={resume} download>
            <button className="btn-primary">
              Download Resume
            </button>
          </a>

          <a href="#contact">
            <button className="btn-secondary">
              Contact Me
            </button>
          </a>
        </div>

        {/* Social Icons */}
        <div className="social-icons">
          <a
            href="https://github.com/DINESH-2185"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/dinesh-kumar-v283921"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:dineshvenkat2128@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      <div className="home-image">
        <img src={profile} alt="Dinesh Kumar" />
      </div>
    </section>
  );
}

export default Home;