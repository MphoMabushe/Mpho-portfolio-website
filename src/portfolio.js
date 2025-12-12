import React from "react";
import 'bootstrap/dist/css/bootstrap.css'; 

import './portfolio.css';

 
export default function Portfolio(props) {       
     return(
     <div className="container-fluid">
  <nav>
      <div className="d-flex justify-content-between">

    <img src="/mlogo.png" alt="Mpho logo" title="Homepage" className="logo ">
    </img>
    <ul>

      <li className="active"> <a href="index.html" title="Homepage">Home</a></li>
      <li> <a href="#about-mpho" title="About Mpho">About</a></li>
      <li> <a href="#mpho-projects" title="Mpho's work">Projects</a></li>
      <li> <a href="#mpho-portfolio" title="Modelling page">Modelling</a></li>
      <li> <a href="#contact-me" title="Mpho's Contact details">Contact</a></li>
    </ul>
    </div>
  </nav>
    <p>MPHO</p>
     <p>MABUSHE</p>
  </div>);
}