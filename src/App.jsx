import { useEffect, useRef, useState } from 'react'
import { Menu, X, Sun, Moon, ArrowUp } from 'lucide-react'
import * as c from './content.js'
const { profile: p } = c
const endpoint = import.meta.env.VITE_FORM_ENDPOINT

const Section = ({ id, title, children }) => <section id={id}><h2>{title}</h2>{children}</section>
const Entries = ({ items }) => <ol className="timeline">{items.map(e => <li key={e.title}>
  <h3>{e.title}</h3><p className="muted">{[e.org, e.date].filter(Boolean).join(', ')}</p>
  {e.text && <p>{e.text}</p>}{e.image && <img src={e.image} alt={`${e.title} certificate`} loading="lazy" />}</li>)}</ol>
const Link = ({ href, children }) => <a className="btn alt" href={href} target="_blank" rel="noreferrer">{children}</a>

function Projects() {
  const [filter, setFilter] = useState('All'), [open, setOpen] = useState(null), ref = useRef()
  const cats = ['All', ...new Set(c.projects.flatMap(x => x.category))]
  useEffect(() => { if (open) ref.current.showModal() }, [open])
  return <Section id="portfolio" title="Portfolio">
    <div className="row">{cats.map(k => <button key={k} className="chip" aria-pressed={k === filter} onClick={() => setFilter(k)}>{k}</button>)}</div>
    <div className="grid">{c.projects.filter(x => filter === 'All' || x.category.includes(filter)).map(x => <article className="card" key={x.title}>
      {x.image ? <img className="thumb" src={x.image} alt={`${x.title} screenshot`} loading="lazy" /> : <div className="thumb">Screenshot coming soon</div>}
      <h3>{x.title}</h3><p className="muted">{x.category.join(', ')}</p><p>{x.short}</p>
      <ul className="tags">{x.tags.map(t => <li key={t}>{t}</li>)}</ul>
      <div className="row"><button className="btn" onClick={() => setOpen(x)}>View details</button>
        {x.repo && <Link href={x.repo}>GitHub</Link>}{x.demo && <Link href={x.demo}>Live demo</Link>}</div>
    </article>)}</div>
    {open && <dialog ref={ref} onClose={() => setOpen(null)} aria-label={open.title}>
      <button className="btn alt" onClick={() => ref.current.close()}>Close</button><h2>{open.title}</h2>
      {Object.entries(open.details).map(([k, v]) => <div key={k}><h3>{k}</h3><p className={v ? '' : 'muted'}>{v || 'Details to be added.'}</p></div>)}
    </dialog>}
  </Section>
}

function Contact() {
  const [status, setStatus] = useState('')
  async function send(e) {
    e.preventDefault()
    const form = e.target
    setStatus('sending')
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error()
      form.reset(); setStatus('Message sent. Thank you.')
    } catch { setStatus('Your message was not sent. Please try again, or reach me through GitHub.') }
  }
  return <Section id="contact" title="Contact">
    <p>You can also find me on <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>.</p>
    {!endpoint && <p role="note">The contact form isn’t connected yet. Please use GitHub for now.</p>}
    <form onSubmit={send}>
      <label>Name<input name="name" required maxLength="80" /></label>
      <label>Email<input name="email" type="email" required maxLength="120" /></label>
      <label>Subject<input name="subject" required maxLength="120" /></label>
      <label>Message<textarea name="message" rows="5" required maxLength="2000" /></label>
      <input className="hp" name="_gotcha" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <button className="btn" disabled={!endpoint || status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p role="status">{status !== 'sending' && status}</p>
    </form>
  </Section>
}

export default function App() {
  const [theme, setTheme] = useState(() => { try { const t = localStorage.getItem('theme'); if (t) return t } catch {} return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' })
  const [menu, setMenu] = useState(false), [active, setActive] = useState(''), [top, setTop] = useState(false)
  const nav = ['About','Skills', c.organizations.length && 'Organizations', c.awards.length && 'Awards', c.education.length && 'Education', c.experience.length && 'Experience','Portfolio','Contact'].filter(Boolean)
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('theme', theme) } catch {} }, [theme])
  useEffect(() => {
    const onScroll = () => {
      setTop(scrollY > 600)
      const end = innerHeight + scrollY >= document.body.scrollHeight - 2
      const seen = [...document.querySelectorAll('section[id]')].filter(s => s.getBoundingClientRect().top < 150)
      setActive(end ? 'contact' : seen.at(-1)?.id || '')
    }
    addEventListener('scroll', onScroll, { passive: true }); return () => removeEventListener('scroll', onScroll)
  }, [])
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><a className="brand" href="#main">{p.name}</a>
      <nav className={menu ? 'open' : ''} aria-label="Main">{nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} aria-current={active === n.toLowerCase() ? 'location' : undefined} onClick={() => setMenu(false)}>{n}</a>)}</nav>
      <button className="icon" aria-label="Toggle dark mode" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun /> : <Moon />}</button>
      <button className="icon burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
    </header>
    <main id="main">
      <div className="hero">
        <div>
          <h1>{p.name}</h1>
          <p className="muted">{p.title}</p>
          <p className="tagline">{p.tagline}</p>
          <p>{p.intro}</p>
          <div className="row"><a className="btn" href="#portfolio">Explore my projects</a>
            <Link href={p.github}>Visit my GitHub</Link>
            <a className="btn alt" href="#contact">Contact me</a>
          </div>
        </div>
        {p.photo ? <img className="avatar" src={p.photo} alt={p.name} /> : <svg className="avatar" viewBox="0 0 200 200" role="img" aria-label="Initial J linked to network nodes"><path d="M100 100L30 40M100 100L175 55M100 100L50 170M100 100L160 160M30 40L175 55" stroke="currentColor" fill="none" /><g fill="currentColor"><circle cx="30" cy="40" r="9"/><circle cx="175" cy="55" r="9"/><circle cx="50" cy="170" r="9"/><circle cx="160" cy="160" r="9"/><circle cx="100" cy="100" r="44"/></g><text x="100" y="118" textAnchor="middle" fontSize="52" fill="var(--bg)">J</text></svg>}
      </div>
      <Section id="about" title="About">
        <p>{p.about}</p>
      </Section>
      <Section id="skills" title="Skills">
        <div className="grid">{Object.entries(c.skills).map(([k, v]) => <div key={k}>
          <h3>{k}</h3>
          <ul className="tags">{v.map(s => <li key={s}>{s}</li>)}</ul></div>)}
        </div>
      </Section>
      {['organizations','awards','education','experience'].map(k => c[k].length > 0 && <Section key={k} id={k} title={k === 'awards' ? 'Awards and certifications' : k[0].toUpperCase() + k.slice(1)}><Entries items={c[k]} /></Section>)}
      <Projects /><Contact />
    </main>
    <footer>{p.name}</footer>
    {top && <button className="icon up" aria-label="Back to top" onClick={() => scrollTo({ top: 0 })}><ArrowUp /></button>}
  </>
}
