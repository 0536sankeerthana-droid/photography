import React from "react";
import { Link } from "react-router-dom";
import loginImage from './Images/Loginimage.png';
import "./Homepage.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaWhatsapp } from "react-icons/fa";
import Firstpage from "./Firstpage";
const Homepage = () => {
  return (
    <div className="homepage-container">
    
      <nav className="navbar">
        <div className="nav-left">
          {/* <button className="home-button">  HOME</button> */}
          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#portfolio">PORTFOLIO</a>
          <a href="#contact">CONTACT</a>
          <a href="#album">CLIENT ALBUM</a>
          <a href="#book">BOOK ONLINE</a>
        </div>
        <div className="nav-right">
          <img src={loginImage} alt="login-icon" />
          <Link to="/login">Log In</Link>
          {/* <a href="#login">Log In</a> */}
        </div>
      </nav>

      <div className="social-icons">
        
        <a 
          href="https://wa.me/919550278259?text=Hi%20THE MOMENT EDITS%2C%20I'm%20interested%20in%20your%20photography%20services" 
          target="_blank" 
          rel="noopener noreferrer"
          title="Chat on WhatsApp" >
            <FaWhatsapp />
        </a>

        <a
          href="https://www.instagram.com/scenes_by_bunty?igsh=Zzdkc24xNm44MGMx"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram />
        
        </a>
        <a><FaFacebookF /></a>
        
        <a><FaTwitter /> </a>       
      </div>

      
    </div>
  );
};

export default Homepage;
