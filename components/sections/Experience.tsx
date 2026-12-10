import SectionHeading from "../SectionHeading";
import { experience } from "../../data/experience";

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <SectionHeading kicker="Experience" title="Where I’ve put the work in."/>
      <div className="timeline">
        {experience.map((item, i) => (
          <article className="timeline-item" key={item.org}>
            <div className="timeline-dot">{i + 1}</div>
            <div className="timeline-content">
              <div className="timeline-top">
                <div><h3>{item.role}</h3><p>{item.org}</p></div>
                <span>{item.badge}</span>
              </div>
              <ul className="timeline-bullets">
                {item.bullets.map(b => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
