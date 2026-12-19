import { Github, Linkedin, Dribbble, Mail, Phone, MapPin, ArrowUpRight, Download } from 'lucide-react';
import profileImg from '../../assets/profile_img2.png';
import resumePdf from "../../assets/Arun's-Resume-5.pdf";

// Same details as the Contact section.
const EMAIL = 'arunprasath2428@gmail.com';
const PHONE_DISPLAY = '+91 9345904651';
const PHONE_LINK = 'tel:+919345904651';
const LOCATION = 'Rasipuram, Tamilnadu';

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Works', id: 'works' },
  { label: 'Mindset', id: 'feedback' },
  { label: 'Hackathons & Ideas', id: 'blog' },
  { label: 'Contact', id: 'contact' },
];

const services = [
  'System Design & Architecture',
  'Web Application Design',
  'Mobile App Design',
  'Web Development',
  'Mobile Development',
  'Software Solutions',
];

const socials = [
  { label: 'GitHub', href: 'https://github.com/arunprasath1220', icon: <Github size={16} /> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arunprasath-p-0ab3aa352/', icon: <Linkedin size={16} /> },
  {
    label: 'X',
    href: 'https://x.com/arunprasatX',
    icon: (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  { label: 'Dribbble', href: 'https://dribbble.com/arunprasath1220', icon: <Dribbble size={16} /> },
];

// Smooth-scroll to a section, leaving room for the sticky navbar (80px).
const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  }
};

const columnTitle = 'font-sans text-xs font-bold tracking-widest uppercase text-white mb-6';
const linkStyle = 'text-sm text-neutral-400 hover:text-white transition-colors duration-200';

const Footer = () => {
  return (
    <footer className="w-full bg-black text-left border-t border-neutral-800 mt-auto">
      <div className="w-full max-w-[1200px] mx-auto px-8">

        {/* Main columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.2fr] gap-12 py-16">

          {/* Brand */}
          <div className="flex flex-col gap-6">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-3 w-fit cursor-pointer text-left"
              aria-label="Back to the top"
            >
              <img
                src={profileImg}
                alt="Arun Avatar"
                className="w-11 h-11 rounded-full border border-neutral-700 object-cover object-top grayscale"
              />
              <span className="flex flex-col">
                <span className="font-sans font-bold text-sm tracking-widest text-white uppercase">ARUNPRASATH</span>
                <span className="font-sans text-[10px] font-semibold tracking-wider text-neutral-400 uppercase">CREATIVE DEVELOPER</span>
              </span>
            </button>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              Full Stack Developer and CS engineering student turning ideas into scalable, user-centric products.
            </p>

            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 flex items-center justify-center border border-neutral-800 text-neutral-400 hover:text-black hover:bg-white hover:border-white hover:-translate-y-0.5 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h4 className={columnTitle}>Navigate</h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={linkStyle}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h4 className={columnTitle}>Services</h4>
            <ul className="flex flex-col gap-3">
              {services.map((name) => (
                <li key={name}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('services');
                    }}
                    className={linkStyle}
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={columnTitle}>Get in touch</h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a href={`mailto:${EMAIL}`} className={`${linkStyle} flex items-start gap-3 break-all`}>
                  <Mail size={16} className="mt-0.5 shrink-0 text-neutral-500" />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href={PHONE_LINK} className={`${linkStyle} flex items-start gap-3`}>
                  <Phone size={16} className="mt-0.5 shrink-0 text-neutral-500" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Rasipuram,+Tamil+Nadu"
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkStyle} flex items-start gap-3`}
                >
                  <MapPin size={16} className="mt-0.5 shrink-0 text-neutral-500" />
                  {LOCATION}
                </a>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 mt-8">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 bg-white text-black border border-white py-2.5 px-5 text-[10px] font-bold uppercase tracking-widest hover:bg-transparent hover:text-white transition-colors duration-300 cursor-pointer"
              >
                Hire me <ArrowUpRight size={14} />
              </button>
              <a
                href={resumePdf}
                download="Arun's-Resume.pdf"
                className="inline-flex items-center gap-2 bg-transparent text-neutral-300 border border-neutral-700 py-2.5 px-5 text-[10px] font-bold uppercase tracking-widest hover:border-white hover:text-white transition-colors duration-300 cursor-pointer"
              >
                Resume <Download size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 border-t border-neutral-900 py-6">
          <p className="font-mono text-[11px] text-neutral-500 text-center md:text-left">
            © {new Date().getFullYear()} ARUNPRASATH PANNEERSELVAM. ALL RIGHTS RESERVED.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-mono text-[11px] font-bold tracking-widest uppercase text-neutral-500 hover:text-white transition-colors duration-200 cursor-pointer"
          >
            MOVE TO TOP
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
