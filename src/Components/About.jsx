/**
 * About component
 *
 * Space for you to describe more about yourself.
 */

import React from "react";

/**
 * About background image
 *
 * Below is a sample image. Upload the image of your choice into the "images"
 * directory and import here for use. Then, set imageAltText to string that 
 * represents what you see in that image.
 *
 * Need an image? Check out https://unsplash.com to download a image you
 * freely use on your site.
 */
import image from "../images/motion-background.jpg";

const imageAltText = "purple and blue abstract background";

/**
 * Sort description that expands on your title on the Home component.
 */
const description =
  "I'm a Computer Science student at the University of Lagos (UNILAG) with a passion for software engineering, artificial intelligence, and making complex concepts accessible. Alongside my rigorous coursework, I serve as a Follow up Coach for Ajaks Tutorials, guiding students through their JAMB preparation. As an aspiring AI/ML Engineer, Full-Stack Developer, and Data Scientist, I am actively building a versatile technical foundation.";

/**
 * List of some of skills or technologies you work on, are learning,
 * passionate about, or enjoy,
 */
const skillsList = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Python",
  "SQL",
  "Power BI",
  "Web Development",
  "AI/ML",
  "Data Science",
  "DevOps",
  "Low/No-Code Platforms",
];

/**
 * Use this to give more information about what you are passionate about,
 * how you best work, or even a quote. This will help someone learn more
 * about you on a professional level.
 */
const detailOrQuote =
  "I am passionate about solving problems in new creative ways to drive innovation. By leveraging my technical experience, I continually look for new and better ways to make tech accessible by all. Beyond the IDE and textbooks, I bring diverse skills and experiences to the table, including leadership as Class Representative and coaching students.";

const About = () => {
  return (
    <section className="padding" id="about">
      <img className="background" src={image} alt={imageAltText} />
      <div
        style={{
          backgroundColor: "rgba(10, 20, 40, 0.7)",
          color: "#3dd9e8",
          width: "50%",
          padding: "4rem",
          margin: "3rem auto",
          textAlign: "center",
          border: "1px solid #3dd9e8",
          boxShadow: "0 0 20px rgba(61, 217, 232, 0.2)",
          animation: "slideInFromLeft 0.8s ease-out forwards"
        }}
      >
        <h2>About Myself</h2>
        <p className="large">{description}</p>
        <hr />
        <ul
          style={{
            textAlign: "left",
            columns: 2,
            fontSize: "1.25rem",
            margin: "2rem 3rem",
            gap: "3rem",
          }}
        >
          {skillsList.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <hr />
        <p style={{ padding: "1rem 3rem 0" }}>{detailOrQuote}</p>
      </div>
    </section>
  );
};

export default About;
