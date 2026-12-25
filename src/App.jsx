
import RedRoom from './RedRoom'
import { Surprise } from './Extras'
import { useState } from 'react'
import './App.css'

const destinations = [
  { icon: '💕', name: 'Relationship Arcade', detail: 'How well do you know us?', color: 'pink' },
  { icon: '🎀', name: 'Secret Red Room', detail: 'Someone is in trouble...', color: 'red' },
  { icon: '🎁', name: 'Hidden Surprise', detail: 'Something is waiting for you.', color: 'yellow' },
]

const questions = [
  {
    question: 'Who gets stubborn first?',
    answers: ['Ayesha, obviously 🙄', 'Tichu, the drama king', 'Both. A disaster.'],
    reactions: [
      'She knows it. She just refuses to admit it. 😂',
      'Nice try, Kuchupuchu. We both know the truth.',
      'Two stubborn people. What could possibly go wrong? 💀',
    ],
  },
  {
    question: 'Who is more clingy?',
    answers: ['Kuchupuchu 🥺', 'Tichu ❤️', 'We are equally clingy'],
    reactions: [
      'A little koala with a hoodie. Confirmed. 🐨',
      'Tichu denies everything. Nobody believes him.',
      'Separation? Never heard of it.',
    ],
  },
  {
    question: 'Who starts roasting the other?',
    answers: ['Ayesha 🔥', 'Abdullah 😈', 'It is a daily competition'],
    reactions: [
      'That innocent face is NOT fooling anyone.',
      'Tichu woke up and chose violence. 😂',
      'A relationship or a comedy roast battle?',
    ],
  },
  {
    question: 'Who is more dramatic?',
    answers: ['Ayesha 🎭', 'Abdullah 🎬', 'Both deserve an Oscar'],
    reactions: [
      'The queen of dramatic expressions. 👑',
      'Tichu needs his own television series.',
      'Award-winning nonsense. Beautiful.',
    ],
  },
  {
    question: 'Who apologises first?',
    answers: ['Ayesha 🥹', 'Abdullah ❤️', 'Nobody. We just get cute again.'],
    reactions: [
      'A rare and precious moment. Screenshot it.',
      'Tichu pretending he was not wrong.',
      'And somehow, everything is okay again. ♥',
    ],
  },
]

const attacks = [
  { name: 'WHIP', icon: '〰️', message: 'Kuchupuchu swings her cartoon whip!' },
  { name: 'BITE', icon: '🦷', message: 'Kuchupuchu delivers a dramatic little bite!' },
  { name: 'SCRATCH', icon: '🐾', message: 'Kuchupuchu unleashes the tiny claws!' },
  { name: 'TRAP', icon: '🪤', message: 'Tichu has fallen into a ridiculous trap!' },
]

function PixelCharacter({ character, name }) {
  return (
    <div className={`pixel-person ${character}`}>
      <div className="pixel-hair" />
      <div className="pixel-head">
        <span className="pixel-eyes">••</span>
        <span className="pixel-mouth">⌣</span>
      </div>
      <div className="pixel-neck" />
      <div className="pixel-body">
        <div className="pixel-arm left-arm" />
        <div className="pixel-arm right-arm" />
        <div className="pixel-pocket" />
      </div>
      <div className="pixel-legs">
        <div className="pixel-leg left-leg" />
        <div className="pixel-leg right-leg" />
      </div>
      <div className="pixel-shoes">
        <div />
        <div />
      </div>
      <span className="pixel-name">{name}</span>
    </div>
  )
}

const BIRTHDAY_BASE = `${import.meta.env.BASE_URL}assets/characters/GandalfHardcore Character Asset Pack/`

const BIRTHDAY_CHARACTERS = {
  ayesha: [
    'Character skin colors/Female Skin1.png',
    'Female Clothing/Boots.png',
    'Female Clothing/Skirt.png',
    'Female Clothing/Corset.png',
    'Female Hair/Female Hair1.png',
  ],
  abdullah: [
    'Character skin colors/Male Skin1.png',
    'Male Clothing/Pants.png',
    'Male Clothing/Shoes.png',
    'Male Clothing/Shirt.png',
    'Male Hair/Male Hair1.png',
  ],
}

