import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Asterisk, Camera, ChevronDown, Code2, Compass, Dribbble, Globe2, Layers3, Menu, Palette, Sparkles, X, Zap } from 'lucide-react'
import { copy, type Lang } from './lib/i18n'

function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('vyro-lang') as Lang) || 'kk')
  const [menuOpen, setMenuOpen] = useState(false)
  const t = copy[lang]
  const location = useLocation()
  useEffect(() => { localStorage.setItem('vyro-lang', lang); document.documentElement.lang = lang }, [lang])
  useEffect(() => { setMenuOpen(false); window.scrollTo(0, 0) }, [location.pathname])
  const nav = [
    { to: '/', label: t.navHome, icon: <Layers3 size={17}/> },
    { to: '/explore', label: t.navExplore, icon: <Compass size={17}/> },
    { to: '/projects', label: t.navProjects, icon: <Code2 size={17}/> },
    { to: '/feed', label: t.navFeed, icon: <Sparkles size={17}/> },
  ]
  return <div className="app-shell">
    <header className="topbar">
      <Link to="/" className="brand"><span className="brand-mark"><Asterisk size={25}/></span><span>VYRO</span></Link>
      <nav className="desktop-nav">{nav.map(n => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>{n.label}</NavLink>)}</nav>
      <div className="top-actions">
        <div className="lang-wrap"><Globe2 size={15}/><select aria-label={t.language} value={lang} onChange={e => setLang(e.target.value as Lang)}><option value="kk">ҚАЗ</option><option value="ru">РУС</option></select><ChevronDown size={13}/></div>
        <Link className="login-link" to="/login">{t.signIn}</Link><Link className="button button-small" to="/register">{t.signUp}<ArrowUpRight size={15}/></Link>
      </div>
      <button className="mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    {menuOpen && <div className="mobile-panel">{nav.map(n => <NavLink key={n.to} to={n.to}>{n.icon}{n.label}</NavLink>)}<div className="mobile-panel-actions"><Link to="/login">{t.signIn}</Link><Link className="button" to="/register">{t.signUp}<ArrowUpRight size={15}/></Link></div><select value={lang} onChange={e => setLang(e.target.value as Lang)}><option value="kk">Қазақша</option><option value="ru">Русский</option></select></div>}
    <main><Routes><Route path="/" element={<Landing t={t}/>}/><Route path="/login" element={<AuthPage mode="login" t={t}/>}/><Route path="/register" element={<AuthPage mode="register" t={t}/>}/><Route path="*" element={<ComingSoon t={t}/>}/></Routes></main>
    <footer className="footer"><Link to="/" className="brand"><span className="brand-mark"><Asterisk size={22}/></span><span>VYRO</span></Link><span>{t.footer}</span><span>© 2026 VYRO</span></footer>
    <nav className="bottom-nav">{nav.map(n => <NavLink key={n.to} to={n.to} end={n.to === '/'}>{n.icon}<span>{n.label}</span></NavLink>)}</nav>
  </div>
}

