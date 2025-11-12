import { Link } from 'react-router-dom'

export default function Landing() {
  const bg = 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1600&auto=format&fit=crop'
  return (
    <div className="landing-hero" style={{ backgroundImage:`url(${bg})` }}>
      <div className="landing-overlay" />
      <div className="landing-box">
        <h1 className="landing-title">Verdant Haven</h1>
        <p className="landing-sub">
          We curate resilient houseplants for every home. From sun-drenched window sills to cozy low-light corners,
          our selection brings living greenery to your everyday spaces.
        </p>
        <Link to="/products"><button className="btn">Get Started</button></Link>
      </div>
    </div>
  )
}
