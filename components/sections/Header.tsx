import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { whatsappLink } from "../../data/profile";

export default function Header() {
  return (
    <header className="site-header">
      <nav className="nav-wrap">
        <a className="brand" href="#home">
          {/* হেডারের লোগো: নতুন headshot থেকে কাটা গোল ছবি, চারপাশে হালকা gradient রিং */}
          <span
            className="brand-mark"
            style={{ borderRadius: "50%", overflow: "hidden", padding: 2 }}
          >
            <Image
              src="/nav-avatar.webp"
              alt="Md Asadullah"
              width={34}
              height={34}
              priority
              style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }}
            />
          </span>
          <span>Md Asadullah</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a>
        </div>
        <a className="nav-cta" href={whatsappLink} target="_blank" rel="noreferrer">Let&apos;s talk <ArrowUpRight size={16}/></a>
      </nav>
    </header>
  );
}
