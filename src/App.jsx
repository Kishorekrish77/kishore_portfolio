import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail, ArrowUpRight, Code2, Brain, Smartphone, Sparkles,
  ExternalLink, Send, CheckCircle2, ImagePlus
} from 'lucide-react'
import './App.css'

const skills = [
  'Python', 'Java', 'C++', 'JavaScript', 'React.js', 'HTML', 'CSS',
  'Machine Learning', 'Deep Learning', 'SQL', 'Git & GitHub',
  'Artificial Intelligence',
]

const projects = [
  {
    number: '01',
    title: 'EARGO',
    category: 'ANDROID APPLICATION',
    description: 'A smart navigation assistance application designed to provide voice-based ride guidance through a single earbud while keeping road awareness in focus.',
    technologies: ['Kotlin', 'Android', 'GPS', 'Bluetooth'],
  },
  {
    number: '02',
    title: 'EMOCARE BOT',
    category: 'AI / MACHINE LEARNING',
    description: 'An AI-powered chatbot concept designed to understand user emotions and provide supportive conversational interactions.',
    technologies: ['Python', 'Machine Learning', 'NLP'],
  },
  {
    number: '03',
    title: 'CURACREW',
    category: 'SOFTWARE DEVELOPMENT',
    description: 'A healthcare-focused project concept designed to simplify access to digital healthcare services and user assistance.',
    technologies: ['React', 'JavaScript', 'Python'],
  },
]

function App() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const [profilePhoto, setProfilePhoto] = useState(() => localStorage.getItem('kishore-portfolio-photo') || '')

  function handlePhotoChange(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => {
      const imageData = String(reader.result || '')
      setProfilePhoto(imageData)
      try { localStorage.setItem('kishore-portfolio-photo', imageData) }
      catch { setStatus('Photo selected for this session. It may not persist because browser storage is full.') }
    }
    reader.readAsDataURL(file)
    event.target.value = ''
  }

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  async function submitContact(event) {
    event.preventDefault()
    setSending(true)
    setStatus('')
    try {
      const response = await fetch('http://127.0.0.1:8000/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await response.json()
      if (!response.ok) {
        const message = Object.values(data).flat().join(' ')
        throw new Error(message || 'Unable to send your message.')
      }
      setStatus('Thanks! Your message has been sent.')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setStatus(error.message || 'Could not connect to the server. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="portfolio">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <nav className="navbar">
        <a href="#home" className="logo">K<span>.</span></a>
        <div className="nav-links">
          <a href="#home">Home</a><a href="#about">About</a>
          <a href="#skills">Skills</a><a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#contact" className="nav-cta">Let's Talk <ArrowUpRight size={16} /></a>
      </nav>

      <main>
        <section className="hero section-wrap" id="home">
          <motion.div className="hero-content" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="availability"><span className="status-dot" />OPEN TO INTERNSHIPS & OPPORTUNITIES</div>
            <p className="eyebrow">HELLO, I'M</p>
            <h1>Kishore<span className="gradient-text">.</span><br /><span className="hero-subtitle">I build things for the</span><br /><span className="gradient-text">digital world.</span></h1>
            <p className="hero-description">3rd-year B.Tech student in Computer Science and Engineering (AI & ML), with a CGPA of 8.9, passionate about Artificial Intelligence, Machine Learning, and building meaningful technology that solves real-world problems.</p>
            <div className="hero-actions">
              <a href="#projects" className="primary-button">Explore My Work <ArrowUpRight size={17} /></a>
              <a href="#contact" className="secondary-button">Get In Touch</a>
            </div>
            <div className="social-links">
              <a href="https://github.com/Kishorekrish77" target="_blank" rel="noreferrer" aria-label="GitHub">GitHub ↗</a>
              <a href="mailto:bandikishore44@gmail.com" aria-label="Email"><Mail size={19} /> Email</a>
            </div>
          </motion.div>

          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="profile-glow">
              {profilePhoto ? <img className="profile-photo" src={profilePhoto} alt="Kishore profile" /> : <div className="profile-placeholder">K<span>.</span></div>}
              <label className="photo-upload-button" htmlFor="profile-photo-input"><ImagePlus size={15} /> {profilePhoto ? 'Change Photo' : 'Add Photo'}</label>
              <input id="profile-photo-input" className="photo-file-input" type="file" accept="image/*" onChange={handlePhotoChange} />
            </div>
            <div className="floating-card card-top"><Sparkles size={17} /> Creative Thinker</div>
            <div className="floating-card card-bottom"><Code2 size={17} /> Developer</div>
            <div className="floating-card card-extra"><Smartphone size={17} /> App Developer</div>
          </motion.div>
          <a href="#about" className="scroll-indicator"><span>↓</span> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-heading"><span className="section-label">01 / ABOUT ME</span><h2>More than code.<br /><span className="gradient-text">A passion for creating.</span></h2></div>
          <div className="about-content">
            <p>I'm Kishore, a 3rd-year B.Tech student pursuing Computer Science and Engineering (AI & ML), with a CGPA of 8.9. I'm interested in the intersection of software engineering and intelligent systems. I enjoy exploring new technologies, solving challenging problems, and transforming ideas into working applications.</p>
            <p>My technical toolkit includes Python, Java, C++, JavaScript, React.js, HTML, CSS, SQL, Machine Learning, Deep Learning, and Git/GitHub. My projects include EARGO, EMOCARE BOT, and CURACREW. My goal is to keep learning, collaborate with talented people, and contribute to products that make a difference.</p>
            <a href="#contact" className="text-link">Let's connect <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading"><span className="section-label">02 / MY TOOLKIT</span><h2>Skills & <span className="gradient-text">technologies.</span></h2><p>Technologies I use to turn ideas into solutions.</p></div>
          <div className="skills-grid">
            {skills.map((skill, index) => <motion.div className="skill-card" key={skill} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }}><Code2 size={17} /><span>{skill}</span></motion.div>)}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading"><span className="section-label">03 / SELECTED WORK</span><h2>Projects that bring<br /><span className="gradient-text">ideas to life.</span></h2><p>A selection of projects from my development journey.</p></div>
          <div className="projects-grid">
            {projects.map((project, index) => <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }}>
              <div className="project-top"><span>{project.number} / PROJECT</span><ExternalLink size={19} /></div>
              <p className="project-category">{project.category}</p><h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="tag-list">{project.technologies.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </motion.article>)}
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <span className="section-label">04 / GET IN TOUCH</span>
          <h2>Have an idea?<br /><span className="gradient-text">Let's build it.</span></h2>
          <p>I'm open to internships, full-time opportunities, collaborations, and interesting conversations.</p>
          <form className="contact-form" onSubmit={submitContact}>
            <div className="form-row">
              <input name="name" placeholder="Your name" value={form.name} onChange={update} required />
              <input name="email" type="email" placeholder="Your email" value={form.email} onChange={update} required />
            </div>
            <input name="subject" placeholder="Subject" value={form.subject} onChange={update} required />
            <textarea name="message" placeholder="Your message" rows="5" value={form.message} onChange={update} required />
            <button className="primary-button submit-button" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Send Message'} <Send size={16} /></button>
            {status && <p className="form-status" role="status"><CheckCircle2 size={16} />{status}</p>}
          </form>
        </section>
      </main>

      <footer className="footer"><a href="#home" className="logo">K<span>.</span></a><p>Designed & built with passion.</p><span>© {new Date().getFullYear()} Kishore</span></footer>
    </div>
  )
}

export default App
