import { useState } from 'react'

export function Surprise({ onBack }) {
  const [celebrating, setCelebrating] = useState(false)

  const portrait = `${import.meta.env.BASE_URL}assets/birthday/couple-portrait.png`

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
        }
        .ex .party {
          font-size: 30px;
        }
        .ex .wish {
          background: #fff0dc;
          border: 2px dashed #c92f52;
          padding: 15px;
          max-width: 340px;
          line-height: 1.8;
        }
      `}</style>

      <button onClick={onBack}>← BACK TO OUR WORLD</button>

      {open ? (
        <>
          <h1>HAPPY BIRTHDAY, AYESHA!</h1>

          <div className="hearts">♥ ♥ ♥</div>

          <p className="birthday-message">
            Mera Kuchupuchu,
            <br />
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
            {celebrating ? 'CELEBRATE AGAIN! ✨' : 'TAP FOR A LITTLE SURPRISE 🎉'}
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
          <p>
            Complete the Relationship Arcade and Secret Red Room to unlock
            your surprise.
          </p>
        </>
      )}
    </section>
  )
}