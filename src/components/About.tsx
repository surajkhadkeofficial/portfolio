import "./styles/About.css";
import { config } from "../config";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">{config.about.title}</h3>
        <div className="about-paragraphs">
          {config.about.paragraphs.map((paragraph, index) => (
            <p className="para" key={index}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="about-highlights" aria-label="Core skills">
          {config.about.highlights.map((skill, index) => (
            <span className="about-tag" key={index}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
