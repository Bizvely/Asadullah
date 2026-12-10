import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SectionHeading from "../SectionHeading";
import ContactForm from "../ContactForm";
import { profile, whatsappLink } from "../../data/profile";
import { budgetOptions, serviceOptions } from "../../data/options";

export default function StartProject() {
  return (
    <section className="section start-section" id="start-project">
      <SectionHeading kicker="Start a project" title="Tell me what you want to build." text="The more useful context you share, the more useful my first reply will be. Fields marked * are required."/>
      <div className="start-grid">
        <div className="start-form-card">
          <ContactForm whatsappNumber={profile.whatsappNumber} services={serviceOptions} budgets={budgetOptions}/>
        </div>
        <aside className="start-side">
          <div className="info-card">
            <div className="info-head"><span className="info-icon"><MapPin size={18}/></span><b>Based in</b></div>
            <h3>{profile.location}</h3>
            <p>Working with clients across Bangladesh and worldwide. For project enquiries, the brief form is the best place to start. For a quick question, email or WhatsApp works too.</p>
          </div>
          <div className="info-card">
            <div className="info-head"><span className="info-icon"><Clock3 size={18}/></span><b>Working hours</b></div>
            <ul className="info-list">
              <li><Clock3 size={16}/><span><b>Working hours</b><small>{profile.workingHours}</small></span></li>
              <li><MessageCircle size={16}/><span><b>Response time</b><small>{profile.responseTime}</small></span></li>
              <li><Mail size={16}/><span><b>Email</b><small>{profile.email}</small></span></li>
            </ul>
          </div>
          <div className="quick-card">
            <Phone size={22}/>
            <h3>Need a quick answer?</h3>
            <p>For a short question or an urgent project, WhatsApp is usually the fastest way to reach me.</p>
            <div className="quick-actions">
              <a href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a>
              <a href={`tel:+${profile.whatsappNumber}`}><Phone size={16}/> Call</a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
