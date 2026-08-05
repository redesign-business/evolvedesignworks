const projects = [
  {
    name: "Old Tahoe",
    meta: "West Shore, Lake Tahoe · 2021",
    detail: "TRPA planning, design and structural engineering for a lakefront property rooted in Old Tahoe character.",
    image: "/images/elevated-remodel-in-lake-tahoe---old-tahoe-project-a0ee4ecbac.jpg",
  },
  {
    name: "Schaffer's Mill",
    meta: "Truckee, Lake Tahoe · 2021",
    detail: "A modern mountain home shaped through site planning, architectural design and structural engineering.",
    image: "/images/schaffer-s-mill-residential-project-lake-tahoe-22f2795697.jpg",
  },
  {
    name: "Tahoma Market & Deli",
    meta: "Tahoma, California · 2021",
    detail: "The complete rehabilitation of a West Shore landmark serving its community for more than 70 years.",
    image: "/images/tahoma-market-and-deli-commercial-project-by-evovle-design-works-e29412704a.jpg",
  },
  {
    name: "Shadyside Lounge",
    meta: "Tahoe Park, Lake Tahoe · 2023",
    detail: "Planning, permitting, design and structural engineering for a neighborhood gathering place.",
    image: "/images/feature-photo-b8fbec1c7b.jpg",
  },
];

const faqs = [
  ["What does Evolve handle?", "Public agency and land use planning, architectural design, and civil and structural engineering, coordinated as one clear process."],
  ["Do you work beyond Lake Tahoe?", "Yes. More than 30 years of work spans California, Nevada, Washington and Alaska."],
  ["Do you take on remodels and new construction?", "Both. The portfolio includes ground-up homes, additions, interior remodels and substantial commercial rehabilitations."],
  ["Can you support sustainable design?", "Yes. Evolve is at the forefront of sustainable building and Passive Haus design, including the high-performance Woodsy Tahoe Cabin."],
];

