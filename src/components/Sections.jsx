import { useState } from 'react'
import Scenery from './Scenery'
import { profile, awards, projects, skills, friends, socials } from '../data/profile'
import { skillIcons } from '../data/skillIcons'
import { getAge, getGreeting, useNow, useTrainRoute } from '../hooks'

function PlaneTrail() {
  return (
    <svg className="plane-trail" viewBox="0 0 260 110" aria-hidden="true">
      <path
        d="M4 98C60 96 96 70 122 48S186 14 214 20"
        fill="none"
        stroke="#c9b396"
        strokeWidth="2.5"
        strokeDasharray="2 9"
        strokeLinecap="round"
      />
      <g transform="translate(206 4) rotate(-14 24 16)">
        <path d="M2 17l34-5c6-1 11 1 11 4s-5 5-11 4z" fill="var(--ink)" />
        <path d="M20 14L30 1h5l-4 13zM20 18l8 12h5l-3-12zM4 16L1 8h4l5 7z" fill="#f0603c" />
      </g>
    </svg>
  )
}

// 首頁右邊的證件卡
function IdCard() {
  const fields = [
    {
      label: '學校',
      value: (
        <>
          <a href={profile.school.url} target="_blank" rel="noreferrer">{profile.school.name}</a>{' '}
          <a href={profile.department.url} target="_blank" rel="noreferrer">{profile.department.name}</a>
        </>
      ),
    },
    { label: '生日', value: `2007/06/17（${getAge(profile.birthday)} 歲，${profile.zodiac}）` },
    { label: 'MBTI', value: profile.mbti },
    { label: '旅行', value: profile.travel },
  ]

  return (
    <div className="id-card">
      <div className="id-head">
        <img src={`${import.meta.env.BASE_URL}image/owo.jpg`} alt="宥成的頭像，一隻黃色小雞玩偶" />
        <p className="id-name">
          {profile.nameZh}
          <span>{profile.name}</span>
        </p>
      </div>
      <dl>
        {fields.map((field) => (
          <div key={field.label}>
            <dt>{field.label}</dt>
            <dd>{field.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function Hero() {
  const now = useNow(60 * 1000) // 招呼語只需要每分鐘檢查一次
  return (
    <section id="home" className="hero">
      <PlaneTrail />
      <div className="hero-text">
        <p className="greeting hand">{getGreeting(now.getHours())}{profile.nameZh}の自己紹介です。</p>
        <h1>
          嗨，我是{profile.nameZh}，<br />
          平常在寫<mark>後端</mark>。
        </h1>
        <p className="lead">{profile.intro}</p>
        <div className="actions">
          <a className="btn btn-primary" href="#projects">看看作品</a>
          <a className="btn" href="#contact">聯絡我</a>
        </div>
      </div>
      <IdCard />
    </section>
  )
}

export function Awards() {
  return (
    <section id="awards" className="block">
      <h2 className="reveal">競賽經歷</h2>
      <ul className="awards">
        {awards.map((award) => (
          <li key={award.title} className="reveal">
            <a className="award" href={award.url} target="_blank" rel="noreferrer">
              <span className={`stamp hand ${award.first ? 'stamp--first' : ''}`}>
                <b>{award.rank}</b>
                <small>{award.year}</small>
              </span>
              <span className="award-text">
                <b>{award.title}</b>
                <span>{award.group}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

// 作品做成車票，整張都可以點
function Ticket({ project, number }) {
  return (
    <a
      className="ticket reveal"
      style={{ '--c': project.color }}
      href={project.url}
      target="_blank"
      rel="noreferrer"
    >
      <span className="tk-main">
        <b className="tk-title">{project.title}</b>
        <span className="tk-desc">{project.description}</span>
        <span className="tk-info">
          <span><small>負責</small>{project.role}</span>
          <span><small>備註</small>{project.tags.join('、')}</span>
        </span>
      </span>
      <span className="tk-stub">
        <b aria-hidden="true">{String(number).padStart(2, '0')}</b>
        <span className="tk-bar" aria-hidden="true" />
        <span className="tk-go">{project.action}</span>
      </span>
    </a>
  )
}

export function Projects() {
  return (
    <section id="projects" className="block">
      <h2 className="reveal">做過的東西</h2>
      <div className="tickets">
        {projects.map((project, i) => (
          <Ticket key={project.title} project={project} number={i + 1} />
        ))}
      </div>
    </section>
  )
}

// 一塊平板底座，字直接站在上面
function Flatcar({ children, ...props }) {
  return (
    <li {...props}>
      {children}
      <i aria-hidden="true" /><i aria-hidden="true" />
    </li>
  )
}

// 蒸汽火車頭的剪影，車頭朝右
const ENGINE_PATH =
  'M0 2h38v5h-4v13h18a8 8 0 0 1 16 0h18V9h-4V3h18v6h-4v11h4a12 12 0 0 1 12 12v18H0zM9 13v13h17V13z'

// 帶隊的車頭；往左跑的那列用 CSS 翻面
function Engine() {
  return (
    <Flatcar className="sk-engine" aria-hidden="true">
      <svg viewBox="0 0 116 50" fill="currentColor">
        <path d={ENGINE_PATH} fillRule="evenodd" />
      </svg>
    </Flatcar>
  )
}

// 一整串技能：車頭帶隊，手寫小字是類別，後面跟著該類的技能
function SkillList({ hidden }) {
  return (
    <ul className="sk-list" aria-hidden={hidden}>
      <Engine />
      {skills.flatMap((group) => [
        <Flatcar key={group.title}>
          <span className="sk-group hand">{group.title}，{group.description}</span>
        </Flatcar>,
        ...group.items.map((item) => (
          <Flatcar key={item}>
            {skillIcons[item] && (
              <svg className="sk-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={skillIcons[item]} />
              </svg>
            )}
            {item}
          </Flatcar>
        )),
      ])}
    </ul>
  )
}

// 兩串一樣的字接在一起跑，才能無縫循環
function SkillRow({ direction, hidden }) {
  return (
    <div className={`sk-row sk-row--${direction}`}>
      <div className="sk-track">
        <SkillList hidden={hidden} />
        <SkillList hidden />
      </div>
    </div>
  )
}

// 按鈕圖示代表按下去會怎樣：畫紅線的火車是暫停，沒有紅線的是繼續
function ToggleButton({ paused, onClick }) {
  const label = paused ? '繼續' : '暫停'
  return (
    <button className="sk-toggle" onClick={onClick} aria-label={label} title={label}>
      <svg viewBox="-6 -8 128 66" aria-hidden="true">
        <path d={ENGINE_PATH} fill="currentColor" fillRule="evenodd" />
        {!paused && (
          <g strokeLinecap="round">
            <path d="M16 54L100 -4" stroke="var(--bg)" strokeWidth="17" />
            <path d="M16 54L100 -4" stroke="var(--slash)" strokeWidth="7" />
          </g>
        )}
      </svg>
    </button>
  )
}

export function Skills() {
  const [paused, setPaused] = useState(false)
  const trainRef = useTrainRoute()
  return (
    <section id="skills" className="block">
      <div className="sk-head">
        <h2 className="reveal">我會的東西</h2>
        <ToggleButton paused={paused} onClick={() => setPaused((p) => !p)} />
      </div>
      {/* 暫停狀態用 data 屬性，不要放進 className，否則重新渲染會洗掉 is-in */}
      <div ref={trainRef} className="sk-view reveal" data-paused={paused}>
        <SkillRow direction="right" />
        <SkillRow direction="left" hidden />
      </div>
    </section>
  )
}

export function Friends() {
  return (
    <section id="friends" className="block">
      <h2 className="reveal">友達のWeb</h2>
      <div className="tags">
        {friends.map((friend) => (
          <a
            key={friend.url}
            className="tag reveal"
            style={{ '--c': friend.color }}
            href={friend.url}
            target="_blank"
            rel="noreferrer"
          >
            <b>{friend.name}</b>
            <span>{friend.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="block">
      <h2 className="reveal">寄張明信片給我</h2>
      <div className="postcard reveal">
        <p className="pc-msg hand">不管是程式、日文、料理還是哲學問題，都歡迎來找我聊天。</p>
        <div className="pc-side">
          <span className="pc-stamp hand" aria-hidden="true">宥</span>
          <dl>
            {socials.map((social) => (
              <div key={social.label}>
                <dt>{social.label}</dt>
                <dd>
                  <a
                    href={social.url}
                    target={social.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noreferrer"
                  >
                    {social.text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <Scenery />
      <p>© {new Date().getFullYear()} {profile.nameZh} {profile.name}</p>
    </footer>
  )
}
