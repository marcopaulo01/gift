import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <h1>Welcome! 🎄</h1>
      <Link to="/Congrats1">Open your gift1 🎁</Link><br></br>
      <Link to="/Congrats2">Open your gift2 🎁</Link>
    </div>
  )
}

export default Home