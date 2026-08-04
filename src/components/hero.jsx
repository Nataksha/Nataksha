import resume from "../assets/resume.pdf";

import "./hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hello">👋 Hello, I'm</p>

        <h1>
          Nataksha <span>Patyal</span>
        </h1>

        <h2>Full Stack MERN Developer</h2>

        <p className="hero-desc">
          Passionate MERN Stack Developer with experience building responsive,
          scalable and user-friendly web applications using React, Node.js,
          Express.js and MongoDB.
        </p>

        <div className="hero-buttons">
          <a href={resume} download className="btn primary">
            Download Resume
          </a>

          <a
            href="https://github.com/Nataksha"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/nataksha-patyal-09b040316"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
