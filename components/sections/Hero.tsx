import Image from "next/image";
import { ArrowDown, Code2, Database, Download, Mail, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { profile, whatsappLink } from "../../data/profile";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="availability"><span/> Open to remote & on-site opportunities</div>
          <p className="hero-kicker"><Sparkles size={15}/> Building useful digital products</p>
          <h1>Hi, I&apos;m <span>Md Asadullah.</span><br/>I build web products<br/><em>that work.</em></h1>
          <h2>{profile.role} <span>|</span> {profile.specialty}</h2>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <ArrowDown size={17}/></a>
            <a className="button secondary" href="/cv.pdf" download><Download size={17}/> Download CV</a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={15}/>{profile.location}</span>
            <a href={`mailto:${profile.email}`}><Mail size={15}/>{profile.email}</a>
            <a href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={15}/>WhatsApp: {profile.whatsappDisplay} ({profile.whatsappUsername})</a>
          </div>
        </div>
        <div className="hero-visual">
          {/* ছবির পেছনের ঘুরতে থাকা সাজসজ্জা (শুধু ডিজাইনের জন্য) */}
          <div className="hero-orbit" aria-hidden="true"><span/><span/></div>
          <div className="portrait-frame"><Image src="/hero-headshot.webp" alt="Md Asadullah, full-stack web developer" width={1200} height={1400} priority className="portrait"/></div>
          <div className="hero-stamp">BUILD<br/>· SHIP ·<br/>IMPROVE</div>
          {/* ছবির বাইরের দিকে ভাসমান ২টি ট্যাগ (শুধু বড় স্ক্রিনে; ছবি যেন ঢাকা না পড়ে) */}
          <div className="hero-chips" aria-hidden="true">
            <span className="hero-chip chip-a"><i><Code2 size={14}/></i>React</span>
            <span className="hero-chip chip-b"><i><Database size={14}/></i>Supabase</span>
          </div>
        </div>
      </div>
      <div className="hero-bottom"><span>SELECTED WORK & CAPABILITIES</span><span>BARISHAL, BANGLADESH</span></div>
    </section>
  );
}
