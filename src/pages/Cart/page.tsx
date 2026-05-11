import { useState } from 'react'
import { Link } from 'react-router-dom'

interface CartItem {
  id: string
  category: string
  badgeClass: string
  name: string
  desc: string
  size: string
  color: string
  img: string
  price: number
  qty: number
}

const SHIPPING = 8.99
const TAX_RATE = 0.08
const PROMO_CODE = 'SPORT10'

const initialItems: CartItem[] = [
  { id: 'item-1', category: 'Football', badgeClass: 'badge-green', name: 'Professional Football Kit', desc: 'Premium quality jersey, shorts, and socks set for competitive play.', size: 'Size: Medium', color: 'Color: Green/White', img: '/images/image1.png', price: 45.99, qty: 1 },
  { id: 'item-2', category: 'Tennis', badgeClass: 'badge-blue', name: 'Tennis Racket Pro X7', desc: 'Carbon fiber frame, perfect balance for advanced players at all court types.', size: 'Grip: 4¼', color: 'Weight: 285g', img: '/images/image2.png', price: 89.99, qty: 2 },
  { id: 'item-3', category: 'Gym', badgeClass: 'badge-orange', name: 'Pro Gym Training Gloves', desc: 'Anti-slip grip, wrist support, breathable material for intense workouts.', size: 'Size: Large', color: 'Color: Black', img: '/images/image3.png', price: 24.99, qty: 1 },
]

const recItems = [
  { name: 'Pro Cricket Bat', price: 65.00, img: '/images/image4.png', badge: 'badge-red', category: 'Cricket' },
  { name: 'Sports Duffel Bag', price: 39.99, img: '/images/image1.png', badge: 'badge-blue', category: 'Accessories' },
  { name: 'Match Basketball', price: 32.99, img: '/images/image2.png', badge: 'badge-orange', category: 'Basketball' },
]

function Cart() {
  const [items, setItems] = useState<CartItem[]>(initialItems)
  const [promoInput, setPromoInput] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoMsg, setPromoMsg] = useState({ text: '', type: '' })

  const changeQty = (id: string, delta: number) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ))
  }

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }

  const clearCart = () => setItems([])

  const addToCart = (name: string, price: number, img: string, category: string, badge: string) => {
    const id = 'item-rec-' + Date.now()
    setItems(prev => [...prev, { id, category, badgeClass: badge, name, desc: 'Premium sports equipment.', size: '', color: '', img, price, qty: 1 }])
  }

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === PROMO_CODE) {
      setPromoApplied(true)
      setPromoMsg({ text: '✅ 10% discount applied!', type: 'success' })
    } else {
      setPromoMsg({ text: '❌ Invalid promo code.', type: 'error' })
    }
  }

  const checkout = () => {
    if (items.length === 0) { alert('Your cart is empty!'); return }
    alert('🎉 Order placed successfully! Thank you for shopping with Sports Club.')
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discount = promoApplied ? subtotal * 0.10 : 0
  const afterDiscount = subtotal - discount
  const tax = afterDiscount * TAX_RATE
  const grandTotal = afterDiscount + SHIPPING + tax

  return (
    <div>
      {/* PAGE HEADER */}
      <div className="cart-page-header">
        <div className="cart-header-inner">
          <div>
            <nav className="breadcrumb">
              <Link to="/">Home</Link><span>›</span>
              <Link to="/services">Shop</Link><span>›</span>
              <span className="bc-current">Cart</span>
            </nav>
            <h1>Your <span className="highlight">Shopping Cart</span></h1>
            <p>{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
          </div>
          <div className="cart-header-icon">🛒</div>
        </div>
      </div>

      <main className="cart-main">
        {/* CART ITEMS */}
        <section className="cart-items-section">
          <div className="cart-section-title">
            <h2>Cart Items</h2>
            <button className="btn-clear-cart" onClick={clearCart}>🗑 Clear All</button>
          </div>

          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="empty-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Browse our sports equipment and add items to your cart.</p>
              <Link to="/services" className="link-button">Continue Shopping</Link>
            </div>
          ) : (
            items.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-img">
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="cart-item-info">
                  <span className={`item-category-badge ${item.badgeClass}`}>{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                  <div className="item-meta">
                    {item.size && <span className="item-size">{item.size}</span>}
                    {item.color && <span className="item-color">{item.color}</span>}
                  </div>
                </div>
                <div className="cart-item-controls">
                  <div className="qty-stepper">
                    <button className="qty-btn" onClick={() => changeQty(item.id, -1)}>−</button>
                    <span className="qty-val">{item.qty}</span>
                    <button className="qty-btn" onClick={() => changeQty(item.id, 1)}>+</button>
                  </div>
                  <div className="item-price-col">
                    <span className="unit-price" data-price={item.price}>${item.price.toFixed(2)}</span>
                    <span className="subtotal-price">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                  <button className="remove-btn" onClick={() => removeItem(item.id)}>✕</button>
                </div>
              </div>
            ))
          )}

          <div className="cart-actions">
            <Link to="/services" className="btn-continue">← Continue Shopping</Link>
          </div>
        </section>

        {/* ORDER SUMMARY */}
        <aside className="order-summary">
          <h2>Order Summary</h2>
          <div className="promo-section">
            <label>Promo Code</label>
            <div className="promo-input-row">
              <input type="text" placeholder="Enter code (e.g. SPORT10)" value={promoInput} onChange={e => setPromoInput(e.target.value)} />
              <button className="btn-promo" onClick={applyPromo}>Apply</button>
            </div>
            {promoMsg.text && <span className={`promo-msg ${promoMsg.type}`}>{promoMsg.text}</span>}
          </div>
          <div className="summary-lines">
            <div className="summary-line"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            {promoApplied && (
              <div className="summary-line discount-line">
                <span>Discount (10%)</span>
                <span style={{ color: '#2E7D32' }}>-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="summary-line"><span>Shipping</span><span>${SHIPPING.toFixed(2)}</span></div>
            <div className="summary-line"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
          </div>
          <div className="summary-total">
            <span>Grand Total</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
          <button className="btn-checkout" onClick={checkout}>🔒 Proceed to Checkout</button>
          <p className="secure-note">🛡️ Secure checkout — SSL encrypted</p>
          <div className="payment-icons">
            <span>💳</span><span>🏦</span><span>📱</span>
            <small>We accept all major payment methods</small>
          </div>
        </aside>
      </main>

      {/* RECOMMENDED */}
      <section className="recommended-section">
        <div className="recommended-inner">
          <h2>You May Also <span className="highlight">Like</span></h2>
          <div className="recommended-grid">
            {recItems.map((r, i) => (
              <div className="rec-card" key={i}>
                <img src={r.img} alt={r.name} />
                <div className="rec-info">
                  <span className={`item-category-badge ${r.badge}`}>{r.category}</span>
                  <h4>{r.name}</h4>
                  <div className="rec-price-row">
                    <span className="rec-price">${r.price.toFixed(2)}</span>
                    <button className="btn-add-rec" onClick={() => addToCart(r.name, r.price, r.img, r.category, r.badge)}>+ Add</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Cart
