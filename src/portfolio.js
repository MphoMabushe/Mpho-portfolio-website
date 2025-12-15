import React from "react";
import 'bootstrap/dist/css/bootstrap.css';
import './portfolio.css';
import { library } from '@fortawesome/fontawesome-svg-core' 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

library.add(fas, far, fab)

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
  < div className="row">
 < div className="col-6">
    <h1 className="name">MPHO</h1>
     <h2 className="secondname">MABUSHE</h2>
    </div>
     < div className="col-6  rounded-circle shadow">
      <h3>FUN FACT</h3><h3>I learn complex stuff better when
        <br></br>incorporating them with music</h3>
  </div>
  </div>
  <div className="row">
    <div className="col-3">
  <ul class="social-links">
  <li><a href="mailto:wendyxmabushe@gmail.com" class="email-link"><FontAwesomeIcon icon="fa-solid fa-message" /></a></li>
  <li><a href="www.linkedin.com/in/mphomabushe" target="_blank" title="linkedin profile"><FontAwesomeIcon icon="fa-brands fa-linkedin" /></a></li>
  <li><a href="https://github.com/MphoMabushe" target="_blank" title="github profile"><FontAwesomeIcon icon="fa-brands fa-github" /></a></li>
  </ul>
</div>
<div className="col-3">
  <p>I'm a dedicated beginner software developer. 
    <br/>
    I thrive on the challenge of bringing website ideas to life,
    <br/>
     enjoying the process of transforming code into functional, 
     <br/>
     usable experiences</p>
    </div>
    <div className="col-3">
<img  src="/mphom.jpg" alt="mpho picture" title="Bio picture" className="portfolio-picture img-fluid rounded-circle shadow p-3 mb-5 bg-pink rounded "></img>
</div>
</div>
 </div>
);
}