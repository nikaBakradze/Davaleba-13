import { useState } from 'react'
import './App.css'

const products = [
  {
    id: 1,
    title: 'ყურსასმენი',
    price: 129,
    category: 'Electronics',
  },
  {
    id: 2,
    title: 'შარვალი',
    price: 49,
    category: 'Clothing',
  },
  {
    id: 3,
    title: 'ლეპტოპი',
    price: 199,
    category: 'Electronics',
  },
  {
    id: 4,
    title: 'ფეხსაცმელი',
    price: 89,
    category: 'Clothing',
  },
]

function ProductCard({ product, onAddToCart }) {
  const cardClassName = `product-card ${
    product.category === 'Electronics' ? 'electronics-card' : ''
  }`

  return (
    <article className={cardClassName}>
      <span className="product-category">{product.category}</span>
      <h2>{product.title}</h2>
      <p className="product-price">${product.price}</p>
      <button type="button" onClick={onAddToCart}>
        Add to Cart
      </button>
    </article>
  )
}

function App() {
  const [cartCount, setCartCount] = useState(0)

  const handleAddToCart = () => {
    setCartCount((currentCount) => currentCount + 1)
  }

  return (
    <main className="app">
      <header className="cart-header">კალათა: {cartCount} ნივთი</header>

      <section className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </section>
    </main>
  )
}

export default App
