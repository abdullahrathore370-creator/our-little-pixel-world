import { useEffect, useRef, useState } from 'react'

const move = (...list) => list.map((transform) => ({ transform }))
const lunge = move('none', 'translateX(70px)', 'none')
const hop = move('none', 'translateY(-80px)', 'none', 'translateY(-40px)', 'none')

const MOVES = {
  whip: { her: lunge, him: move('none', 'translate(50px,-60px) rotate(30deg)', 'translate(40px,0) rotate(15deg)', 'none') },
  bite: { her: lunge, him: hop },
  scratch: { her: lunge, him: move('none', 'translateX(-20px)', 'translateX(20px)', 'translateX(-20px)', 'translateX(20px)', 'translateX(-20px)', 'none') },
  trap: { her: hop, him: move('none', 'rotate(90deg)', 'rotate(90deg)', 'rotate(90deg)', 'none') },
}

const BASE = `${import.meta.env.BASE_URL}assets/characters/GandalfHardcore Character Asset Pack/`

const url = (file) => `url("${encodeURI(BASE + file)}")`

// Layers are listed bottom to top. Change a filename to change the outfit.
const AYESHA = [
  'Character skin colors/Female Skin1.png',
  'Female Clothing/Boots.png',
  'Female Clothing/Skirt.png',
  'Female Clothing/Corset.png',
  'Female Hair/Female Hair1.png',
]
const TICHU = [
  'Character skin colors/Male Skin1.png',
  'Male Clothing/Pants.png',
  'Male Clothing/Shoes.png',
  'Male Clothing/Shirt.png',
  'Male Hair/Male Hair1.png',
]

const ATTACKS = {
  whip: { label: 'Whip', fx: 'CRACK!', say: 'Ow! That was uncalled for!' },
  bite: { label: 'Bite', fx: 'CHOMP!', say: 'Did you just BITE me?!' },
  scratch: { label: 'Scratch', fx: 'SCRITCH!', say: 'My hoodie! My dignity!' },
  trap: { label: 'Silly trap', fx: 'BONK!', say: 'Who put a trap here?!' },
}

// Drawings shown on top of the stage for each punishment
const PROPS = {
  whip: (
    <svg className="rr-prop rr-whip" viewBox="0 0 200 100">
      <path d="M5 70 C40 -10 90 110 130 40 S180 30 195 55" fill="none" stroke="#2b0614" strokeWidth="9" strokeLinecap="round" />
      <path d="M5 70 l-3 22" stroke="#ffe98a" strokeWidth="12" />
    </svg>
  ),
  bite: (
    <svg className="rr-prop rr-mark" viewBox="0 0 100 100">
      <path d="M5 5H95L84 38 72 12 61 38 50 12 39 38 28 12 16 38Z M5 95H95L84 62 72 88 61 62 50 88 39 62 28 88 16 62Z" fill="#fff" stroke="#2b0614" strokeWidth="4" />
    </svg>
  ),
  scratch: (
    <svg className="rr-prop rr-mark" viewBox="0 0 100 100">
      <path d="M25 5L5 85 M55 10L35 95 M88 15L65 98" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
    </svg>
  ),
}

function Sprite({ layers, flip }) {
  return (
    <div className="rr-sprite" style={{ transform: `scale(${flip ? -1 : 1}, 1)` }}>
      {layers.map((file) => (
        <i
          key={file}
          style={{
            backgroundImage: url(file),
            filter: file.includes('Hair') ? 'brightness(.3) saturate(.4)' : 'none',
          }}
        />
      ))}
    </div>
  )
}

function readCount() {
  try {
    return Number(localStorage.getItem('rr-count')) || 0
  } catch {
    return 0
  }
}

