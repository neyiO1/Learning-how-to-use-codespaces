/**
 * Portfolio component
 *
 * Highlights some of  your creations. These can be designs, websites,
 * open source contributions, articles you've written and more.
 *
 * This is a great area for you to to continually add to and refine
 * as you continue to learn and create.
 */

import React from "react";

/**
 * Desk image
 *
 * Below is a sample desk image. Feel free to update this to an image of your choice,
 * updating below imageAltText to string that represents what you see in that image.
 *
 * Need an image? Check out https://unsplash.com to download a photo you
 * freely use on your site.
 */
import image from "../images/design-desk.jpeg";

const imageAltText = "desktop with books and laptop";

/**
 * Project list
 *
 * An array of objects that will be used to display for your project
 * links section. Below is a sample, update to reflect links you'd like to highlight.
 */
const projectList = [
  {
    title: "JAMB Tutorials Follow Up Coaching",
    description:
      "Served as a Follow Up Coach, increasing student pass rate by 35% over three months through personalized guidance and support.",
    url: "#",
  },
  {
    title: "Coding Projects with HTML, CSS, and React",
    description:
      "Completed ten coding projects using HTML, CSS, and React in under six months, showcasing rapid learning and execution.",
    url: "#",
  },
  {
    title: "Hackathon Participations",
    description:
      "Participated in five hackathons, winning two major awards for web development solutions as an MLH Hacker and Hack Club member.",
    url: "#",
  },
  {
    title: "Class Representative Leadership",
    description:
      "Led a team of 150 students as class representative for the Elite Nexus at UNILAG, balancing leadership with collaboration.",
    url: "#",
  },
];

const Portfolio = () => {
  return (
    <section className="padding" id="portfolio">
      <h2 style={{ textAlign: "center", animation: "slideInFromLeft 0.8s ease-out forwards" }}>Portfolio</h2>
      <div style={{ display: "flex", flexDirection: "row", paddingTop: "3rem", animation: "slideInFromRight 0.8s ease-out forwards" }}>
        <div style={{ maxWidth: "40%", alignSelf: "center" }}>
          <img
            src={image}
            style={{ 
              height: "90%", 
              width: "100%", 
              objectFit: "cover",
              borderRadius: "10px",
              boxShadow: "0 0 20px rgba(61, 217, 232, 0.3)"
            }}
            alt={imageAltText}
          />
        </div>
        <div className="container">
          {projectList.map((project) => (
            <div className="box" key={project.title}>
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                <h3 style={{ flexBasis: "40px" }}>{project.title}</h3>
              </a>
              <p className="small">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
