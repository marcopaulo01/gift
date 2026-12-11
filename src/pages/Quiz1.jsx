import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Quiz1() {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  function checkAnswer(choice) {
    if (choice === 69) {
      navigate('/gift1')
    } else {
      setError('Wrong answer! Try again 😂')
    }
  }

  return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      <h1>🤖 Before you open it...</h1>
      <p>Solve this question:</p>

      <h2>(18 × 4) + (36 ÷ 6) - 9 = ?</h2>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '15px',
        marginTop: '30px'
      }}>
        <button style={buttonStyle} onClick={() => checkAnswer(63)}>63</button>
        <button style={buttonStyle} onClick={() => checkAnswer(69)}>69</button>
        <button style={buttonStyle} onClick={() => checkAnswer(75)}>75</button>
        <button style={buttonStyle} onClick={() => checkAnswer(81)}>81</button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  )
}

const buttonStyle = {
  width: '250px',
  padding: '18px',
  fontSize: '20px',
  fontWeight: 'bold',
  border: 'none',
  borderRadius: '12px',
  cursor: 'pointer',
  backgroundColor: '#8b5cf6',
  color: 'white'
}

export default Quiz1