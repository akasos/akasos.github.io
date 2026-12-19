import { useState } from "react";
import { asset, hobbies, skills } from "../data";

export default function About() {
  const [hobbiesOpen, setHobbiesOpen] = useState(false);

  return (
    <section className="about-container" id="about">
      <div className="about-header"><h2>About</h2></div>
      <p className="about-text">
        Hey, I'm Austin and I enjoy writing code. Back in 2014 I took my first
        programming class and the rest is history. Currently, I'm a Software Engineer at the Department of Defense, where I specialize in web applications and ensuring agility in our projects.
        Whether it's tackling front-end or back-end tasks, I thrive on the collaborative spirit of working with others to achieve our goals.
        Beyond work, you'll find me running, tinkering on the piano, or playing softball with friends.
        I'm dedicated to pushing my limits daily and fostering continuous growth as a Software Engineer.
      </p>

      <div className="profile-pic-container">
        <div className="profile-pic-header">
          <i className="material-icons">face</i>
        </div>
        <img className="me-photo" alt="Austin Stephens" src={asset("img/other/photo_me_3.png")} />
      </div>

      <div className="hobbies-container">
        <div className="hobbies-header">
          <div className="dropbtn-hobbies" onClick={() => setHobbiesOpen((o) => !o)}>
            <span>Hobbies</span>
          </div>
          <span className="hobbies-title">Hobbies</span>
        </div>
        <div
          className="hobbies-wrapper"
          style={
            hobbiesOpen
              ? { display: "flex", marginTop: "10px", marginBottom: "30px" }
              : undefined
          }
        >
          {hobbies.map((h) => (
            <div className="hobby" key={h.label}>
              <img className="hobby-icon" src={asset(h.img)} alt={h.alt} />
              <p>{h.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="skills-container">
        <div className="skills-header">
          <p>Technical Skills</p>
          <p></p>
        </div>

        <div className="skills-wrapper">
          {skills.map((s) => (
            <div key={s.title}>
              <p className="skill-title">{s.title}</p>
              <div className="skill-box">
                <div className="skill" style={{ width: `${s.percent}%` }}>
                  <span>{s.percent}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="resume-wrapper">
          <a className="resume" href={asset("resume/AustinStephensResume.pdf")} target="_blank" rel="noreferrer">
            <i className="material-icons download-icon"> cloud_download</i>
            <span className="resume-text">Download Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
