// Opening monogram: gold laurel wreath + readable "A & S" (client: not basic, but clearly readable).
function Branch({ side }) {
  const c = 90, r = 70, sx = side === 'left' ? 1 : -1
  const leaves = []
  const leaf = (x, y, ang, len, w, key, op) => {
    // leaf base sits on the stem; the leaf grows out along `ang`
    const dx = Math.cos(ang), dy = Math.sin(ang)
    const tip = [x + dx * len, y + dy * len]
    const nx = -dy * w, ny = dx * w
    const m = [x + dx * len * 0.5, y + dy * len * 0.5]
    leaves.push(
      <path key={key} opacity={op}
        d={`M${x} ${y} Q${m[0] + nx} ${m[1] + ny} ${tip[0]} ${tip[1]} Q${m[0] - nx} ${m[1] - ny} ${x} ${y}Z`} />,
    )
  }
  for (let i = 0; i < 9; i++) {
    const deg = 102 + i * 16
    const a = (deg * Math.PI) / 180
    const x = c + r * Math.cos(a) * sx, y = c + r * Math.sin(a)
    // direction of travel up the stem (towards the top of the circle)
    const tx = -Math.sin(a) * sx, ty = Math.cos(a)
    const t = Math.atan2(ty, tx)
    const s = 1 - i * 0.05
    leaf(x, y, t + 0.75, 13 * s, 3.4 * s, 'o' + i, 1)
    leaf(x, y, t - 0.75, 11 * s, 3 * s, 'i' + i, 0.85)
  }
  const top = (102 + 8 * 16 + 10) * Math.PI / 180
  const tipX = c + r * Math.cos(top) * sx, tipY = c + r * Math.sin(top)
  const a0 = (102 * Math.PI) / 180
  const p0 = [c + r * Math.cos(a0) * sx, c + r * Math.sin(a0)]
  return (
    <g>
      <path d={`M${p0[0]} ${p0[1]} A${r} ${r} 0 0 ${side === 'left' ? 1 : 0} ${tipX} ${tipY}`} fill="none" stroke="url(#mgGold)" strokeWidth="1.1" />
      <g fill="url(#mgGold)">{leaves}</g>
    </g>
  )
}

export default function Monogram() {
  return (
    <div className="monogram">
      <svg className="mg-wreath" viewBox="0 0 180 180" aria-hidden="true">
        <defs>
          <linearGradient id="mgGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#c9a96a" />
            <stop offset=".5" stopColor="#a8834d" />
            <stop offset="1" stopColor="#d4b97f" />
          </linearGradient>
        </defs>
        <Branch side="left" />
        <Branch side="right" />
        <path d="M90 156 l3 4 -3 4 -3 -4z" fill="url(#mgGold)" />
      </svg>
      <div className="mg-letters" aria-label="A and S">
        <b className="mg-a">A</b>
        <i className="mg-amp">&amp;</i>
        <b className="mg-s">S</b>
      </div>
    </div>
  )
}
