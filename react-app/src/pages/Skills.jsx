
import { useState } from "react";
import "../skills.css";

const skills = [
  {
    name: "CSS",
    image: "/skills/Pasted image (9).png",
    description: "Styling pages: layouts, colors, fonts and designs that work on every screen.",
  },
  {
    name: "HTML",
    image: "/skills/Pasted image (10).png",
    description: "The structure of every web page: headings, text, links, images and forms.",
  },
  {
    name: "JAVASCRIPT",
    image: "/skills/Pasted image (11).png",
    description: "Making pages interactive: menus, form checks, filters and small apps.",
  },
  {
    name: "DATA",
    image: "/skills/Pasted image (12).png",
    description: "Working with lists and collections of information, and showing it on a page.",
  },
  {
    name: "LOOP",
    image: "/skills/Pasted image (13).png",
    description: "Repeating steps in code with for and forEach loops, instead of writing the same thing many times.",
  },
  {
    name: "DESIGN",
    image: "/skills/Pasted image (14).png",
    description: "Turning ideas into clear layouts, posters and screens before writing code.",
  },
];

function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section className="skills-page">
      <section className="skills-photo">
        <img
          src="/skills/Screenshot from 2026-10-01 17-14-38.png"
          alt="My skills"
        />
      </section>

      <section className="skills-right">
        <div className="skills-content">
          <h1 className="skills-title">My Skills</h1>

          <ul className="skill-grid">
            {skills.map((skill) => (
              <li key={skill.name}>
                <button
                  type="button"
                  className={`skill ${
                    selectedSkill?.name === skill.name ? "active" : ""
                  }`}
                  onClick={() => setSelectedSkill(skill)}
                >
                  <img
                    className="skill-icon"
                    src={skill.image}
                    alt=""
                  />
                  <span className="skill-name">{skill.name}</span>
                </button>
              </li>
            ))}
          </ul>

          {selectedSkill && (
            <div className="skill-detail">
              <h2>{selectedSkill.name}</h2>
              <p>{selectedSkill.description}</p>
            </div>
          )}
        </div>
      </section>
    </section>
  );
}

export default Skills;
