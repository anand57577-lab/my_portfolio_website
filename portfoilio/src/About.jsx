import Skills from "./Skills";
import Educationjourney from "./edujourney";   

export default function About(){
    return(
        <section id="About">
       
            <h2 className="card-title">ABOUT ME</h2>
             <p className="card-para">Hello! I'm Anand S, a passionate web developer with a knack for creating dynamic and user-friendly web applications. With a strong foundation in both front-end and back-end technologies, I strive to build seamless digital experiences that captivate users and drive engagement.</p>
      <div className="grow1">
        <h1>Educational Journey</h1>
        <a href="#Home">Profile</a>
        
        <div className="s">
           
              <Educationjourney></Educationjourney>
         
        </div>
      </div>

        <div className="grow2">
            <h1>SKILLS</h1>
            <div className="s">
        <Skills></Skills>
        </div>
        </div>
       

        </section>
    )
}