/**
 * Application component
 *
 * To contain application wide settings, routes, state, etc.
 */

import React, { useState } from "react";

import Landing from "./Components/Landing";
import About from "./Components/About";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Home from "./Components/Home";
import Portfolio from "./Components/Portfolio";
import Hobbies from "./Components/Hobbies";
import Riddles from "./Components/Riddles";

import "./styles.css";

/**
 * This object represents your information. The project is set so that you
 * only need to update these here, and values are passed a properties to the
 * components that need that information.
 *
 * Update the values below with your information.
 *
 * If you don't have one of the social sites listed, leave it as an empty string.
 */
const siteProps = {
  name: "Ayomide Oyedele",
  title: "React & Front-End Developer || Aspiring Tech Innovator",
  email: "neyi.j.oyedele@gmail.com",
  gitHub: "https://github.com/neyiO1",
  linkedIn: "https://www.linkedin.com/in/oyedeleayomidethefastrisingdatascientist/",
};

// Softer, contrasting cool colors that are easier on the eyes
const primaryColor = "#0a1428";
const secondaryColor = "#3dd9e8";
const tertiaryColor = "#7b68ee";
const accentColor = "#5a9fd4";

const App = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [currentPage, setCurrentPage] = useState("home");

  const handleEnterSite = () => {
    setShowLanding(false);
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  if (showLanding) {
    return <Landing onEnter={handleEnterSite} />;
  }

  return (
    <div id="main">
      <Header onNavigate={navigateTo} />
      {currentPage === "home" && <Home name={siteProps.name} title={siteProps.title} onNavigate={navigateTo} />}
      {currentPage === "about" && <About />}
      {currentPage === "portfolio" && <Portfolio />}
      {currentPage === "hobbies" && <Hobbies />}
      {currentPage === "riddles" && <Riddles />}
      <Footer {...siteProps} primaryColor={primaryColor} />
    </div>
  );
};

export default App;
