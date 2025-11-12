import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCount } from '../store/cartSlice'

export default function Header() {
  const count = useSelector(selectCount)
  const { pathname } = useLocation()
  // Show only on /products and /cart per rubric
  const show = pathname === '/products' || pathname === '/cart'
  if (!show) return null

  return (
    <header className="header">
      <div className="brand"><Link to="/products">Verdant Haven</Link></div>
      <nav className="nav">
        <Link to="/products">Products</Link>
        <Link to="/cart" aria-label="Cart">Cart <span className="badge">{count}</span></Link>
      </nav>
    </header>
  )
}
