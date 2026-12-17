import { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Sparkles, Code2, BrainCircuit, ExternalLink, Menu, X, Download, Send, CheckCircle2 } from 'lucide-react';

const projects = [
  { number: '01', title: 'Rural rise-ai', type: 'AI Concept', description: 'RuralRise AI is an AI-powered platform designed to support rural communities by providing smart solutions and useful information. It aims to improve access to digital resources, promote rural development, and help people make better decisions through technology.', stack: ['React', 'Node.js', 'CSS'], link: '#' },
  { number: '02', title: 'Online Quiz Application', type: 'FULL STACK', description: 'An interactive quiz experience with account access, timed questions, scoring, and a results page.', stack: ['JavaScript', 'Express', 'MongoDB'], link: '#' },
  { number: '03', title: 'career-guidance-app', type: 'AI CONCEPT', description: 'An AI-powered Career Guidance Application designed to help students explore suitable career paths based on their interests, skills, and educational background. The platform provides career recommendations, guidance, and useful information to support students in making informed career decisions.', stack: ['Python', 'AI', 'UI Design'], link: '#' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: 'Dudekula Ameena', role: 'Student', skills: 'React, JavaScript, Java,Web Development,DSA, Python', experience: 'I build responsive web applications and enjoy solving practical problems and real world projects.' });
  const [generated, setGenerated] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function generateBio(e) {
    e.preventDefault(); setLoading(true); setStatus(''); setGenerated('');
    try {
      const response = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Something went wrong');
      setGenerated(data.text); setStatus(data.mode === 'ai' ? 'Generated with Gemini AI' : 'Demo mode — add a Gemini API key for AI generation');
    } catch (err) { setStatus(err.message); }
    finally { setLoading(false); }
  }

  return <div className="app">
    <header className="nav wrap">
      <a className="brand" href="#home"><span className="brand-mark">P</span> portfolio<span className="accent">.</span>ai</a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {['About', 'Skills', 'Projects', 'AI Studio', 'Contact'].map(x => <a key={x} href={'#' + x.toLowerCase().replace(' ', '-')} onClick={() => setMenuOpen(false)}>{x}</a>)}
        <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"></span> AVAILABLE FOR OPPORTUNITIES</div>
          <p className="hello">HELLO, I'M</p>
          <h1>Dudekula Ameena<span className="accent">.</span></h1>
          <h2> <span className="muted">&</span> <span className="gradient-text">curious builder.</span></h2>
          <p className="hero-desc">I create thoughtful digital experiences, turn ideas into working products, and keep learning something new every day.</p>
          <div className="hero-actions"><a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="btn secondary" href="#contact">Get in touch <Mail size={16}/></a></div>
          <div className="socials"><a href="https://github.com/dameena416-cmd" target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a><a href="https://www.linkedin.com/in/ameena-d-a5186b407//" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a></div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="profile-card"><div className="card-top"><span></span><span></span><span></span><small>developer.js</small></div><div className="code-lines"><p><i>01</i> <b>const</b> developer = {'{'}</p><p><i>02</i> &nbsp; name: <em>'Your Name'</em>,</p><p><i>03</i> &nbsp; passion: <em>'Building things'</em>,</p><p><i>04</i> &nbsp; learning: <em>'Every day'</em>,</p><p><i>05</i> &nbsp; openToWork: <strong>true</strong></p><p><i>06</i> {'}'};</p><p className="cursor-line"><i>07</i> <span className="cursor"></span></p></div><div className="code-footer"><span><span className="status-dot"></span> All systems learning</span><span>UTF-8</span></div></div>
          <div className="float-chip chip-one"><Code2 size={17}/> Clean code</div><div className="float-chip chip-two"><BrainCircuit size={17}/> AI curious</div>
          <div className="hero-glow"></div>
        </div>
        <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span></span></a>
      </section>

      <section className="section wrap" id="about"><div className="section-label">01 / ABOUT ME</div><div className="about-grid"><h2>Building with <span className="gradient-text">curiosity.</span><br/>Growing with every project.</h2><div><p className="large-copy">I'm a developer who loves exploring how technology can solve everyday problems.</p><p className="body-copy">I enjoy working across the stack — from designing clean interfaces to writing the logic behind them. My goal is to keep improving, collaborate with good people, and build products that are genuinely useful.</p><a className="text-link" href="#contact">More about me <ArrowUpRight size={16}/></a></div></div></section>

      <section className="section wrap" id="skills"><div className="section-label">02 / TOOLKIT</div><div className="section-heading"><h2>Skills & <span className="gradient-text">technologies.</span></h2><p>Tools I use to bring ideas to life.</p></div><div className="skills-grid">
        {[['Frontend',['HTML5','CSS3','JavaScript','React']],['Backend',['Node.js','Express','Java','Python']],['Database & Tools',['MongoDB','Git','GitHub','VS Code']],['Core Concepts',['Data Structures','OOP','REST APIs','Problem Solving']]].map(([title,items])=><div className="skill-card" key={title}><div className="skill-icon"><Code2 size={19}/></div><h3>{title}</h3><div className="tags">{items.map(i=><span key={i}>{i}</span>)}</div></div>)}
      </div></section>

      <section className="section wrap" id="projects"><div className="section-label">03 / SELECTED WORK</div><div className="section-heading"><h2>Projects that <span className="gradient-text">matter.</span></h2><p>A few things I've been learning by building.</p></div><div className="projects-grid">{projects.map(p=><article className="project-card" key={p.number}><div className="project-top"><span>{p.number} / CASE STUDY</span><a href={p.link} aria-label="Project link"><ExternalLink size={18}/></a></div><div className="project-visual"><div className="visual-window"><span></span><span></span><span></span><div className="visual-content"><div></div><div></div><div></div></div></div><span className="visual-symbol">{p.number === '01' ? '✳' : p.number === '02' ? '◈' : '✦'}</span></div><p className="project-type">{p.type}</p><h3>{p.title}</h3><p className="body-copy">{p.description}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div></article>)}</div></section>

      <section className="section wrap ai-section" id="ai-studio"><div className="section-label">04 / AI STUDIO</div><div className="ai-panel"><div className="ai-intro"><div className="ai-icon"><Sparkles size={23}/></div><p className="eyebrow">A LITTLE HELP FROM AI</p><h2>Make your intro<br/><span className="gradient-text">sound like you.</span></h2><p className="body-copy">Enter your details and generate a portfolio bio. Add a Gemini API key to enable real AI writing; demo mode works without one.</p><div className="ai-note"><CheckCircle2 size={16}/> Your details stay on your own server.</div></div><form className="ai-form" onSubmit={generateBio}><label>Your name<input name="name" value={form.name} onChange={update} required /></label><label>Role / target role<input name="role" value={form.role} onChange={update} required /></label><label>Skills<textarea name="skills" value={form.skills} onChange={update} rows="2"/></label><label>Experience / interests<textarea name="experience" value={form.experience} onChange={update} rows="3"/></label><button className="btn primary generate-btn" disabled={loading}>{loading ? 'Generating...' : 'Generate my bio'} <Sparkles size={16}/></button>{status && <p className="status-message">{status}</p>}{generated && <div className="generated"><strong>Your generated bio</strong><p>{generated}</p><button type="button" className="copy-btn" onClick={() => navigator.clipboard.writeText(generated)}>Copy bio</button></div>}</form></div></section>

      <section className="contact-section" id="contact"><div className="wrap contact-inner"><div className="section-label">05 / CONTACT</div><h2>Have an idea?<br/><span className="gradient-text">Let's build it.</span></h2><p>I'm always open to discussing projects, opportunities, and interesting ideas.</p><a className="btn primary" href="mailto:hello@example.com">Say hello <Send size={16}/></a><div className="contact-bottom"><span>© 2026 Your Name. Built with curiosity.</span><a href="#home">Back to top ↑</a></div></div></section>
    </main>
  </div>;
}
export default App;