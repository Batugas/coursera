import { useDispatch } from 'react-redux'
import { increment, decrement, removeItem } from '../store/cartSlice'

export default function CartItemRow({ item }) {
  const dispatch = useDispatch()
  return (
    <div className="row">
      <img src={item.image} alt={item.name} />
      <div className="grow">
        <div style={{fontWeight:600}}>{item.name}</div>
        <div style={{opacity:.8}}>Unit: ${item.price.toFixed(2)}</div>
      </div>
      <div>Qty: {item.qty}</div>
      <div className="actions">
        <button className="btn" onClick={() => dispatch(increment(item.id))}>+</button>
        <button className="btn" onClick={() => dispatch(decrement(item.id))}>-</button>
        <button className="btn" onClick={() => dispatch(removeItem(item.id))}>Delete</button>
      </div>
    </div>
  )
}
