import "./Skills.css";

function Skills() {
  const skills = [
    {
      title: "Frontend",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "Bootstrap",
        "Responsive Design",
      ],
    },

    {
      title: "Backend",
      items: ["Node.js", "Express.js", "REST APIs", "Authentication"],
    },

    {
      title: "Database",
      items: ["MongoDB", "MySQL"],
    },

    {
      title: "Programming",
      items: ["Java", "JavaScript", "Python"],
    },

    {
      title: "Tools",
      items: ["Git", "GitHub", "VS Code", "Postman", "Render", "Vercel"],
    },

    {
      title: "Core Subjects",
      items: [
        "Data Structures",
        "Algorithms",
        "DBMS",
        "Operating System",
        "Computer Networks",
      ],
    },
  ];

  return (
    <section className="skills" id="skills">
      <h2 className="section-title">
        My <span>Skills</span>
      </h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <h3>{skill.title}</h3>

            <div className="skill-list">
              {skill.items.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
