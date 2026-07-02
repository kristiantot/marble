import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="home">
      <h1>Marble</h1>
      <p>A three.js sphere rendered with React Three Fiber.</p>
      <Link className="cta" to="/scene">
        View the scene →
      </Link>
    </div>
  )
}
