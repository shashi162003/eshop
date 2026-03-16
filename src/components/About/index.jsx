import React from "react";

function About() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">

        <div className="col-md-4 text-center">
          <img
            src="/mm.jpg"
            alt="profile"
            className="img-fluid rounded-circle"
            width="200"
          />
        </div>

        <div className="col-md-8">
          <h2>About Me</h2>
          <p>
            Hello! My name is <b>Shashi</b>. I am a passionate
            student interested in web development and
            software engineering.
          </p>

          <p>
            I am currently working as a <b>PDI Intern at Deloitte India</b>
            where I am learning modern development technologies and
            improving my problem solving skills.
          </p>

          <p>
            My interests include:
          </p>

          <ul>
            <li>Frontend Development (React, Bootstrap)</li>
            <li>Backend Development</li>
            <li>Learning new technologies</li>
            <li>Building real-world applications</li>
          </ul>

        </div>
      </div>
    </div>
  );
}

export default About;