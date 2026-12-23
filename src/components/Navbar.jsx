import { formatClock, useActiveSection, useNow } from '../hooks'
import ThemeToggle from './ThemeToggle'

const LINKS = [
  { id: 'awards', label: '經歷' },
  { id: 'projects', label: '作品' },
  { id: 'skills', label: '技能' },
  { id: 'friends', label: '友站' },
  { id: 'contact', label: '聯絡' },
]
const SECTION_IDS = ['home', ...LINKS.map((link) => link.id)]

// 時鐘獨立成一個元件，每秒更新時只會重新渲染它自己
function Clock() {
  const now = useNow()
  return <time className="nav-clock">{formatClock(now)}</time>
}

export default function Navbar() {
  const active = useActiveSection(SECTION_IDS)

  return (
    <header className="nav">
      <div className="nav-in">
        <a href="#home" className="brand" aria-label="宥成，回到最上面">
          <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
            <circle cx="16" cy="16" r="14" fill="#fffdf7" stroke="#2a1f17" strokeWidth="2" />
            <circle cx="16" cy="16" r="10.5" fill="none" stroke="#e2cdb2" />
            <g className="needle">
              <path d="M16 5l3.6 11H12.4z" fill="#f0603c" />
              <path d="M16 27l3.6-11H12.4z" fill="#2a1f17" />
            </g>
            <circle cx="16" cy="16" r="1.6" fill="#fffdf7" />
          </svg>
          <span>宥成</span>
        </a>
        <Clock />
        <nav className="nav-links">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? 'is-active' : ''}
              aria-current={active === link.id ? 'true' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
