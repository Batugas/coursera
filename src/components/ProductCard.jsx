import { useDispatch, useSelector } from 'react-redux'
import { addItem, selectItems } from '../store/cartSlice'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const items = useSelector(selectItems)
  const inCart = items.some(i => i.id === product.id)

  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <div className="card-body">
        <div style={{fontWeight:600}}>{product.name}</div>
        <div className="price">${product.price.toFixed(2)}</div>
        <button className="btn" disabled={inCart} onClick={() => dispatch(addItem(product))}>
          {inCart ? 'Added' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}
