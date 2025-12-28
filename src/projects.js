import react from "react";
import '/.projects.css';

export default function Projects() {
    return(
    <div className="container">
<div className="row mb-5">
            <div className="col d-none d-lg-block">
                <img src="./reactapp.png" id="mpho-projects" alt="weather-project-preview" className="img-fluid rounded weather "></img>
                </div>
                <div className="col">
                    <div className="project-description">
                    <h2 className="mb-5">
                        weather project
                    </h2>
                    <p className="mb-5 text-muted description" >
                In this weather app project, users can enter any city name to get the 5-day weather forecast or simply click on the “Use Current Location” button to get their current location’s weather details, including temperature, wind speed, humidity, and more.  
                    </p>
                    <a href="https://mphoweatherapp.netlify.app/" target="_blank" title="weather project link" className="btn btn-branding-outline">Learn more</a>
                    </div>
                </div>
                <div className="row mt-5">
                    <div className="col">
                    <div className="project-description">
                        <h2 className="mb-5">
                            Guitar Lesson Website
                        </h2>
                        <p className="mb-5 text-muted description" >
                            The acoustic guitar is one of the most popular instruments for a reason. With it, countless artists have learned to express themselves through music. If this is your first time trying the guitar or the first instrument you've ever played, take heart
                        </p>
                        <a href="https://s3.amazonaws.com/shecodesio-production/challenge_submissions/files/002/115/019/original/learn_guitar.html?1709466622" target="_blank" title="guitar website link" className="btn btn-branding-outline">Learn more</a>
                     </div>
                        </div>
                    <div className="col d-none d-lg-block">
                        <img src="./signupwebsite.png" alt="guitar-app-preview"  className="img-fluid rounded"></img>
                        </div>
                        </div>
                        <div className="row mb-5">
            <div className="col d-none d-lg-block">
                <img src="./responsivewebsite" id="mpho-projects" alt="weather-project-preview" className="img-fluid rounded weather "></img>
                </div>
                <div className="col">
                    <div className="project-description">
                    <h2 className="mb-5">
                        weather project
                    </h2>
                    <p className="mb-5 text-muted description" >
                In this weather app project, users can enter any city name to get the 5-day weather forecast or simply click on the “Use Current Location” button to get their current location’s weather details, including temperature, wind speed, humidity, and more.  
                    </p>
                    <a href="https://mphoweatherapp.netlify.app/" target="_blank" title="weather project link" className="btn btn-branding-outline">Learn more</a>
                    </div>
                </div>
                      </div>
                      </div>
                      </div>
    );
}