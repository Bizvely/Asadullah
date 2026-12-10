import Image from "next/image";
import { BriefcaseBusiness, HeartPulse, ShieldCheck } from "lucide-react";
import SectionHeading from "../SectionHeading";

export default function About() {
  return (
    <section className="section about-section" id="about">
      <SectionHeading kicker="A little about me" title="From idea to a working product." text="I enjoy solving practical problems with clean interfaces, reliable backend logic and thoughtful product details."/>
      <div className="about-layout">
        <div className="about-photo">
          <Image src="/about-workspace.webp" alt="Md Asadullah working on a laptop" width={1000} height={1250} sizes="(max-width: 900px) 100vw, 380px"/>
        </div>
        <div className="about-grid">
          <article className="about-feature"><div className="feature-icon"><BriefcaseBusiness/></div><h3>I build end-to-end</h3><p>From responsive frontend interfaces to APIs, database integration, authentication and deployment.</p></article>
          <article className="about-feature"><div className="feature-icon"><HeartPulse/></div><h3>I work on real use cases</h3><p>Business tools, healthcare services, caregiver recruitment, training platforms and marketplaces.</p></article>
          <article className="about-feature"><div className="feature-icon"><ShieldCheck/></div><h3>I value the fundamentals</h3><p>Input validation, access control, secure cookies, database rules, performance and usability.</p></article>
        </div>
      </div>
    </section>
  );
}
