import { useState } from 'react'
import './App.css'
import DealerRegister from './pages/DealerRegister'
import AdminDashboard from './pages/AdminDashboard'
const products = [
  { id: 1, name: 'Premium Rice', kh: 'អង្ករប្រណិត', size: '5 KG', price: 6, emoji: '🌾' },
  { id: 2, name: 'Premium Rice', kh: 'អង្ករប្រណិត', size: '10 KG', price: 11, emoji: '🌾' },
  { id: 3, name: 'Premium Rice', kh: 'អង្ករប្រណិត', size: '25 KG', price: 26, emoji: '🌾' },
  { id: 4, name: 'Premium Rice', kh: 'អង្ករប្រណិត', size: '50 KG', price: 49, emoji: '🌾' },
]

function App() {
  const [mode, setMode] = useState('retail')
  const [cart, setCart] = useState([])
const [showDealer, setShowDealer] = useState(false)
const [showAdmin, setShowAdmin] = useState(false)
  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(item => item.id === product.id)
      if (found) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  )

   
    if (showDealer) {
  return (
    <div>
      <button
        onClick={() => setShowDealer(false)}
        style={{
          padding: '12px 20px',
          background: '#294d34',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          margin: '15px'
        }}
      >
        ← Back to Home
      </button>

      <DealerRegister />
    </div>
  )
}
    if (showAdmin) {
  return <AdminDashboard />
}
return (<div className="app">

      <header className="header">
        <div className="brand">
          <span className="brand-icon">🌾</span>
          <div>
            <h2>PREMIERE RICE</h2>
            <small>Where Every Grain Tells a Story</small>
          </div>
        </div>
        <div className="cart-icon">
          🛒 <span>{cart.reduce((s, i) => s + i.qty, 0)}</span>
        </div>
      <button
  onClick={() => setShowDealer(true)}
  className="dealer-button"
>
  Dealer Registration
</button>
<button
  onClick={() => setShowAdmin(true)}
  className="dealer-button"
>
  🔐 Admin Dashboard
</button>
</header>

      <section className="hero">
        <p className="eyebrow">PREMIUM CAMBODIAN RICE</p>
        <h1>From Our Fields<br />To Your Table.</h1>
        <p>គុណភាពអង្ករខ្មែរ សម្រាប់គ្រប់គ្រួសារ</p>
        <button onClick={() =>
          document.getElementById('products').scrollIntoView()
        }>
          Shop Now →
        </button>
      </section>

      <section className="order-section">
        <h2>Choose Your Shopping Type</h2>
        <p>ជ្រើសរើសប្រភេទការទិញរបស់អ្នក</p>

        <div className="mode-selector">
          <button
            className={mode === 'retail' ? 'active' : ''}
            onClick={() => setMode('retail')}
          >
            🛍️ Retail<br />
            <small>លក់រាយ</small>
          </button>

          <button
            className={mode === 'wholesale' ? 'active' : ''}
            onClick={() => setMode('wholesale')}
          >
            🏢 Wholesale<br />
            <small>លក់ដុំ</small>
          </button>
        </div>
      </section>

      <section className="products" id="products">
        <div className="section-title">
          <div>
            <h2>Our Rice Products</h2>
            <p>ផលិតផលអង្កររបស់យើង</p>
          </div>
          <span>View All →</span>
        </div>

        <div className="product-grid">
          {products.map(product => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <span>{product.emoji}</span>
                <small>{product.size}</small>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.kh}</p>
                <div className="product-bottom">
                  <strong>${product.price.toFixed(2)}</strong>
                  <button onClick={() => addToCart(product)}>
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {mode === 'wholesale' && (
        <section className="wholesale-info">
          <h2>Wholesale Ordering</h2>
          <p>ប្រព័ន្ធកម្មង់ទិញសម្រាប់ Dealer និងអ្នកលក់បន្ត</p>
          <ul>
            <li>Bulk Order by Bag / Ton</li>
            <li>Special Dealer Pricing</li>
            <li>Delivery Cost Calculator</li>
            <li>Labor Cost Calculator</li>
          </ul>
          <p>Wholesale pricing: Contact Admin for approval.</p>
        </section>
      )}

      <section className="cart-section">
        <h2>🛒 Your Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map(item => (
              <div className="cart-row" key={item.id}>
                <span>{item.size} × {item.qty}</span>
                <strong>${(item.price * item.qty).toFixed(2)}</strong>
              </div>
            ))}
            <h3>Total: ${total.toFixed(2)}</h3>
            <button className="checkout">
              Continue to Checkout
            </button>
          </>
        )}
      </section>

      <footer>
        <h3>PREMIERE RICE 🌾</h3>
        <p>Where Every Grain Tells a Story.</p>
        <small>© 2026 PREMIERE RICE. All rights reserved.</small>
      </footer>

    </div>
  )
}

export default App
