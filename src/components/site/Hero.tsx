import Link from "next/link";

const capabilities = [
  ["01", "Website design", "A clearer path from first impression to enquiry."],
  ["02", "Business systems", "Tools built around the way you actually work."],
  ["03", "Website care", "A dependable home for your next improvement."],
] as const;

export default function Hero() {
  return (
    <section className="hero section-frame" id="top">
      <div className="studio-hero-grid">
        <div className="hero-copy">
          <p className="eyebrow studio-kicker"><i aria-hidden="true" /> Independent design & development · Jamaica</p>
          <h1>Make your<br className="studio-break" /> website<br className="studio-break" /> <em>work harder.</em></h1>
          <p className="hero-lede">
            AstroCodes builds distinctive websites and tailored business systems. Design that earns a second look.
            Software that makes the everyday work easier.
          </p>
          <div className="button-row">
            <Link className="button" href="#brief">Start a project <span aria-hidden="true">↗</span></Link>
            <Link className="button button-secondary" href="#work">Explore the work <span aria-hidden="true">↓</span></Link>
          </div>
          <p className="studio-hero-foot">Founder-led studio <span>·</span> Jamaica & remote</p>
        </div>
        <div className="studio-orbit" aria-hidden="true">
          <div className="orbit-top"><span>ASTRO / DESIGN SYSTEM</span><span>01 — 03</span></div>
          <div className="orbit-grid">
            <svg viewBox="0 0 480 420" fill="none" role="presentation">
              <defs>
                <radialGradient id="orbitGlow"><stop stopColor="#b6fa3d" stopOpacity=".24"/><stop offset="1" stopColor="#b6fa3d" stopOpacity="0"/></radialGradient>
                <linearGradient id="orbitLine"><stop stopColor="#c8f545"/><stop offset="1" stopColor="#7c86b8" stopOpacity=".25"/></linearGradient>
              </defs>
              <circle cx="240" cy="210" r="184" stroke="#303740" strokeDasharray="3 8"/>
              <circle cx="240" cy="210" r="154" stroke="#3d464c"/>
              <circle cx="240" cy="210" r="105" stroke="#506046"/>
              <circle cx="240" cy="210" r="150" fill="url(#orbitGlow)"/>
              <ellipse className="orbit-ellipse" cx="240" cy="210" rx="210" ry="70" transform="rotate(-28 240 210)" stroke="url(#orbitLine)" strokeWidth="1.3"/>
              <ellipse cx="240" cy="210" rx="188" ry="68" transform="rotate(34 240 210)" stroke="#7c86b8" strokeOpacity=".62"/>
              <path d="M240 24v372M54 210h372" stroke="#536157" strokeDasharray="3 8"/>
              <circle cx="77" cy="290" r="5" fill="#c8f545"/><circle cx="377" cy="126" r="4" fill="#c8f545"/>
              <circle cx="369" cy="313" r="3" fill="#b8badf"/>
              <path d="M240 133l18 53 54 24-54 22-18 55-18-55-54-22 54-24z" fill="#c8f545"/>
              <circle cx="240" cy="210" r="57" stroke="#c8f545" strokeOpacity=".65" />
            </svg>
            <span className="orbit-label orbit-label-one">01 / DESIGN</span>
            <span className="orbit-label orbit-label-two">02 / CODE</span>
            <span className="orbit-label orbit-label-three">03 / SYSTEMS</span>
          </div>
          <div className="orbit-bottom"><span><i /> DESIGNED WITH INTENT</span><span>BUILT TO FIT</span></div>
        </div>
      </div>
      <div className="studio-capabilities" aria-label="Studio capabilities">
        {capabilities.map(([number, title, detail]) => <div key={number}><span>{number}</span><div><strong>{title}</strong><p>{detail}</p></div></div>)}
      </div>
    </section>
  );
}
