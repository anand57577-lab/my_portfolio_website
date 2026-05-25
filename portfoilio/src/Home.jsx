import dp from "./assets/dp.jpeg";
import Resume from "./assets/projects/Resume.pdf";

export default function Home() {
  return (
    <section className="hero" id = "Home">
      <div className="header"><h1>PORTFOLIO</h1></div>
     
      <div className="image">
        <img className="hero-image" src={dp} alt="profile picture" />
      </div>

      <div className="home">
        <p className="p">Hi I'm</p>

        <h1 className="hero-name">S Anand </h1>

        <h1 className="hero-role">
          WEB DEVELOPER
        </h1>
        <h1>& AI-EXPLORER</h1>

        <p className="hero-tagline">
         I build scalable, user-focused web applications where clean code meets creative design.
        </p>
        
        <ul className="icons">
          <a href="https://www.instagram.com/anand_the_chaser_?igsh=ZmI4azVwejhxZGpu"><i className="fa-brands fa-instagram"></i></a>
          <a href="https://www.linkedin.com/in/anand57"><i className="fa-brands fa-linkedin"></i></a>
          <a href="https://github.com/Anand-S-07"><i className="fa-brands fa-github"></i></a>
          <a href="#"><i className="fa-brands fa-twitter"></i></a>


        </ul>
      
          <div className="hero-buttons">
            <a href={Resume} className="btn primary">View Resume</a>
            <a href="#Contact" className="btn secondary">Contact Me</a>
          </div>
          </div>
    </section>
  );
}