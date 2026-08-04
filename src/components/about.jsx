import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <h2 className="section-title">
        About <span>Me</span>
      </h2>

      <div className="about-container">
        <div className="about-card">
          <h3>Who Am I?</h3>

          <p>
            I'm <strong>Nataksha Patyal</strong>, a passionate MERN Stack
            Developer currently pursuing my Master's in Computer Science at
            Walchand Institute of Technology, Solapur.
          </p>

          <p>
            I enjoy building responsive and scalable web applications using
            React, Node.js, Express.js and MongoDB. I continuously improve my
            Data Structures & Algorithms skills while developing real-world
            full-stack applications.
          </p>

          <p>
            My goal is to secure a Software Development role where I can solve
            challenging problems and contribute to impactful products.
          </p>
        </div>

        <div className="about-card">
          <h3>Education</h3>

          <div className="edu-box">
            <h4>Master of Computer Science</h4>
            <p>Walchand Institute of Technology, Solapur</p>
            <span>2024 - Present</span>
          </div>

          <div className="edu-box">
            <h4>Bachelor's Degree</h4>
            <p>Computer Science</p>
            <span>Completed</span>
          </div>
        </div>

        <div className="about-card">
          <h3>Quick Facts</h3>

          <ul>
            <li>💻 MERN Stack Developer</li>
            <li>🌐 Frontend & Backend Development</li>
            <li>📚 Data Structures & Algorithms</li>
            <li>⚛ React.js Enthusiast</li>
            <li>🟢 Node.js & Express.js</li>
            <li>🍃 MongoDB Database</li>
            <li>🚀 Open to Internship & Full-Time Roles</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
