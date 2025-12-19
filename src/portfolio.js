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
      <li> <a href="#about-mpho" title="About Mpho">Projects</a></li>
      <li> <a href="#mpho-projects" title="Mpho's work">Resume</a></li>
    </ul>
    </div>
  </nav>
  < div className="row">
 < div className="col-6">
 <h3 className="intro">Hi I am</h3>
    <h1 className="name">MPHO</h1>
     <h2 className="secondname ">MABUSHE</h2>
    </div>
     < div className="col-6 fun-fact ">
      <h3 className="fun-fact">FUN FACT</h3><h3>I learn complex stuff
         better <br></br>when incorporating <br></br>them with music</h3>
  </div>
  </div>
  <div className="row p-5 d-flex">
    <div className="col-3">
  <ul class="social-links">
  <li><a href="mailto:wendyxmabushe@gmail.com" class="email-link" rel="noreferrer"><FontAwesomeIcon icon="fa-solid fa-message" /></a></li>
  <li><a href="www.linkedin.com/in/mphomabushe" target="_blank" title="linkedin profile" rel="noreferrer"><FontAwesomeIcon icon="fa-brands fa-linkedin" /></a></li>
  <li><a href="https://github.com/MphoMabushe" target="_blank" title="github profile" rel="noreferrer"><FontAwesomeIcon icon="fa-brands fa-github" /></a></li>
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
<img  src="/mphom.jpg" alt="mpho" title="Bio picture" className="portfolio-picture img-fluid rounded-circle shadow p-3 mb-5 bg-pink rounded "></img>
</div>
<h1 className="p-2">My Projects</h1>
<div className="row d-flex justify-content-center projects">
  <img  src="/signupwebsite.png" alt="mpho" title="signupwebsite" className="col-3 d-flex projects-elements" ></img>
 <img  src="/reactapp.png" alt="mpho" title="reactapp"className="col-3 d-flex  projects-elements" ></img>
<img  src="/responsivewebsite.png" alt="mpho" title="responsivewebsite"className="col-3  projects-elements" ></img>
 </div>
 </div>
 <div>
  <button> MY RESUME</button>
  </div>
  <p>This project was coded by <a href="https://www.instagram.com/mphomabushe/">Mpho Mabushe</a>,is <a href="https://github.com/MphoMabushe">open-sourced on Github</a> and<a href="https://app.netlify.com/teams/mphomabushe/projects"> hosted on Netlify</a></p>
   </div>
);
}