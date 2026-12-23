import { useEffect, useRef, useState } from 'react'

// 每隔 interval 毫秒回傳一次目前時間
export function useNow(interval = 1000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), interval)
    return () => clearInterval(timer)
  }, [interval])
  return now
}

// 有 .reveal class 的元素捲到畫面上時，加上 .is-in 觸發進場動畫
// 同時進到畫面的元素會依序編號（--i），讓它們一個接一個出現
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            entry.target.style.setProperty('--i', i)
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          })
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// 技能列車：上下兩列其實是同一輛車，在上面往右開，出了右邊再從下面的右邊進來往左開
// 這裡量出車長和畫面寬度，算好下面那列要慢多少，兩列才接得起來
export function useTrainRoute() {
  const ref = useRef(null)
  useEffect(() => {
    const view = ref.current
    const rows = [...view.querySelectorAll('.sk-list:first-child')]

    const measure = () => {
      const lengths = rows.map((row) => {
        const first = row.firstElementChild.getBoundingClientRect()
        const last = row.lastElementChild.getBoundingClientRect()
        return Math.max(first.right, last.right) - Math.min(first.left, last.left)
      })
      const width = view.clientWidth
      const speed = width <= 520 ? 65 : 80 // 車速，每秒幾 px
      const gap = Math.min(Math.max(width * 0.4, 260), 560) // 車尾到下一班車頭的距離
      const turn = 120 // 在畫面外轉彎的距離
      const period = Math.max(...lengths, width) + gap
      // 上面的車頭開到右邊界（走了 width）時，下面的車頭要剛好在右邊界外 turn 的位置
      const lag = period - ((2 * width + turn) % period)
      view.style.setProperty('--period', `${period}px`)
      view.style.setProperty('--lap', `${period / speed}s`)
      view.style.setProperty('--lag', `${-lag / speed}s`)
    }

    // 視窗縮放或字型載入完，寬度會變，要重新量
    const observer = new ResizeObserver(measure)
    observer.observe(view)
    rows.forEach((row) => [...row.children].forEach((car) => observer.observe(car)))
    return () => observer.disconnect()
  }, [])
  return ref
}

// 回傳目前畫面中間是哪個區塊的 id，用來標示導覽列
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

// 切到別的分頁時換標題
export function useTabTitle(title, awayTitle) {
  useEffect(() => {
    document.title = title
    const handleVisibilityChange = () => {
      document.title = document.hidden ? awayTitle : title
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [title, awayTitle])
}

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']
const pad = (n) => String(n).padStart(2, '0')

export function formatClock(d) {
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} (${WEEKDAYS[d.getDay()]}) ` +
    `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

export function getGreeting(hour) {
  if (hour >= 5 && hour <= 10) return 'おはよう！'
  if (hour >= 11 && hour <= 16) return 'こんにちは！'
  return 'こんばんは！'
}

export function getAge(birthday, today = new Date()) {
  let age = today.getFullYear() - birthday.getFullYear()
  const beforeBirthday =
    today.getMonth() < birthday.getMonth() ||
    (today.getMonth() === birthday.getMonth() && today.getDate() < birthday.getDate())
  if (beforeBirthday) age--
  return age
}
