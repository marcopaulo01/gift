
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

function Congrats1() {
  const navigate = useNavigate()
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const emojis = ['🎉', '🎊', '❤️', '⭐', '✨', '🎈', '💖', '🎁', '🥳', '🌟']

    const createParticle = () => ({
      id: Math.random(),
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      left: Math.random() * 100,
      size: Math.random() * 25 + 15,
      duration: Math.random() * 4 + 3,
      drift: Math.random() * 200 - 100
    })

    const interval = setInterval(() => {
      setParticles(prev => [
        ...prev.filter(p => !p.finished),
        createParticle()
      ])
    }, 150)

    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #1e1b4b, #581c87, #831843)',
      color: 'white'
    }}>

      <style>{`
        @keyframes rain {
          0% {
            transform: translate(0, -10vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translate(var(--drift), 110vh) rotate(720deg);
            opacity: 0;
          }
        }

        @keyframes pop {
          0% { transform: scale(0); }
          70% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }

        @keyframes glow {
          0%, 100% { text-shadow: 0 0 10px #fff; }
          50% { text-shadow: 0 0 30px #f0abfc, 0 0 50px #ec4899; }
        }
      `}</style>

      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            top: 0,
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            pointerEvents: 'none',
            animation: `rain ${p.duration}s linear forwards`,
            '--drift': `${p.drift}px`
          }}
        >
          {p.emoji}
        </div>
      ))}

      <div style={{
        zIndex: 2,
        padding: '20px',
        animation: 'pop 0.8s ease-out'
      }}>
        <h1 style={{
          fontSize: 'clamp(32px, 6vw, 55px)',
          animation: 'glow 2s infinite'
        }}>
          🎉 Congratulations! 🎉
        </h1>

        <p style={{ fontSize: '20px' }}>
          You have a gift waiting for you! 🎁
        </p><br></br>

        <button
          onClick={() => navigate('/quiz1')}
          style={{
            padding: '18px 35px',
            fontSize: '20px',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '15px',
            background: '#ec4899',
            color: 'white',
            cursor: 'pointer',
            boxShadow: '0 0 25px #ec4899'
          }}
        >
          🎁 Claim your gift
        </button>
      </div>
    </div>
  )
}

export default Congrats1
