import products from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Products() {
  const categories = Array.from(new Set(products.map(p => p.category)))
  return (
    <div className="container">
      {categories.map(cat => (
        <section key={cat} className="section">
          <h2>{cat}</h2>
          <div className="grid">
            {products.filter(p => p.category === cat).map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
