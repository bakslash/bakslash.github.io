const projects = [
  {
    number: "01",
    name: "Paylend Africa",
    category: "FINTECH · DIGITAL CREDIT",
    url: "https://paylend.africa",
    description:
      "A financial technology platform focused on helping African MSMEs build a digital footprint and improve access to credit. My experience includes work across lending, payment workflows and customer-facing financial products.",
    tags: ["Fintech", "Lending workflows", "APIs", "Financial systems"],
    visual: "paylend",
    mark: "P.",
    image: "https://s3.amazonaws.com/startuplist.africa/startups/paylend/paylend-logo.png",
    imageAlt: "Paylend brand logo"
  },
  {
    number: "02",
    name: "Badili Africa",
    category: "E-COMMERCE · RE-COMMERCE",
    url: "https://badili.africa",
    description:
      "A re-commerce platform making quality pre-owned smartphones more accessible across Africa. Work in this product space has included customer experiences, commerce journeys and the APIs behind digital operations.",
    tags: ["E-commerce", "React", "TypeScript", "Node.js"],
    visual: "badili",
    mark: "B.",
    image: "https://badili.ke/cdn/shop/files/samsung-iphone-11-pro-black-with-box.jpg?v=1778578337",
    imageAlt: "Refurbished smartphone product image from Badili Kenya"
  },
  {
    number: "03",
    name: "Omnivoltaic",
    category: "CLEAN ENERGY · CONNECTED PRODUCTS",
    url: "https://omnivoltaic.com",
    description:
      "Technology for off-grid energy, energy storage, productive-use solutions and electric mobility. A product environment where connected devices, energy access and digital services meet.",
    tags: ["Energy technology", "IoT", "PAYGO", "Digital platforms"],
    visual: "omni",
    mark: "O.",
    image: "https://res.cloudinary.com/oves/image/upload/t_web_hero_banner/v1791618389/promo/Task23_Im_PET_3_Series_E3Pro_holographic_new_h3jenw.webp",
    imageAlt: "Omnivoltaic energy and e-mobility solution"
  },
  {
    number: "04",
    name: "Bionova",
    category: "CLIENT PROJECT",
    url: "https://bionova.co.ke",
    description:
      "A client project delivered for Bionova. This portfolio entry identifies the client and links to its public website; the detailed scope, technologies and my specific deliverables can be added to a case study once confirmed.",
    tags: ["Client delivery", "Web application", "Software engineering"],
    visual: "bionova",
    mark: "BN."
  },
  {
    number: "05",
    name: "ShikaSoft Solutions",
    category: "CLIENT PROJECT",
    url: "https://shikasoftsolutions.co.ke",
    description:
      "A client project delivered for ShikaSoft Solutions. The public website is linked here; a fuller case study can document the agreed scope, implementation details and my specific contributions.",
    tags: ["Software solutions", "Web development", "Digital products"],
    visual: "shika",
    mark: "S."
  }
];

