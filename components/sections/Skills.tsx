import type { CSSProperties } from "react";
import SectionHeading from "../SectionHeading";
import TechChip from "../TechChip";
import { skillGroups } from "../../data/skills";

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <SectionHeading kicker="Tools of the trade" title="Technologies I work with." text="A practical toolkit across frontend, backend, data, security and deployment."/>
      <div className="skills-grid">
        {skillGroups.map(group => (
          <article className="skill-card" key={group.title} style={{ "--accent": group.accent } as CSSProperties}>
            <div className="skill-title"><span className="skill-icon"><group.icon size={20}/></span><h3>{group.title}</h3></div>
            <div className="tech-list">
              {group.items.map(item => <TechChip key={item.name} name={item.name} slugs={item.slugs} icon={item.icon}/>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
