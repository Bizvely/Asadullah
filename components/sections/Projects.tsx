import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "../SectionHeading";
import { projects } from "../../data/projects";

export default function Projects() {
  // Bizvely ফিচার্ড কার্ড + বাকি প্রজেক্ট = মোট সংখ্যা
  const total = projects.length + 1;

  return (
    <section className="section projects-section" id="projects">
      <SectionHeading kicker="Selected projects" title="A few things I’ve built." text="A mix of SaaS products, healthcare platforms, business websites and web applications."/>

      {/* ফিচার্ড: Bizvely */}
      <article className="featured-project">
        <div className="featured-image">
          <Image
            src="/bizvely-home.png"
            alt="Bizvely homepage preview"
            fill
            sizes="(max-width: 800px) 100vw, 55vw"
          />
        </div>
        <div className="featured-info">
          <div className="featured-label"><span/> FEATURED · MY SAAS PRODUCT</div>
          <h3>Bizvely</h3><p className="project-category">Bilingual business tools platform</p>
          <p>Designed, developed and launched a Bangla/English SaaS platform with 40+ free tools for small businesses, online sellers and freelancers.</p>
          <ul><li>Invoice, profit and COD calculators, courier sheets, PDF and image tools</li><li>Supabase authentication, PostgreSQL and Row Level Security</li><li>Deployed with Cloudflare; ongoing product and SEO improvements</li></ul>
          <div className="tags">{["React","TypeScript","Supabase","Cloudflare","AI-assisted SEO"].map(x=><span key={x}>{x}</span>)}</div>
          <a className="text-link" href="https://bizvely.com" target="_blank" rel="noreferrer">Explore Bizvely <ArrowUpRight size={17}/></a>
        </div>
      </article>

      {/* বাকি প্রজেক্ট: সবগুলো Bizvely-র মতো একই কার্ড, একটায় ছবি বামে, পরেরটায় ডানে */}
      <div className="project-stack">
        {projects.map((project, i) => (
          <article className={`featured-project${i % 2 === 0 ? " reverse" : ""}`} key={project.name}>
            <div className="featured-image">
              <Image
                src={project.image}
                alt={`${project.name} homepage preview`}
                fill
                sizes="(max-width: 900px) 100vw, 55vw"
              />
            </div>
            <div className="featured-info">
              <div className="featured-label"><span/> {String(i + 2).padStart(2, "0")} / {String(total).padStart(2, "0")}</div>
              <h3>{project.name}</h3>
              <p className="project-category">{project.category}</p>
              <p>{project.description}</p>
              <ul>{project.highlights.map(h => <li key={h}>{h}</li>)}</ul>
              <div className="tags">{project.stack.map(t => <span key={t}>{t}</span>)}</div>
              <div className="project-links">
                <a className="text-link" href={project.url} target="_blank" rel="noreferrer">View live site <ArrowUpRight size={15}/></a>
                {project.repos?.map(([label, url]) => <a className="repo-link" key={url} href={url} target="_blank" rel="noreferrer"><Github size={14}/>{label}</a>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
