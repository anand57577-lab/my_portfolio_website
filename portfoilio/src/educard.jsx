export default function Educationcard({
  acadamicname,
  acadamics = [],
  title = [],
  image = []
}) {
  return (
    <div className="cards">
      <div className="card-1">
        <div className="cardedu1">

          {/* Images */}
        <img src={image} alt={acadamicname} className="edu-img" />

          {/* Titles */}
          {Array.isArray(title) &&
            title.map((titleName, i) => (
              <h2 key={i} className="educard-group">
                {titleName}
              </h2>
            ))}

          {/* Academic details */}
          {acadamics.map((item, i) => (
            <div key={i} className="academic-item">
              <h4>
                Course: <span className="educard-title">{item.title}</span>{" "} <br /> <br />
                 {item.text}
              </h4>

             
              

              <span className="gradecolor">{item.grade}</span>
            </div>
          ))}

        </div>

        <h3 className="cardedu-title">{acadamicname}</h3>
      </div>
    </div>
  );
}
