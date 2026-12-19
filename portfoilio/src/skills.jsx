import Skillscard from "./skillscard";


export default function Skills(){
    return (

        <div id="MySkills" className="skills-container">
            
      <Skillscard
        title="FRONTEND"
        skills={["REACT", "HTML", "CSS", "JavaScript"]}
      />
        
      <Skillscard
        title="BACKEND"
        skills={["NODE.JS", "EXPRESS", "MONGODB", "PYTHON" ]}
      />

      <Skillscard
        title="TOOLS"
        skills={["GIT", "GITHUB", "VS CODE","AI" ]}
      />
    </div>
    );
}