type T = typeof copy.kk
function Landing({t}:{t:T}) {
  const samples = [
    {name:'Visual identity / 2026', author:'Amina S.', tag:'BRANDING', image:'https://images.unsplash.com/photo-1634942536790-253a9a2c2b9b?auto=format&fit=crop&w=900&q=85', cls:'work-one'},
    {name:'Digital playground', author:'Daniyar K.', tag:'DIGITAL', image:'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85', cls:'work-two'},
    {name:'Quiet forms', author:'Mira T.', tag:'ART DIRECTION', image:'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=85', cls:'work-three'},
  ]
  const categories = [{icon:<Palette/>,name:t.design,count:'01'},{icon:<Code2/>,name:t.development,count:'02'},{icon:<Camera/>,name:t.photography,count:'03'},{icon:<Dribbble/>,name:t.art,count:'04'}]
  return <>
    <section className="hero container">
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/>{t.heroEyebrow}</div><h1>{t.heroTitleA}<br/><span>{t.heroTitleB}</span></h1><p className="hero-description">{t.heroText}</p><div className="hero-buttons"><Link to="/register" className="button">{t.start}<ArrowUpRight size={17}/></Link><Link to="/explore" className="text-button">{t.discover}<ArrowRight size={16}/></Link></div><div className="hero-proof"><div className="avatar-stack"><i>А</i><i>Д</i><i>М</i><i>+</i></div><span><b>2.4k+</b> {t.members}</span></div></div>
      <div className="hero-art"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/><div className="hero-core"><div className="core-glow"/><Asterisk size={106} strokeWidth={1.05}/></div><div className="floating-card card-top"><span className="mini-icon violet"><Palette size={16}/></span><div><b>Creative identity</b><small>Make it yours</small></div><ArrowUpRight size={15}/></div><div className="floating-card card-bottom"><span className="mini-icon blue"><Zap size={16}/></span><div><b>Ideas in motion</b><small>Share your process</small></div><span className="live-dot"/></div><div className="art-caption">VYRO / 001 <span>CREATE WITHOUT LIMITS</span></div></div>
      <div className="hero-scroll"><span/>SCROLL TO EXPLORE</div>
    </section>
    <section className="stats-strip"><div className="container stats-inner"><div><strong>2.4<span>k+</span></strong><small>{t.members}</small></div><div><strong>8.7<span>k+</span></strong><small>{t.projects}</small></div><div><strong>24</strong><small>{t.creators}</small></div><div className="stats-note"><span className="status-dot"/> A SPACE FOR WHAT'S NEXT</div></div></section>
    <section className="section container"><div className="section-heading"><div><div className="eyebrow">{t.featured}</div><h2>{t.spotlight}</h2><p>{t.spotlightText}</p></div><Link to="/projects" className="outline-link">{t.viewAll}<ArrowUpRight size={16}/></Link></div><div className="work-grid">{samples.map((s,i)=><article className={`work-card ${s.cls}`} key={s.name}><div className="work-image" style={{backgroundImage:`url(${s.image})`}}><span className="work-index">0{i+1} / 03</span><span className="work-open"><ArrowUpRight size={18}/></span></div><div className="work-meta"><div><span>{s.tag}</span><h3>{s.name}</h3><small>by {s.author}</small></div><ArrowUpRight className="work-arrow" size={18}/></div></article>)}</div></section>
    <section className="category-section"><div className="container"><div className="section-heading"><div><div className="eyebrow">{t.popular}</div><h2>{t.categories}</h2><p>{t.categoriesText}</p></div></div><div className="category-grid">{categories.map(c=><Link to="/explore" className="category-card" key={c.count}><div className="category-icon">{c.icon}</div><div><small>VYRO / {c.count}</small><h3>{c.name}</h3></div><ArrowUpRight size={18}/></Link>)}</div></div></section>
    <section className="join-section container"><div className="join-glow"/><div className="join-content"><div className="eyebrow"><span className="eyebrow-dot"/> YOUR SPACE. YOUR STORY.</div><h2>{t.joinTitle}</h2><p>{t.joinText}</p><Link to="/register" className="button">{t.createAccount}<ArrowUpRight size={17}/></Link></div><div className="join-symbol"><Asterisk size={190} strokeWidth={0.7}/></div></section>
  </>
}
function AuthPage({mode,t}:{mode:'login'|'register',t:T}) {
  const isLogin=mode==='login'
  return <section className="auth-wrap"><div className="auth-aside"><div className="auth-aside-inner"><div className="eyebrow"><span className="eyebrow-dot"/> VYRO COMMUNITY</div><h2>{isLogin?'Create. Connect. Grow.':'Your talent deserves a stage.'}</h2><p>{t.heroText}</p><div className="auth-decoration"><Asterisk size={150} strokeWidth={0.8}/></div><span className="auth-aside-foot">VYRO — CREATIVE IDENTITY PLATFORM</span></div></div><div className="auth-form-side"><div className="auth-form"><Link to="/" className="back-link">← {t.backHome}</Link><div className="eyebrow">{isLogin?'WELCOME BACK':'JOIN THE COMMUNITY'}</div><h1>{isLogin?t.loginTitle:t.registerTitle}</h1><p className="auth-subtitle">{isLogin?t.loginText:t.registerText}</p><form onSubmit={e=>e.preventDefault()}>{!isLogin&&<><label>{t.fullName}<input required placeholder={t.fullName}/></label><label>{t.username}<input required placeholder="yourname"/></label></>}<label>{t.email}<input type="email" required placeholder={t.placeholderEmail}/></label><label>{t.password}<input type="password" required minLength={8} placeholder={t.placeholderPassword}/></label>{isLogin&&<div className="forgot-row"><a href="#forgot">{t.forgot}</a></div>}<button className="button auth-submit" type="submit">{isLogin?t.signIn:t.create}<ArrowRight size={17}/></button></form><p className="auth-switch">{isLogin?t.noAccount:t.haveAccount} <Link to={isLogin?'/register':'/login'}>{isLogin?t.signUp:t.signIn}</Link></p><div className="demo-note">{t.demoNote}</div></div></div></section>
}
function ComingSoon({t}:{t:T}) {return <section className="coming container"><div className="coming-icon"><Asterisk size={54}/></div><div className="eyebrow">VYRO / IN DEVELOPMENT</div><h1>{t.explore}</h1><p>{t.demoNote}</p><Link to="/" className="button">{t.backHome}<ArrowRight size={16}/></Link></section>}
export default App
