const navItems = [
  { label: 'Explore', href: '#explore' },
  { label: 'The story', href: '#story' },
  { label: 'Users', href: '#users' },
  { label: 'About', href: '#about' },
]

export function Header() {
  return (
    <header className="site-nav">
      <div className="brand">
        <a href="#explore" className="brand-mark" aria-label="e-Nirikshan home">
          <img src="/logo.png" alt="e-Nirikshan logo" />
        </a>
        <a href="#explore" className="brand-text">
          e-Nirikshan
          <small>Evidence-first Legal Metrology</small>
        </a>
      </div>
      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map((item, index) => (
          <a className={index === 0 ? 'active' : ''} key={item.href} href={item.href}>{item.label}</a>
        ))}
      </nav>
      <div className="nav-right">
        <span className="gov-chip">A Smart India<br />Hackathon 2026 project</span>
      </div>
    </header>
  )
}
