import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Expand,
  FileText,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatedTimeline } from "./components/AnimatedTimeline";
import { GeographyIllustration } from "./components/GeographyIllustration";
import { HeroPortrait } from "./components/HeroPortrait";
import { ThemeToggle } from "./components/ThemeToggle";
import { certificates, cv, email, history, sections } from "./data";
const Viewer = lazy(() => import("./components/Viewer"));

function Header() {
  const [open, set] = useState(false);
  const [active, select] = useState("Home");
  useEffect(() => {
    function scroll() {
      const bottom =
        window.scrollY + innerHeight >= document.body.scrollHeight - 2;
      select(
        bottom
          ? "Contact"
          : sections
              .filter(
                (s) =>
                  document.getElementById(s)!.getBoundingClientRect().top <=
                  120,
              )
              .at(-1) || "Home",
      );
    }
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header onKeyDown={(e) => e.key === "Escape" && set(false)}>
      <div className="shell flex items-center justify-between h-20">
        <a href="#Home" className="brand" onClick={() => set(false)}>
          {/* <Globe2 size={31} strokeWidth={1.45} /> */}
          <img
            src="/profile.png"
            alt="Monsur Ahmed"
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-full object-cover object-top
               border-2 border-emerald-600
               transition-transform duration-300 hover:scale-110"
          />
          Monsur Ahmed
        </a>
        <button
          aria-expanded={open}
          aria-label="Toggle menu"
          className="lg:hidden"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "flex" : "hidden lg:flex"}>
          {sections.map((s) => (
            <a
              key={s}
              href={"#" + s}
              aria-current={active === s ? "location" : undefined}
              onClick={() => set(false)}
            >
              {s}
              {s === "Contact" && <ArrowUpRight size={17} />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  const [doc, show] = useState<typeof cv | null>(null);
  return (
    <>
      <Header />
      {/* Day and Night Mode Toggle */}
      <ThemeToggle />
      <main>
        {/* Home Section */}
        {/* <section id="Home">
          <div className="shell relative">
            <div className="label flex gap-2 items-center">
              <MapPin size={16} />
              Chandpur, Bangladesh
            </div>
            <h1>Monsur Ahmed</h1>
            <h2>Geography & Environment</h2>
            <p className="mt-5 max-w-121.25">
              I’m a lecturer and researcher exploring sustainable development
              through GIS, field research and education in Bangladesh.
            </p>
            <div className="flex gap-3 mt-8 flex-wrap">
              <a className="btn primary" href="#Research">
                Explore research <ArrowDown size={17} />
              </a>
              <button className="btn" onClick={() => show(cv)}>
                <FileText size={17} />
                View CV
              </button>
              <a
                href="https://orcid.org/0009-0001-6596-2505"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Monsur Ahmed's ORCID profile"
                className="btn inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <img
                  src="https://orcid.org/sites/default/files/images/orcid_16x16.png"
                  alt=""
                  width={20}
                  height={20}
                />
                ORCID iD
                <ArrowUpRight size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/monsur-ahmed-032876455/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Monsur Ahmed's LinkedIn profile"
                className="btn inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  fill="#0A66C2"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section> */}
        {/* Home Section */}
        <section id="Home">
          <div className="shell hero-layout">
            {/* Left column — Personal information */}
            <div className="hero-information">
              {/* Location */}
              <div className="label flex gap-2 items-center">
                <MapPin size={16} />
                Chandpur, Bangladesh
              </div>

              {/* Name */}
              <h1>Monsur Ahmed</h1>

              {/* Profession */}
              <h2>Geography & Environment</h2>

              {/* Introduction */}
              <p className="mt-5 max-w-121.25">
                I’m a lecturer and researcher exploring sustainable development
                through GIS, field research and education in Bangladesh.
              </p>

              {/* Action buttons */}
              <div className="flex gap-3 mt-8 flex-wrap">
                {/* Research */}
                <a className="btn primary" href="#Research">
                  Explore research
                  <ArrowDown size={17} />
                </a>

                {/* CV */}
                <button type="button" className="btn" onClick={() => show(cv)}>
                  <FileText size={17} />
                  View CV
                </button>

                {/* ORCID Profile */}
                <a
                  href="https://orcid.org/0009-0001-6596-2505"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Monsur Ahmed's ORCID profile"
                  className="btn inline-flex items-center gap-2
                     transition-all duration-300
                     hover:-translate-y-1 hover:shadow-md"
                >
                  <img
                    src="https://orcid.org/sites/default/files/images/orcid_16x16.png"
                    alt=""
                    width={20}
                    height={20}
                  />
                  ORCID iD
                  <ArrowUpRight size={16} />
                </a>

                {/* LinkedIn Profile */}
                <a
                  href="https://www.linkedin.com/in/monsur-ahmed-032876455/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Monsur Ahmed's LinkedIn profile"
                  className="btn inline-flex items-center gap-2
                     transition-all duration-300
                     hover:-translate-y-1 hover:shadow-md"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={20}
                    height={20}
                    viewBox="0 0 24 24"
                    fill="#0A66C2"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            {/* Right column — Profile portrait */}
            <HeroPortrait />
          </div>
        </section>

        {/* About */}
        {/* <section id="About" className="shell about">
          <img src="Monsur_Ahmed_DP.jpg" alt="Monsur Ahmed" />
          <div>
            <div className="label">About me</div>
            <h2>Teaching and fieldwork</h2>
            <p>
              I teach at KFT Collegiate School in Matlab South. My work connects
              the questions I ask in the classroom with the places I study, from
              rural schools in Chandpur to urban communities in Dhaka and
              Comilla.
            </p>
            <div className="flex gap-2 flex-wrap mt-5">
              {[
                "GIS & remote sensing",
                "SPSS",
                "KoboToolbox",
                "Zotero",
                "LaTeX",
              ].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        </section> */}
        {/* About Section */}
        <section id="About" className="shell about">
          {/* Left column — Animated geography illustration */}
          <GeographyIllustration />

          {/* Right column — Biography */}
          <div>
            <div className="label">About me</div>

            <h2>Teaching and fieldwork</h2>

            <p>
              I teach at KFT Collegiate School in Matlab South. My work connects
              the questions I ask in the classroom with the places I study, from
              rural schools in Chandpur to urban communities in Dhaka and
              Comilla.
            </p>

            {/* Technical skills */}
            <div className="flex gap-2 flex-wrap mt-5">
              {[
                "GIS & remote sensing",
                "SPSS",
                "KoboToolbox",
                "Zotero",
                "LaTeX",
              ].map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Reseaech, Experience and Education Section */}
        {/* {history.map(({ title, entries }) => (
          <section key={title} id={title} className="shell groupRow">
            <h2>{title}</h2>
            <div>
              {entries.map(([date, name, text]) => (
                <article key={name}>
                  <div className="label">{date}</div>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>
        ))} */}
        {/* New Research, Experience and Education */}
        {history.map(({ title, entries }) => (
          <AnimatedTimeline key={title} title={title} entries={entries} />
        ))}

        {/* Certificates Section */}
        <section
          className="shell py-20 border-t border-black/10"
          id="Certificates"
        >
          <h2>Certificates</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {certificates.map((c) => (
              <button className="cert" key={c.file} onClick={() => show(c)}>
                <img loading="lazy" src={c.thumbnail} alt="" />
                <strong>
                  {c.title}
                  <Expand size={16} />
                </strong>
              </button>
            ))}
          </div>
        </section>
      </main>
      <footer id="Contact">
        <div className="shell py-16">
          <div className="label">Contact</div>
          <h2>Get in touch</h2>
          <a
            href={"mailto:" + email}
            className="inline-flex items-center gap-1 underline underline-offset-4"
          >
            {email}
            <ArrowUpRight size={18} />
          </a>
          <a href="#Home" className="flex gap-2 mt-12 text-sm">
            Back to top <ArrowUp size={18} />
          </a>
        </div>
      </footer>
      {doc && (
        <Suspense
          fallback={
            <div className="fixed inset-0 bg-white/80 grid place-items-center">
              Opening viewer…
            </div>
          }
        >
          <Viewer {...doc} close={() => show(null)} />
        </Suspense>
      )}
    </>
  );
}