const skills = [
  { label: "Backend", items: ["Java", "Spring Boot", "Node.js", "Express.js", "Python", "REST APIs", "GraphQL", "Microservices"] },
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Material UI"] },
  { label: "Data & messaging", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Apache Kafka", "RabbitMQ"] },
  { label: "Cloud & delivery", items: ["AWS", "Azure", "Docker", "Kubernetes", "OpenShift", "CI/CD", "Git"] },
  { label: "Quality", items: ["JUnit", "Mockito", "Jest", "React Testing Library", "Integration testing"] }
];

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#home" aria-label="Marcus Muasa home"><span className="brand-mark">M</span><span>MARCUS MUASA<span className="brand-dot">.</span></span></a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Selected work</a>
          <a href="#expertise">Expertise</a>
          <a href="#resume">Resume</a>
        </div>
        <a className="nav-cta" href="mailto:marcusmuasa@gmail.com">Let&apos;s talk <Arrow /></a>
      </nav>

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR SELECT OPPORTUNITIES <span className="eyebrow-line" /></div>
          <h1>Engineering<br /><em>what&apos;s next.</em></h1>
          <p className="hero-lede">I&apos;m Marcus Muasa — a Senior Software Engineer building reliable digital products, scalable platforms and technology that solves real problems.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <Arrow /></a>
            <a className="text-link" href="mailto:marcusmuasa@gmail.com">Get in touch <Arrow /></a>
          </div>
          <div className="hero-meta">
            <div><strong>08<span>+</span></strong><small>YEARS BUILDING SOFTWARE</small></div>
            <div><strong>KE</strong><small>BASED IN KENYA</small></div>
            <div><strong>01</strong><small>FOCUS: MEANINGFUL IMPACT</small></div>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract digital architecture illustration">
          <div className="art-grid" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="art-core"><span className="core-cross">+</span><span className="core-label">BUILD<br />WITH<br />PURPOSE</span></div>
          <div className="art-chip chip-top">SYSTEMS / 001</div>
          <div className="art-chip chip-bottom">THOUGHTFUL BY DESIGN <span>↗</span></div>
          <div className="art-vertical">SOFTWARE · SYSTEMS · SCALE</div>
          <div className="art-square square-one" /><div className="art-square square-two" />
        </div>
        <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span className="scroll-line" /><span>01 / 04</span></div>
      </section>

      <section className="intro-band">
        <div className="shell intro-inner">
          <span className="section-index">01 — THE APPROACH</span>
          <p>I turn complex requirements into <span>useful, dependable software</span> — from the first API contract to the experience people use every day.</p>
        </div>
      </section>

      <section className="section shell" id="about">
        <div className="section-heading">
          <div><span className="section-index">02 — ABOUT</span><h2>Practical thinking.<br /><em>Solid engineering.</em></h2></div>
          <p className="section-aside">I work across the stack, with a strong interest in backend systems, integrations and the architecture that keeps products dependable as they grow.</p>
        </div>
        <div className="about-grid">
          <div className="about-note"><span className="note-symbol">“</span><p>Good software is more than code that works. It&apos;s a system people can trust, teams can evolve and businesses can build on.</p><span className="note-sign">MARCUS MUASA / ENGINEERING PRINCIPLE</span></div>
          <div className="about-details">
            <div className="detail-row"><span>01 / APPROACH</span><p>Product-minded engineering, clear communication and thoughtful technical decisions.</p></div>
            <div className="detail-row"><span>02 / DOMAINS</span><p>Fintech, banking, lending, e-commerce, connected energy and digital platforms.</p></div>
            <div className="detail-row"><span>03 / BASE</span><p>Nairobi, Kenya · Open to collaborating across teams and geographies.</p></div>
          </div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="shell section">
          <div className="section-heading work-heading">
            <div><span className="section-index">03 — SELECTED WORK</span><h2>Products with<br /><em>real-world purpose.</em></h2></div>
            <p className="section-aside">A selection of platforms and organizations connected to my engineering journey. Visit each site to learn more.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <a className={`project-visual ${project.visual}`} href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} website`}>
                  {project.image ? (
                    <img className="project-image" src={project.image} alt={project.imageAlt} loading="lazy" />
                  ) : (
                    <div className="project-preview-placeholder">
                      <span className="placeholder-mark">{project.mark}</span>
                      <span className="placeholder-label">WEBSITE PREVIEW</span>
                      <span className="placeholder-note">Live site preview unavailable</span>
                    </div>
                  )}
                  <div className="visual-top"><span>CASE FILE / {project.number}</span><span>↗</span></div>
                  <div className="visual-caption">{project.category}</div>
                </a>
                <div className="project-content">
                  <div className="project-kicker"><span>{project.number}</span><span>{project.category}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Visit project <Arrow /></a>
                </div>
              </article>
            ))}
          </div>
          <p className="project-disclaimer">Bionova and ShikaSoft Solutions are presented as client projects, not employers. Project-specific responsibilities, deliverables, technologies and measurable outcomes should be confirmed before publishing detailed case studies.</p>
        </div>
      </section>

      <section className="section shell" id="expertise">
        <div className="section-heading">
          <div><span className="section-index">04 — EXPERTISE</span><h2>Tools for the<br /><em>job at hand.</em></h2></div>
          <p className="section-aside">A broad engineering toolkit spanning application development, distributed systems, data, cloud infrastructure and testing.</p>
        </div>
        <div className="skills-layout">
          <div className="skills-intro"><span className="skills-big">FULL<br />STACK<span>.</span></span><p>From interface to infrastructure, I enjoy understanding the whole system and making each part work well together.</p></div>
          <div className="skill-groups">
            {skills.map((group, index) => (
              <div className="skill-group" key={group.label}>
                <div className="skill-number">0{index + 1}</div>
                <h3>{group.label}</h3>
                <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="resume-section" id="resume">
        <div className="shell section resume-layout">
          <div className="resume-copy">
            <span className="section-index">05 — MY RESUME</span>
            <h2>More about<br /><em>my journey.</em></h2>
            <p className="section-aside">View my full professional resume online, or scan the QR code with your phone to open it directly.</p>
            <a className="button button-primary resume-button" href="https://p8zlk9.staticfast.com/" target="_blank" rel="noreferrer">View online resume <Arrow /></a>
            <p className="resume-url">https://p8zlk9.staticfast.com/</p>
          </div>
          <a className="resume-qr-card" href="https://p8zlk9.staticfast.com/" target="_blank" rel="noreferrer" aria-label="Scan or open Marcus Muasa's online resume">
            <img src="/resume-qr.png" alt="QR code linking to Marcus Muasa's online resume" />
            <span>SCAN TO VIEW RESUME <Arrow /></span>
          </a>
        </div>
      </section>

      <section className="contact-section">
        <div className="shell contact-inner">
          <span className="section-index">06 — START A CONVERSATION</span>
          <h2>Have a meaningful<br /><em>problem to solve?</em></h2>
          <p>Let&apos;s talk about building dependable products, improving systems or making a good idea real.</p>
          <a className="button button-light" href="mailto:marcusmuasa@gmail.com">marcusmuasa@gmail.com <Arrow /></a>
          <div className="contact-bottom">
            <a href="https://www.linkedin.com/in/marcus-muasa/" target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a>
            <a href="https://github.com/bakslash" target="_blank" rel="noreferrer">GITHUB <Arrow /></a>
            <a href="https://p8zlk9.staticfast.com/" target="_blank" rel="noreferrer">ONLINE RESUME <Arrow /></a>
            <a href="mailto:marcusmuasa@gmail.com">EMAIL <Arrow /></a>
            <span>NAIROBI, KENYA · EAT + SLEEP + BUILD</span>
          </div>
        </div>
      </section>

      <footer className="footer shell"><a className="brand" href="#home"><span className="brand-mark">M</span><span>MARCUS MUASA<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} MARCUS MUASA. BUILT WITH INTENTION.</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}