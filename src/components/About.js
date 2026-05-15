import React from "react";
import "./About.css";

function About({ text }) {
  return (
    <section className="about">
      <h2>About</h2>
      <p>{text}</p>
    </section>
  );
}

export default About;