function BirthdayCharacter({ character, name }) {
  return (
    <div className={`birthday-character ${character}`}>
      <div className="birthday-sprite">
        {BIRTHDAY_CHARACTERS[character].map((file) => (
          <i
            key={file}
            style={{
              backgroundImage: `url("${encodeURI(BIRTHDAY_BASE + file)}")`,
            }}
          />
        ))}
      </div>
      <span>{name}</span>
    </div>
  )
}

function App() {
  const [screen, setScreen] = useState('entrance')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)

  const [redScore, setRedScore] = useState(0)
  const [redReaction, setRedReaction] = useState(
    'Tichu is standing there... completely unaware. 😈'
  )
  const [lastAttack, setLastAttack] = useState('')
  const [reactionNumber, setReactionNumber] = useState(0)

  const currentQuestion = questions[questionIndex]

  function chooseAnswer(index) {
    if (selectedAnswer !== null) return
    setSelectedAnswer(index)
  }

  function nextQuestion() {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex(questionIndex + 1)
      setSelectedAnswer(null)
    } else {
      localStorage.setItem('quiz-done', '1')
      setScreen('quiz-result')
    }
  }

  function openQuiz() {
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setScreen('quiz')
  }

  function openRedRoom() {
    setRedScore(0)
    setRedReaction('Tichu is standing there... completely unaware. 😈')
    setLastAttack('')
    setReactionNumber(0)
    setScreen('red-room')
  }

  function performAttack(attack) {
    const reactions = [
      'Tichu jumped back in surprise! 😂',
      'Tichu is seeing cartoon stars! ⭐',
      'Tichu dramatically fell over! 😭',
      'Tichu is pretending nothing happened. 🙄',
      'The baby lion cannot stop laughing! 🦁',
    ]

    setRedScore((score) => score + 1)
    setRedReaction(
      `${attack.message} ${reactions[reactionNumber % reactions.length]}`
    )
    setReactionNumber((number) => number + 1)
    setLastAttack(attack.name)
  }

  function returnToHub() {
    setScreen('hub')
  }

  if (screen === 'red-room') return <RedRoom onBack={returnToHub} />

  if (screen === 'surprise') return <Surprise onBack={returnToHub} />

  return (
    <main className="birthday-screen">

      {screen === 'entrance' && (
        <div className="birthday-card">
          <p className="eyebrow">A LITTLE WORLD MADE FOR YOU</p>

          <div className="pixel-couple">
            <BirthdayCharacter character="ayesha" name="Kuchupuchu" />
            <div className="heart-between">♥</div>
            <BirthdayCharacter character="abdullah" name="Tichu" />
          </div>

          <p className="small-intro">HEY, KUCHUPUCHU!</p>
          <h1>Happy Birthday,<br /><span>Ayesha!</span></h1>
          <p className="subtitle">
            A tiny world, a little adventure,<br />
            and lots of mischief waiting for you.
          </p>
          <button className="start-button" onClick={() => setScreen('hub')}>
            START OUR ADVENTURE <span>→</span>
          </button>
          <p className="footer-note">MADE WITH ♥ BY TICHU</p>
        </div>
      )}

      {screen === 'hub' && (
        <div className="hub-card">
          <p className="eyebrow">WELCOME TO YOUR LITTLE WORLD</p>
          <h1 className="hub-title">Hey, <span>Kuchupuchu!</span></h1>
          <p className="subtitle">Where shall we go first?</p>

          <div className="lion">
            <span>🦁</span>
            <p>Your tiny guardian says hi!</p>
          </div>

          <div className="destination-grid">
            {destinations.map((place, index) => (
              <button
                className={`destination ${place.color}`}
                key={place.name}
                onClick={
                  index === 0
                    ? openQuiz
                    : index === 1
                      ? openRedRoom
                      : () => setScreen('surprise')
                }
              >
                <span className="destination-icon">{place.icon}</span>
                <strong>{place.name}</strong>
                <small>{place.detail}</small>
                <span className="destination-arrow">EXPLORE →</span>
              </button>
            ))}
          </div>

          <button className="back-button" onClick={() => setScreen('entrance')}>
            ← BACK TO BIRTHDAY
          </button>
          <p className="footer-note">MADE WITH ♥ BY TICHU</p>
        </div>
      )}

      {screen === 'quiz' && (
        <div className="hub-card quiz-card">
          <p className="eyebrow">💕 THE RELATIONSHIP ARCADE</p>
          <div className="quiz-progress">
            QUESTION {questionIndex + 1} / {questions.length}
          </div>
          <div className="quiz-hearts">♥ ♥ ♥</div>
          <h1 className="quiz-title">{currentQuestion.question}</h1>
          <p className="subtitle">Choose your answer, Kuchupuchu!</p>

          <div className="answer-list">
            {currentQuestion.answers.map((answer, index) => (
              <button
                key={answer}
                className={`answer-button ${selectedAnswer === index ? 'chosen' : ''}`}
                onClick={() => chooseAnswer(index)}
                disabled={selectedAnswer !== null}
              >
                <span>{['A', 'B', 'C'][index]}</span>
                {answer}
              </button>
            ))}
          </div>

          {selectedAnswer !== null && (
            <div className="quiz-reaction">
              <span>💬 TICHU SAYS</span>
              <p>{currentQuestion.reactions[selectedAnswer]}</p>
              <button className="start-button" onClick={nextQuestion}>
                {questionIndex === questions.length - 1
                  ? 'SEE YOUR RESULT →'
                  : 'NEXT QUESTION →'}
              </button>
            </div>
          )}

          <button className="back-button" onClick={returnToHub}>
            ← BACK TO WORLD
          </button>
        </div>
      )}

      {screen === 'quiz-result' && (
        <div className="hub-card result-card">
          <p className="eyebrow">ARCADE COMPLETED!</p>
          <div className="result-emoji">🏆💕</div>
          <h1 className="hub-title">That's our kind of love!</h1>
          <p className="subtitle">
            Five questions, unlimited chaos.<br />
            And somehow, we still choose each other. ♥
          </p>
          <div className="result-message">
            <span>UNLOCKED</span>
            <strong>Certified Trouble Makers</strong>
            <p>Achievement earned by Kuchupuchu & Tichu.</p>
          </div>
          <button className="start-button" onClick={returnToHub}>
            BACK TO OUR WORLD →
          </button>
        </div>
      )}

      {screen === 'red-room' && (
        <div className="hub-card red-room-card">
          <p className="eyebrow">🎀 THE SECRET RED ROOM</p>
          <h1 className="hub-title">Uh oh, <span>Tichu!</span></h1>
          <p className="subtitle">Kuchupuchu is in charge now. 😈</p>

          <div className="red-score">
            <span>CHAOS POINTS</span>
            <strong>{redScore}</strong>
          </div>

          <div className="red-stage">
            <div className="stage-decoration decoration-one">✦</div>
            <div className="stage-decoration decoration-two">♥</div>
            <div className="stage-decoration decoration-three">✧</div>

            <div className={`stage-characters ${lastAttack ? `attack-${lastAttack.toLowerCase()}` : ''}`}>
              <PixelCharacter character="ayesha-person" name="KUCHUPUCHU" />
              <div className="stage-divider">VS</div>
              <PixelCharacter
                character={`tichu-person ${lastAttack ? `react-${lastAttack.toLowerCase()} reaction-${reactionNumber % 2}` : ''}`}
                name="TICHU"
              />
            </div>

            <div className="stage-floor" />
          </div>

          <div className="character-legend">
            <span>♥ Ayesha controls the chaos</span>
            <span>☻ Tichu takes the reactions</span>
          </div>

          <p className="red-instruction">CHOOSE YOUR PUNISHMENT</p>

          <div className="attack-grid">
            {attacks.map((attack) => (
              <button
                className={`attack-button ${lastAttack === attack.name ? 'attack-selected' : ''}`}
                key={attack.name}
                onClick={() => performAttack(attack)}
              >
                <span>{attack.icon}</span>
                <strong>{attack.name}</strong>
              </button>
            ))}
          </div>

          <div className="red-reaction">
            <span>💬 TICHU SAYS</span>
            <p>{redReaction}</p>
          </div>

          <button className="back-button" onClick={returnToHub}>
            ← ESCAPE TO OUR WORLD
          </button>
        </div>
      )}

    </main>
  )
}

export default App
