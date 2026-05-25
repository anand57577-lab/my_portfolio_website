
import SmartHelmetPDF from "./assets/projects/SmartHelmet.pdf";

export default function Projects() {
    return (
        <div id="projects">
            <div className="prosublist">

                <h1> My Projects List </h1>


                <div className="prolist">

                    <div className="pro1">
                        <a href="#" >
                        <p> IOT- BASED SAMRT HELMET IGNITION SYSTEM</p>
                        </a>

                        <div className="do">
                                <a href={SmartHelmetPDF} >View PDF</a>
                        </div>
                    </div>

                    <div className="pro1">
                        <a href="#">
                        <p className="pp"> INFLUENCER CAMPIGN MANAGER WEB APPLICATION</p>
                        </a>

                        <div className="do1">
                                <a href="https://infoziant-campign-manager1-aha4.vercel.app/" >View page</a>
                        </div>
                    </div>

                    <div className="pro2">
                        <p>Not Listed Yet!!</p>
                    </div>

                </div>

            </div>
        </div>


    );

}