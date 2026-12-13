import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import MobileMenu from "../MobileMenu";
import { whatsappLink } from "../../data/profile";
import { mobileExtraItems, navItems } from "../../data/nav";

export default function Header() {
  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main">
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
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </div>
        <a className="nav-cta" href={whatsappLink} target="_blank" rel="noreferrer">Let&apos;s talk <ArrowUpRight size={16}/></a>
        {/* ফোনের জন্য hamburger মেনু (বড় স্ক্রিনে লুকানো থাকে) */}
        <MobileMenu items={[...navItems, ...mobileExtraItems]} ctaHref={whatsappLink} />
      </nav>
    </header>
  );
}