export default function Home() {
  return (
    <main>
      <style>{`
        :root{--ink:#17211c;--paper:#f2efe7;--moss:#415747;--clay:#b66343;--line:rgba(23,33,28,.18)}
        *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font-family:Arial,Helvetica,sans-serif}a{color:inherit;text-decoration:none}img{display:block;width:100%}
        .nav{height:88px;padding:0 4vw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);background:var(--paper)}.logo{width:190px;height:auto}.navlinks{display:flex;align-items:center;gap:28px;font-size:12px;text-transform:uppercase;letter-spacing:.14em}.cta{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 24px;background:var(--clay);color:#fff;text-transform:uppercase;font-size:11px;letter-spacing:.16em;transition:.2s}.cta:hover{background:#8f452e;transform:translateY(-2px)}
        .hero{min-height:calc(100vh - 88px);display:grid;grid-template-columns:42% 58%}.hero-copy{padding:8vw 5vw 5vw;display:flex;flex-direction:column;justify-content:space-between}.eyebrow{font-size:11px;letter-spacing:.2em;text-transform:uppercase;font-weight:700}.hero h1{font-family:Georgia,serif;font-weight:400;font-size:clamp(54px,7.4vw,116px);line-height:.86;letter-spacing:-.055em;margin:28px 0 38px}.hero h1 em{color:var(--clay);font-weight:400}.lead{font-family:Georgia,serif;font-size:clamp(18px,1.7vw,26px);line-height:1.45;max-width:550px;margin:0 0 32px}.hero-note{display:flex;gap:18px;align-items:center;margin-top:60px;font-size:11px;letter-spacing:.12em;text-transform:uppercase}.hero-note:before{content:"";width:42px;border-top:1px solid}.hero-image{position:relative;min-height:650px;overflow:hidden}.hero-image img{height:100%;object-fit:cover}.stamp{position:absolute;right:4vw;bottom:4vw;width:132px;height:132px;border-radius:50%;background:var(--paper);display:grid;place-items:center;text-align:center;font:700 11px/1.5 Arial;letter-spacing:.12em;text-transform:uppercase;transform:rotate(-8deg)}
        .proofbar{display:grid;grid-template-columns:repeat(3,1fr);background:var(--ink);color:#fff}.proof{padding:38px 4vw;border-right:1px solid rgba(255,255,255,.16)}.proof strong{display:block;font:400 clamp(34px,4vw,62px)/1 Georgia,serif;color:#d9b899;margin-bottom:10px}.proof span{font-size:11px;text-transform:uppercase;letter-spacing:.14em;line-height:1.6}
        .intro{padding:11vw 4vw;display:grid;grid-template-columns:1fr 1.1fr;gap:10vw;align-items:center}.intro-media{position:relative;padding:0 0 70px 9vw}.intro-media .main{height:640px;object-fit:cover}.intro-media .small{position:absolute;width:44%;height:250px;object-fit:cover;left:0;bottom:0;border:10px solid var(--paper)}.section-no{font-size:11px;letter-spacing:.16em;text-transform:uppercase;border-bottom:1px solid var(--line);padding-bottom:16px;margin-bottom:55px}.intro h2,.projects-head h2,.people h2,.faq h2,.closing h2{font:400 clamp(42px,5.6vw,84px)/.98 Georgia,serif;letter-spacing:-.04em;margin:0}.intro h2 em,.projects-head em{color:var(--clay);font-weight:400}.intro-copy>p{font-size:17px;line-height:1.75;max-width:620px;margin:34px 0}.services{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line);margin-top:45px}.service{padding:21px 15px 21px 0;border-bottom:1px solid var(--line);font-size:12px;text-transform:uppercase;letter-spacing:.1em}
        .projects{background:var(--moss);color:#fff;padding:9vw 4vw}.projects-head{display:grid;grid-template-columns:1fr 1fr;gap:5vw;align-items:end;margin-bottom:6vw}.projects-head p{max-width:520px;line-height:1.7;color:rgba(255,255,255,.72);margin:0}.project-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6vw 2vw}.project-card:nth-child(even){margin-top:9vw}.project-card img{height:46vw;max-height:680px;object-fit:cover;filter:saturate(.82)}.project-meta{display:flex;justify-content:space-between;border-top:1px solid rgba(255,255,255,.3);padding-top:17px;margin-top:22px;font-size:10px;text-transform:uppercase;letter-spacing:.13em}.project-card h3{font:400 clamp(28px,3vw,44px) Georgia,serif;margin:16px 0 10px}.project-card p{line-height:1.65;color:rgba(255,255,255,.7);max-width:560px;margin:0}
        .people{padding:10vw 4vw}.people-head{display:grid;grid-template-columns:1fr 1fr;gap:7vw;margin-bottom:5vw}.people-head p{font-size:18px;line-height:1.7;margin-top:8px}.portraits{display:grid;grid-template-columns:1fr 1fr;gap:2vw}.person{display:grid;grid-template-columns:1.1fr .9fr;background:#e5e0d4}.person img{height:510px;object-fit:cover;object-position:center top}.person-copy{padding:38px 30px;display:flex;flex-direction:column;justify-content:flex-end}.person h3{font:400 34px Georgia,serif;margin:0 0 8px}.role{font-size:10px;line-height:1.6;text-transform:uppercase;letter-spacing:.14em;color:var(--clay);font-weight:700}.license{border-top:1px solid var(--line);margin-top:25px;padding-top:25px;font-size:13px;line-height:1.6}
        .timeline{margin-top:7vw;display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--line)}.year{padding:25px 22px 0 0;border-right:1px solid var(--line);min-height:150px}.year:last-child{border:0}.year strong{font:400 34px Georgia,serif}.year span{display:block;margin-top:15px;font-size:12px;line-height:1.6;text-transform:uppercase;letter-spacing:.08em}
        .faq{display:grid;grid-template-columns:46% 54%;background:#d8d4c8}.faq-image{min-height:760px}.faq-image img{height:100%;object-fit:cover}.faq-copy{padding:8vw 5vw}.faq-copy h2{margin-bottom:50px}.faq details{border-top:1px solid var(--line);padding:22px 0}.faq details:last-child{border-bottom:1px solid var(--line)}summary{cursor:pointer;font:400 20px Georgia,serif;list-style:none;display:flex;justify-content:space-between;gap:20px}summary:after{content:"+";font-family:Arial;font-weight:300}.faq p{line-height:1.7;max-width:620px;color:#4d554f;margin:20px 40px 0 0}
        .closing{min-height:680px;position:relative;color:white;display:grid;place-items:center;text-align:center;padding:8vw 4vw;overflow:hidden}.closing>img{position:absolute;inset:0;height:100%;object-fit:cover;filter:brightness(.42)}.closing-content{position:relative;max-width:950px}.closing .eyebrow{margin-bottom:30px}.closing h2{font-size:clamp(48px,7vw,102px);margin-bottom:40px}.closing .cta{background:#fff;color:var(--ink)}
        footer{background:var(--ink);color:#fff;padding:55px 4vw 35px}.footer-main{display:flex;justify-content:space-between;align-items:flex-end;gap:30px}.footer-logo{width:180px;filter:brightness(0) invert(1)}.footer-links{display:flex;gap:25px;font-size:11px;text-transform:uppercase;letter-spacing:.13em}.footer-bottom{border-top:1px solid rgba(255,255,255,.16);margin-top:45px;padding-top:22px;display:flex;justify-content:space-between;font-size:10px;text-transform:uppercase;letter-spacing:.11em;color:rgba(255,255,255,.55)}
        @media(max-width:900px){.navlinks a:not(.cta){display:none}.hero{grid-template-columns:1fr}.hero-copy{min-height:620px;padding:80px 6vw 45px}.hero-image{min-height:72vh}.proofbar{grid-template-columns:1fr}.proof{border-right:0;border-bottom:1px solid rgba(255,255,255,.16)}.intro,.people-head,.projects-head{grid-template-columns:1fr}.intro{padding:90px 5vw;gap:70px}.intro-media{padding-left:7vw}.intro-media .main{height:520px}.project-grid{grid-template-columns:1fr}.project-card:nth-child(even){margin-top:0}.project-card img{height:80vw}.portraits{grid-template-columns:1fr}.person img{height:450px}.timeline{grid-template-columns:1fr 1fr}.faq{grid-template-columns:1fr}.faq-image{min-height:500px}.footer-main{align-items:flex-start;flex-direction:column}.footer-links{flex-wrap:wrap}}
        @media(max-width:560px){.nav{height:74px}.logo{width:145px}.nav .cta{padding:0 14px;min-height:42px}.hero{min-height:0}.hero-copy{min-height:570px}.hero h1{font-size:58px}.stamp{width:105px;height:105px;font-size:9px}.services,.person{grid-template-columns:1fr}.person-copy{min-height:280px}.timeline{grid-template-columns:1fr}.year{border-right:0;border-bottom:1px solid var(--line)}.faq-copy{padding:75px 6vw}.footer-bottom{flex-direction:column;gap:12px}}
      `}</style>

      <nav className="nav">
        <a href="#top"><img className="logo" src="/images/evolve_horiz1-045267d233.png" alt="Evolve Design Works" /></a>
        <div className="navlinks">
          <a href="#work">Work</a><a href="#expertise">Expertise</a><a href="#team">Team</a>
          <a className="cta" href="mailto:brad@evolvedesignworks.com">Start a project</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div>
            <div className="eyebrow">Design & engineering · Tahoe and beyond</div>
            <h1>Built for<br />the <em>place.</em></h1>
            <p className="lead">Thoughtful architecture and rigorous engineering for mountain homes, community landmarks and everything between.</p>
            <a className="cta" href="mailto:brad@evolvedesignworks.com">Start a project</a>
          </div>
          <div className="hero-note">Planning · Design · Engineering</div>
        </div>
        <div className="hero-image">
          <img src="/images/custom-home-design-in-lake-tahoe-and-beyond-7fd2382bb6.jpg" alt="Custom mountain home designed by Evolve Design Works" />
          <div className="stamp">30+ years<br />of integrated<br />experience</div>
        </div>
      </section>

      <section className="proofbar" aria-label="Experience and credentials">
        <div className="proof"><strong>30+</strong><span>Years designing and engineering distinctive places</span></div>
        <div className="proof"><strong>4 states</strong><span>Completed work across California, Nevada, Washington and Alaska</span></div>
        <div className="proof"><strong>2017–23</strong><span>Documented new builds, remodels and commercial rehabilitation</span></div>
      </section>

      <section className="intro" id="expertise">
        <div className="intro-media">
          <img className="main" src="/images/engineering-and-architecture-firm-in-tahoe---evolve-design-works-ccd8bbf2ba.jpg" alt="Evolve Design Works architecture in the Tahoe landscape" />
          <img className="small" src="/images/exposed-structural-trusses-in-living-room---lake-tahoe-residential-remodel-2a95e215ae.jpg" alt="Exposed structural trusses in an Old Tahoe living room" />
        </div>
        <div className="intro-copy">
          <div className="section-no">01 · One integrated practice</div>
          <h2>Good ideas need a <em>sound structure.</em></h2>
          <p>Evolve brings planning, architecture and engineering together under one roof. That means the vision and the technical realities evolve in tandem, from the first site conversation to final permitting.</p>
          <div className="services">
            <div className="service">Land use & agency planning</div><div className="service">Architectural design</div>
            <div className="service">Civil engineering</div><div className="service">Structural engineering</div>
            <div className="service">Sustainable building</div><div className="service">Passive Haus design</div>
          </div>
        </div>
      </section>

      <section className="projects" id="work">
        <div className="projects-head">
          <div><div className="section-no">02 · Selected work</div><h2>From cabins to <em>cornerstones.</em></h2></div>
          <p>Residential and commercial projects are approached with the same conviction: listen to the land, understand the people and solve the whole problem.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => <article className="project-card" key={project.name}>
            <img src={project.image} alt={`${project.name} by Evolve Design Works`} />
            <div className="project-meta"><span>{project.meta}</span><span>0{index + 1}</span></div>
            <h3>{project.name}</h3><p>{project.detail}</p>
          </article>)}
        </div>
      </section>

      <section className="people" id="team">
        <div className="people-head">
          <div><div className="section-no">03 · Licensed leadership</div><h2>Design instinct.<br />Engineering rigor.</h2></div>
          <p>The principals behind Evolve are licensed civil engineers as well as experienced designers and problem solvers. Every project benefits from that uncommon overlap.</p>
        </div>
        <div className="portraits">
          <article className="person">
            <img src="/images/brad-1-d217837f8c.jpg" alt="Brad Altman, PE" />
            <div className="person-copy"><div className="role">President · Principal Engineer</div><h3>Brad Altman, PE</h3><div className="license">20+ years in civil engineering<br />Licensed in California & Washington</div></div>
          </article>
          <article className="person">
            <img src="/images/hanni-1-2bff05507a.jpg" alt="Hanni Walsh, PE" />
            <div className="person-copy"><div className="role">Vice President · Principal Designer</div><h3>Hanni Walsh, PE</h3><div className="license">Engineering and design leadership<br />Licensed in California, Nevada & Alaska</div></div>
          </article>
        </div>
        <div className="timeline" aria-label="Completed project timeline">
          <div className="year"><strong>2017</strong><span>Woodsy Tahoe Cabin<br />Lakeview Nest</span></div>
          <div className="year"><strong>2019</strong><span>Creekview · Tahoe Treehouse<br />Truckee Greens</span></div>
          <div className="year"><strong>2021</strong><span>Old Tahoe · River Ranch<br />Schaffer's Mill · Tahoma Market</span></div>
          <div className="year"><strong>2023</strong><span>Shadyside Lounge<br />Commercial rehabilitation</span></div>
        </div>
      </section>

      <section className="faq">
        <div className="faq-image"><img src="/images/woodsy-tahoe-cabin-evolve-design-works-residential-projects-ee5f383dee.jpg" alt="Passive Haus inspired Woodsy Tahoe Cabin" /></div>
        <div className="faq-copy">
          <div className="section-no">04 · The practical details</div><h2>Before we begin.</h2>
          {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>

      <section className="closing">
        <img src="/images/breathtaking-living-space-in-tahoe-city-ca-c618b6facf.jpg" alt="Lakeview Nest living space in Tahoe City" />
        <div className="closing-content"><div className="eyebrow">Have a place in mind?</div><h2>Let’s make it belong.</h2><a className="cta" href="mailto:brad@evolvedesignworks.com">Start a project</a></div>
      </section>

      <footer>
        <div className="footer-main">
          <img className="footer-logo" src="/images/evovle-footer-logo-8df8779e27.png" alt="Evolve Design Works" />
          <div className="footer-links"><a href="#work">Work</a><a href="#expertise">Expertise</a><a href="#team">Team</a><a href="https://www.instagram.com/evolvedesignworks/">Instagram</a><a className="cta" href="mailto:brad@evolvedesignworks.com">Start a project</a></div>
        </div>
        <div className="footer-bottom"><span>Tahoe City, California</span><span>Planning · Design · Civil & structural engineering</span><span>© Evolve Design Works</span></div>
      </footer>
    </main>
  );
}
