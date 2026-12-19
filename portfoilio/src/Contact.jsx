export default function Contact() {
    return (

        <div className="contact" id="Contact" >
            <div className="contact1">
                <div className="contactheader">
                    <h1>CONTACT</h1>
                    <p>“Let’s turn ideas into reality.”</p>
                    <ul className="contacticons">
                        <a href="https://www.instagram.com/anand_the_chaser_?igsh=ZmI4azVwejhxZGpu"><i className="fa-brands fa-instagram"></i></a>
                        <a href="https://www.linkedin.com/in/anand57?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"><i className="fa-brands fa-linkedin"></i></a>

                        <a href="https://github.com/Anand-S-07"><i className="fa-brands fa-github"></i></a>
                        <a href="#"><i className="fa-brands fa-twitter"></i></a>


                    </ul>


                </div>


                <div className="contactdetails" >
                    <p className="email">anand.57577@gmail.com</p>
                    <p className="phone">+91 81063105256</p>

                </div>

            </div>

            <div className="contactlinks" id="navlink">
                <ul>
                    <li>
                        <a href="#Home" >Profile</a>
                        <a href="#About" >About</a>
                        <a href="#MySkills" >Skills</a>
                        <a href="#Contact" >Contact</a>




                    </li>
                </ul>
            </div>

            <div className="address">
            <h4>📍 Location: </h4>
            <p>Kuppam, Chittor(Dist)</p>
            <p>517425</p>
            <p>Andhra Pradesh</p>
            </div>

        </div>
     


    )
}