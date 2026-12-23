import { useState } from 'react'

const NAV_COLORS = { dark: '#1b1512', light: '#fff7ec' } // 手機瀏覽器網址列的顏色，和 --bg 一樣

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]').content = NAV_COLORS[theme]
}

// 圖示代表按下去會變成什麼：深色時是太陽，淺色時是月亮
export default function ThemeToggle() {
  // 一開始的深淺色由 index.html 裡的 script 決定
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const next = theme === 'dark' ? 'light' : 'dark'
  const label = next === 'light' ? '切換成淺色' : '切換成深色'

  const toggle = () => {
    applyTheme(next)
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch { /* 存不了就只在這次有效 */ }
  }

  return (
    <button className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      {next === 'light' ? (
        <svg key="sun" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="5" fill="currentColor" />
          <path
            d="M12 1.500v3M12 19.500v3M1.5 12h3M19.5 12h3M4.6 4.600l2.1 2.100M17.3 17.300l2.1 2.100M4.6 19.400l2.1-2.100M17.3 6.700l2.1-2.1"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg key="moon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 14.500A9 9 0 0 1 9.5 3.500a9 9 0 1 0 11 11z" fill="currentColor" />
        </svg>
      )}
    </button>
  )
}
