import logo from './logo.svg';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Homepage from './Homepage';
import Aboutpage from './Aboutpage';
import Portfoliopage from './Portfoliopage';
import Contactpage from './Contactpage';
import Clientalbum from './Clientalbum';
import Onlineappointment from './Onlineappointment';
import Firstpage from './Firstpage';
import Loginpage from './Loginpage';

function App() {


  return (
    
    <Routes>
      <Route path="/login" element={<Loginpage />} />
      <Route
        path="/"
        element={
          <>
            <Homepage />
            <div id="home" className="section-gap">
              <Firstpage />
              </div>
            <div id="about" className="section-gap">
              <Aboutpage />
              </div>
            <div id="portfolio" className="section-gap">
              <Portfoliopage />
              </div>
            <div id="contact" className="section-gap">
              <Contactpage />
              </div>
            <div id="album" className="section-gap">
              <Clientalbum />
              </div>
            <div id="book" className="section-gap">
              <Onlineappointment />
              </div>
          </>
        }
      />
    </Routes>



  );
  // return <Homepage/>
  // return <Aboutpage/>
}

export default App;
