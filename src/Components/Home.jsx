/**
 * Home component
 *
 * The section at the top of the page to display image of your
 * choice, name and title that describes your career focus.
 */

import React from "react";
import arrowSvg from "../images/down-arrow.svg";
import profileImg from "../images/profile.jpg";
import PropTypes from "prop-types";

/**
 * Home background image
 */
import image from "../images/motion-background.jpg";

const imageAltText = "purple and blue abstract background";

const Home = ({ name, title, onNavigate }) => {
  const handleArrowClick = () => {
    if (onNavigate) {
      onNavigate("about");
    }
  };

  return (
    <section id="home" className="min-height">
      <img className="background" src={image} alt="" />
      <div style={{ 
        position: "absolute", 
        top: "50%", 
        left: "50%", 
        transform: "translate(-50%, -50%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "2rem",
        width: "90%",
        maxWidth: "1000px",
        marginTop: "2rem",
        animation: "slideInFromLeft 1s ease-out forwards"
      }}>
        <div style={{
          flex: 1,
          textAlign: "left",
          animation: "slideInFromRight 1s ease-out forwards"
        }}>
          <h1 style={{
            animation: "smoothWave 4s ease-in-out infinite"
          }}>{name}</h1>
          <h2 style={{
            animation: "smoothWave 4s ease-in-out infinite 0.2s"
          }}>{title}</h2>
        </div>
        <div style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          animation: "slideInFromRight 1s ease-out forwards"
        }}>
          <img 
            src={profileImg} 
            alt={name}
            style={{
              width: "300px",
              height: "300px",
              borderRadius: "15px",
              border: "3px solid #3dd9e8",
              boxShadow: "0 0 30px rgba(61, 217, 232, 0.5)",
              objectFit: "cover",
              animation: "float 3s ease-in-out infinite"
            }}
          />
        </div>
      </div>
      <div 
        style={{ 
          position: "absolute", 
          bottom: "3rem", 
          left: "50%",
          transform: "translateX(-50%)",
          cursor: "pointer" 
        }}
        onClick={handleArrowClick}
        title="Click to scroll down"
      >
        <img 
          src={arrowSvg} 
          style={{ 
            height: "3rem", 
            width: "3rem", 
            animation: "bounce 2s infinite" 
          }} 
          alt={imageAltText} 
        />
      </div>
    </section>
  );
};

Home.defaultProps = {
  name: "",
  title: "",
  onNavigate: null,
};

Home.propTypes = {
  name: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  onNavigate: PropTypes.func,
};

export default Home;
