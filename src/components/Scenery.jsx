// 頁尾的風景和小火車，沿用自己另一個作品「沿途」的插圖
function Carriage({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect y="4" width="70" height="26" rx="6" fill="#ffc83d" />
      <path d="M8 10h14v9H8zM28 10h14v9H28zM48 10h14v9H48z" fill="#fff7ec" />
      <circle cx="16" cy="32" r="5" fill="var(--ink)" />
      <circle cx="54" cy="32" r="5" fill="var(--ink)" />
      <path d="M70 22h8" stroke="var(--ink)" strokeWidth="3" />
    </g>
  )
}

export default function Scenery() {
  return (
    <div className="scenery" aria-hidden="true">
      <svg viewBox="0 0 1200 170" preserveAspectRatio="xMidYMax slice">
        <circle cx="190" cy="66" r="32" fill="var(--sun)" opacity=".75" />
        <g className="stars" fill="var(--sun)">
          <circle cx="90" cy="30" r="1.8" />
          <circle cx="300" cy="16" r="1.5" />
          <circle cx="545" cy="28" r="2" />
          <circle cx="690" cy="14" r="1.5" />
          <circle cx="985" cy="22" r="2" />
          <circle cx="1110" cy="44" r="1.5" />
        </g>
        <g fill="var(--cloud)" opacity=".85">
          <ellipse cx="420" cy="42" rx="46" ry="12" />
          <ellipse cx="452" cy="34" rx="26" ry="10" />
          <ellipse cx="860" cy="30" rx="54" ry="12" />
          <ellipse cx="826" cy="38" rx="30" ry="9" />
        </g>
        <path d="M0 132L140 62l120 60 120-72 140 76 120-56 140 58 120-70 140 64 160-42v90H0z" fill="var(--mountain)" />
        <path d="M0 142q150-40 300-4t300-2 300 4 300-10v40H0z" fill="var(--hill)" />
        <path
          d="M96 138l12-30 12 30zM120 140l10-24 10 24zM640 136l12-30 12 30zM1110 134l12-30 12 30zM1136 136l9-22 9 22z"
          fill="var(--tree)"
        />
        <path d="M0 158h1200" stroke="var(--rail)" strokeWidth="3" />
        <path d="M0 162h1200" stroke="var(--rail)" strokeWidth="4" strokeDasharray="4 14" />
        <g className="train">
          <g transform="translate(0 122)">
            <Carriage x={0} />
            <Carriage x={78} />
            <Carriage x={156} />
            <g transform="translate(234 0)">
              <path d="M0 4h44c16 0 26 10 30 26H0z" fill="#f0603c" />
              <path d="M8 10h16v10H8zM30 10h14c6 1 10 5 12 10H30z" fill="#fff7ec" />
              <circle cx="16" cy="32" r="5" fill="var(--ink)" />
              <circle cx="52" cy="32" r="5" fill="var(--ink)" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}
