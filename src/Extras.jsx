
import { useEffect, useRef, useState } from 'react'

const BASE = '/our-little-pixel-world/assets/characters/GandalfHardcore Character Asset Pack/'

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

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Could not load ${file}`))
    img.src = encodeURI(BASE + file)
  })
}

async function loadCharacter(files) {
  return Promise.all(files.map(loadImage))
}

function drawCharacter(ctx, images, x, y, flip = false) {
  ctx.save()
  if (flip) {
    ctx.translate(x + 240, 0)
    ctx.scale(-1, 1)
    x = 0
  }

  images.forEach((img, index) => {
    ctx.filter = index === images.length - 1
      ? 'brightness(.28) saturate(.5)'
      : 'none'

    // Each sprite frame is 80 × 64.
    ctx.drawImage(img, 0, 0, 80, 64, x, y, 240, 192)
  })

  ctx.restore()
  ctx.filter = 'none'
}

function pixelText(ctx, text, x, y, size, color) {
  ctx.font = `bold ${size}px monospace`
  ctx.textAlign = 'center'
  ctx.fillStyle = color
  ctx.fillText(text, x, y)
}

async function paint(canvas) {
  const [her, him] = await Promise.all([
    loadCharacter(AYESHA),
    loadCharacter(TICHU),
  ])

  const ctx = canvas.getContext('2d')
  const W = 720
  const H = 720

  ctx.imageSmoothingEnabled = false

  // Background
  ctx.fillStyle = '#fff0dc'
  ctx.fillRect(0, 0, W, H)

  // Sky
  ctx.fillStyle = '#f5c2d7'
  ctx.fillRect(20, 20, 680, 450)

  // Ground
  ctx.fillStyle = '#b9dca4'
  ctx.fillRect(20, 470, 680, 220)

  // Decorative border
  ctx.strokeStyle = '#672444'
  ctx.lineWidth = 12
  ctx.strokeRect(12, 12, 696, 696)

  // Pixel confetti
  const confetti = ['#c92f52', '#ffe98a', '#ffffff', '#a98ad8']
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = confetti[i % confetti.length]
    ctx.fillRect((i * 83) % 680 + 20, (i * 47) % 440 + 20, 8, 8)
  }

  // Birthday banner
  ctx.fillStyle = '#fff4e0'
  ctx.fillRect(75, 55, 570, 110)
  ctx.strokeStyle = '#672444'
  ctx.lineWidth = 5
  ctx.strokeRect(75, 55, 570, 110)

  pixelText(ctx, 'HAPPY BIRTHDAY', 360, 103, 36, '#672444')
  pixelText(ctx, 'AYESHA!', 360, 143,  thirty(), '#c92f52')

  // Characters
  drawCharacter(ctx, her, 105, 260)
  drawCharacter(ctx, him, 375, 260, true)

  // Character nameplates
  ctx.fillStyle = '#fff4e0'
  ctx.fillRect(100, 465, 250, 45)
  ctx.fillRect(370, 465, 250, 45)

  pixelText(ctx, 'KUCHUPUCHU', 225, 496, 21, '#672444')
  pixelText(ctx, 'TICHU', 495, 496, 21, '#672444')

  // Baby lion
  drawLion(ctx, 320, 520)

  // Footer
  pixelText(ctx, 'OUR LITTLE PIXEL WORLD', 360, 665, 24, '#672444')
}

function thirty() {
  return 38
}

function drawLion(ctx, x, y) {
  const rows = [
    '..mmmmmm..',
    '.mmffffmm.',
    'mmffffffmm',
    'mmfkffkfmm',
    'mmffffffmm',
    'mmfffkfffm',
    '.mmffffmm.',
    '..mmmmmm..',
    '...ffff...',
    '..ff..ff..',
  ]

  const colors = {
    m: '#b9652b',
    f: '#ffd57a',
    k: '#2b0614',
  }

  rows.forEach((row, rowIndex) => {
    [...row].forEach((char, colIndex) => {
      if (colors[char]) {
        ctx.fillStyle = colors[char]
        ctx.fillRect(x + colIndex * 9, y + rowIndex * 9, 9, 9)
      }
    })
  })
}


export function Surprise({ onBack }) {
  const portrait = '/our-little-pixel-world/assets/birthday/couple-portrait.png'
  const [celebrating, setCelebrating] = useState(false)

  const quizDone = localStorage.getItem('quiz-done') === '1'
  const redRoomDone = Number(localStorage.getItem('rr-count') || 0) > 0
  const open = quizDone && redRoomDone

  function savePortrait() {
    const link = document.createElement('a')
    link.href = portrait
    link.download = 'Ayesha-Birthday-Portrait.png'
    link.click()
  }

  return (
    <section className="ex">
      <style>{`
        .ex {
          position: fixed;
          inset: 0;
          z-index: 20;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          padding: 20px 14px 40px;
          box-sizing: border-box;
          background: #fff4e0;
          color: #672444;
          font-family: 'Courier New', monospace;
          text-align: center;
        }
        .ex h1 {
          margin: 8px 0;
          font-size: clamp(23px, 6vw, 32px);
        }
        .ex p { font-weight: bold; }
        .ex button {
          font: bold 15px 'Courier New', monospace;
          background: #f6c1d3;
          color: #672444;
          border: 3px solid #672444;
          border-radius: 5px;
          padding: 13px 20px;
          cursor: pointer;
        }
        .ex button:active { transform: scale(.96); }
        .ex .portrait {
          width: 100%;
          max-width: 440px;
          height: auto;
          border: 4px solid #672444;
          image-rendering: pixelated;
          box-shadow: 6px 6px 0 #e8a6c0;
        }
        .ex .birthday-message {
          font-size: clamp(19px, 5vw, 25px);
          line-height: 1.6;
          margin: 5px 0;
        }
        .ex .sub-message {
          font-size: 14px;
          line-height: 1.8;
          max-width: 340px;
        }
        .ex .hearts {
          font-size: 25px;
          letter-spacing: 10px;
          animation: heartFloat 1.5s ease-in-out infinite alternate;
        }
        .ex .party {
          font-size: 30px;
          animation: partyPop .6s ease-in-out infinite alternate;
        }
        .ex .wish {
          background: #fff0dc;
          border: 2px dashed #c92f52;
          padding: 15px;
          max-width: 340px;
          line-height: 1.8;
          animation: appear .5s ease-out;
        }
        @keyframes heartFloat {
          from { transform: translateY(0); }
          to { transform: translateY(-9px); }
        }
        @keyframes partyPop {
          from { transform: scale(.9) rotate(-5deg); }
          to { transform: scale(1.1) rotate(5deg); }
        }
        @keyframes appear {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <button onClick={onBack}>← BACK</button>

      {open ? (
        <>
          <div className="hearts">♥ ✦ ♥ ✦ ♥</div>

          <h1>HAPPY BIRTHDAY, AYESHA!</h1>

          <p className="birthday-message">
            Mera Kuchupuchu,<br />
            mera ganda paru babu ❤️
          </p>

          <p className="sub-message">
            Your very own little pixel world is made with lots of love,
            a little mischief, and one very lucky Tichu.
          </p>

          <img
            className="portrait"
            src={portrait}
            alt="Ayesha and Tichu birthday portrait"
          />

          <p className="sub-message">
            I hope your day is as cute, chaotic and special as you are.
            You deserve all the happiness in this little world and beyond. ❤️
          </p>

          <button onClick={() => setCelebrating(!celebrating)}>
            {celebrating ? 'CELEBRATE AGAIN! ✨' : 'TAP FOR A LITTLE SURPRISE 🎁'}
          </button>

          {celebrating && (
            <>
              <div className="party">🎉 💗 🎂 💗 🎉</div>
              <div className="wish">
                One giant birthday hug from Tichu! ❤️
                <br />
                And yes, you are still my favourite troublemaker.
                <br />
                Now come collect your hugs, Kuchupuchu!
              </div>
            </>
          )}

          <button onClick={savePortrait}>
            DOWNLOAD YOUR PORTRAIT ↓
          </button>

          <p className="sub-message">MADE WITH ♥ BY TICHU</p>
        </>
      ) : (
        <>
          <h1>YOUR LITTLE SURPRISE</h1>
          <p>Complete the Relationship Arcade and Secret Red Room to unlock your surprise.</p>
        </>
      )}
    </section>
  )
}