export default function RedRoom({ onBack }) {
  const [count, setCount] = useState(readCount)
  const [hit, setHit] = useState({ type: '', id: 0 })

  const stage = useRef(null)

  useEffect(() => {
    if (!hit.type) return
    const play = (selector, frames, duration = 1200) =>
      stage.current.querySelector(selector)?.animate(frames, { duration, easing: 'ease-in-out' })

    play('.rr-her', MOVES[hit.type].her, 800)
    play('.rr-him', MOVES[hit.type].him)
    play('.rr-fx', [{ opacity: 0 }, { opacity: 1 }, { opacity: 1 }, { opacity: 0 }])
    play('.rr-whip', [
      { opacity: 1, clipPath: 'inset(0 100% 0 0)' },
      { opacity: 1, clipPath: 'inset(0 0 0 0)' },
      { opacity: 1, clipPath: 'inset(0 0 0 0)' },
      { opacity: 0, clipPath: 'inset(0 0 0 0)' },
    ], 900)
    play('.rr-mark', [
      { opacity: 0, transform: 'scale(2)' },
      { opacity: 1, transform: 'scale(1)' },
      { opacity: 1, transform: 'scale(.8)' },
      { opacity: 1, transform: 'scale(1)' },
      { opacity: 0, transform: 'scale(1)' },
    ], 1200)
    play('.rr-cage', [
      { opacity: 1, transform: 'translateY(-400px)' },
      { opacity: 1, transform: 'none' },
      { opacity: 1, transform: 'none' },
      { opacity: 0, transform: 'none' },
    ], 1600)
  }, [hit])

  function save(n) {
    setCount(n)
    try {
      localStorage.setItem('rr-count', n)
    } catch {
      // storage unavailable: the game still works
    }
  }

  function attack(type) {
    save(count + 1)
    setHit({ type, id: hit.id + 1 })
  }

  const current = ATTACKS[hit.type]

  return (
    <section className="rr">
      <style>{css}</style>

      <header>
        <button onClick={onBack}>Back</button>
        <h1>Secret Red Room</h1>
        <button onClick={() => { save(0); setHit({ type: '', id: 0 }) }}>Reset</button>
      </header>
      <p className="rr-count">Punishments: {count}</p>

      {/* the key remounts the stage, so every click replays the animation */}
      <div className={`rr-stage ${hit.type}`} key={hit.id} ref={stage}>
        <div className="rr-actor rr-her"><Sprite layers={AYESHA} /></div>
        <div className="rr-actor rr-him"><Sprite layers={TICHU} flip /></div>
        {current && <b className="rr-fx">{current.fx}</b>}
        {PROPS[hit.type]}
        {hit.type === 'trap' && <div className="rr-cage" />}
      </div>

      <p className="rr-say" aria-live="polite">
        {current ? current.say : 'Tichu suspects nothing.'}
      </p>

      <div className="rr-buttons">
        {Object.entries(ATTACKS).map(([type, a]) => (
          <button key={type} onClick={() => attack(type)}>{a.label}</button>
        ))}
      </div>
    </section>
  )
}

const css = `
.rr{position:fixed;inset:0;z-index:10;display:flex;flex-direction:column;gap:8px;
  padding:12px;box-sizing:border-box;background:#5e1230;color:#fff4e0;
  font-family:'Courier New',monospace;text-align:center;overflow:auto}
.rr>*{width:100%;max-width:480px;margin:0 auto;box-sizing:border-box}
.rr header{display:flex;justify-content:space-between;align-items:center}
.rr h1{font-size:18px;margin:0;color:inherit}
.rr p{margin:0 auto}
.rr button{font:bold 15px 'Courier New',monospace;background:#fff4e0;color:#5e1230;
  border:3px solid #2b0614;box-shadow:0 4px 0 #2b0614;padding:10px;cursor:pointer}
.rr button:active{transform:translateY(4px);box-shadow:none}
.rr-stage{position:relative;flex:1;min-height:270px;overflow:hidden;border:4px solid #2b0614;
  background:linear-gradient(#a3274f 75%,#e8a0b4 75%,#c9708b)}
.rr-actor{position:absolute;bottom:12%;width:0;height:0}
.rr-her{left:27%} .rr-him{left:73%}
.rr-sprite{position:absolute;left:-40px;bottom:0;width:80px;height:64px;
  transform-origin:50% 100%;scale:4}
.rr-sprite i{
  position:absolute;
  inset:0;
  background-repeat:no-repeat;
  background-position:0 0;
  background-size:800px 448px;
  image-rendering:pixelated;
}
.rr-say{background:#fff4e0;color:#5e1230;padding:10px;min-height:44px}
.rr-buttons{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding-bottom:6px}
.rr-fx{position:absolute;top:18%;left:0;right:0;font-size:36px;color:#ffe98a;
  text-shadow:3px 3px #2b0614;opacity:0}

.rr-cage{position:absolute;left:73%;bottom:12%;width:110px;height:150px;margin-left:-55px;
  border:6px solid #2b0614;
  background:repeating-linear-gradient(90deg,transparent 0 16px,#2b0614 16px 22px);
  opacity:0}
.rr-prop{position:absolute;opacity:0;pointer-events:none}
.rr-whip{left:27%;width:50%;bottom:22%}
.rr-mark{left:73%;bottom:25%;width:110px;height:110px;margin-left:-55px}
`
