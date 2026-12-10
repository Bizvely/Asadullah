import { ExternalLink, Github, Mail, MessageCircle } from "lucide-react";
import { profile, whatsappLink } from "../../data/profile";

export default function Footer() {
  return (
    <footer className="contact-section" id="contact">
      <div className="contact-glow"/>
      <div className="contact-inner"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let&apos;s build something<br/><span>useful together.</span></h2><p>For full-stack development opportunities, collaborations or project enquiries, feel free to get in touch.</p><div className="contact-actions"><a className="button primary" href={`mailto:${profile.email}`}><Mail size={17}/> Email me</a><a className="button secondary" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a><a className="button secondary" href="https://github.com/Bizvely" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a></div><div className="footer-meta"><span>© {new Date().getFullYear()} Md Asadullah</span><a href="https://asadullah.bizvely.com">asadullah.bizvely.com <ExternalLink size={13}/></a></div></div>
    </footer>
  );
}
