export default function Skillscard({ title, skills }) {
    return (

        <div className="cards">
            <div className="card-1">
                <div className="card1">
                    {skills.map((skill, i) => (
                        <h3 key={i}>{skill}</h3>
                    ))}

                </div>
                <h2 className="card1-title">{title}</h2>
            </div>
        </div>
    );

}

