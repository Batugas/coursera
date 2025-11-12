import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { selectItems, selectCount, selectTotal } from '../store/cartSlice'
import CartItemRow from '../components/CartItemRow'

export default function Cart() {
  const items = useSelector(selectItems)
  const count = useSelector(selectCount)
  const total = useSelector(selectTotal)

  return (
    <div className="container">
      <h2>Shopping Cart</h2>
      <div style={{opacity:.8, marginBottom:12}}>Total items: {count}</div>

      {items.length === 0 && (
        <div style={{marginTop:12}}>
          Your cart is empty. <Link className="link" to="/products">Continue shopping</Link>
        </div>
      )}

      {items.map(item => <CartItemRow key={item.id} item={item} />)}

      <div className="summary">
        <div>Total</div>
        <div style={{fontWeight:700}}>${total.toFixed(2)}</div>
      </div>

      <div className="actions" style={{marginTop:16}}>
        <button className="btn" onClick={() => alert('Checkout Coming Soon')}>Checkout</button>
        <Link to="/products"><button className="btn" style={{background:'#555'}}>Continue Shopping</button></Link>
      </div>
    </div>
  )
}
