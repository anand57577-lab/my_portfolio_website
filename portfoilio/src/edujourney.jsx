import Educationcard from "./educard";

import kare from "./assets/kare.png";import kjc from "./assets/kjc.png";
import mcs from "./assets/mcs.png";

export default function Educationjourney({ acadamicname, acadamics }) {
  return (
    <div className="edu-list">
      

       
       <Educationcard
        acadamicname="Kalasalingam University"
        image = {kare}
        title={["B.Tech"]}
        acadamics={[
          {
            title: " CSE(AIML)",
            text: "Completion of Graduation in 2028",
            grade: "CGPA: 9.26"
          }
        ]}
      />

      <Educationcard
        acadamicname="Kuppam Junior College"
        image = {kjc}
        title={["Intermediate"]}
        acadamics={[
          {
            title: " MPC",
            text: "Completion of Intermediate in 2024",
            grade: "CGPA: 9.28"
          }
        ]}
      />


      <Educationcard
        acadamicname="Montfort Centarnary School"
        image = {mcs}
        title={["SSLC"]}
        acadamics={[
          {
            title: " 10th",
            text: "Completion of SSLC in 2022",
            grade: "CGPA: 84.48"
          }
        ]}
      />

    </div>

  );
}