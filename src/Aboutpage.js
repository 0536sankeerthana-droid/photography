import React from "react";
import { motion } from "framer-motion";
import "./Aboutpage.css";
const Aboutpage = () => {
  return (
    <section id="about" className="about-container">
    <div className="Aboutcontainer">
      <div className="leftcon">

      </div>
      <div className="rightcon">

      <h1 className="about-title">About me</h1>
      <hr className="divider" />

      <div className="about-text">
        <p>
          I'm a paragraph. Click here to add your own text and edit me. It’s easy. 
          Just click “Edit Text” or double click me to add your own content and make 
          changes to the font. Feel free to drag and drop me anywhere you like on your 
          page. I’m a great place for you to tell a story and let your users know a little 
          more about you.
        </p>
        <p>
          This is a great space to write long text about your company and your services. 
          You can use this space to go into a little more detail about your company.
        </p>
        <p>
          Talk about your team and what services you provide. Tell your visitors the story 
          of how you came up with the idea for your business and what makes you different 
          from your competitors. Make your company stand out and show your visitors who 
          you are.
        </p>
      </div>

      <button className="book-button">
        BOOK A SESSION <span className="arrow">→</span>
      </button>



      </div>
        
    </div>
    </section>
  );
};

export default Aboutpage;




{/* <motion.div
className="about-page"
initial={{ x: "100vw", opacity: 0 }}
animate={{ x: 0, opacity: 1 }}
exit={{ x: "-100vw", opacity: 0 }}
transition={{ type: "spring", stiffness: 60 }}
>
<h1>About Us</h1>
<p>This is the About Page that slides in after the Homepage.</p>
</motion.div> */}