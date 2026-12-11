import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Quiz2() {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  function checkAnswer(choice) {
    if (choice === 70) {
      navigate('/gift2')
    } else {
      setError('Wrong answer! Try again 😂')
    }
  }

  return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      <h1>🤖 Please Answer...</h1>
      <p>Solve this question:</p>

      <h2>(25 × 3) - (48 ÷ 4) + 7 = ?</h2>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '15px',
        marginTop: '30px'
      }}>
        <button style={buttonStyle} onClick={() => checkAnswer(65)}>65</button>
        <button style={buttonStyle} onClick={() => checkAnswer(70)}>70</button>
        <button style={buttonStyle} onClick={() => checkAnswer(75)}>75</button>
        <button style={buttonStyle} onClick={() => checkAnswer(80)}>80</button>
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

export default Quiz2