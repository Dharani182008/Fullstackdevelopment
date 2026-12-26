import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [cart, setCart] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [apiStatus, setApiStatus] = useState('Checking...')

useEffect(() => {
  fetch('http://localhost:5000/api/health')
    .then((response) => response.json())
    .then((data) => {
      setApiStatus(data.status === 'success' ? 'Connected' : 'Disconnected')
    })
    .catch(() => {
      setApiStatus('Disconnected')
    })
}, [])
const products = [
  {
    id: 1,
    name: 'Notebook',
    price: 50,
    category: 'Stationery',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500'
  },
  {
    id: 2,
    name: 'College Bag',
    price: 599,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'
  },
  {
    id: 3,
    name: 'Water Bottle',
    price: 199,
    category: 'Essentials',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500'
  },
  {
    id: 4,
    name: 'Pen Set',
    price: 80,
    category: 'Stationery',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=500'
  },
  {
    id: 5,
    name: 'Headphones',
    price: 499,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
  },
  
]


  return (
    <div className="app">
      <header className="navbar">
        <h1>Campus Essentials 🎒</h1>
        <input
        type="text"
        placeholder="Search campus essentials..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        />
        <span className="api-status">
          {apiStatus === 'Connected' ? '🟢 API Connected' : '🔴 API Disconnected'}
        </span>
        <div className="cart">
           🛒 Cart ({cart.length})
           <p>Total: ₹{cart.reduce((sum, item) => sum + item.price, 0)}</p>
        </div>
      </header>

      <section className="hero">
        <h2>Welcome to Campus Essentials!</h2>
        <p>Everything you need for your college life in one place.</p>
        <button onClick={() => document.getElementById('products').scrollIntoView()}>
          Shop Now
        </button>
      </section>

      <section className="products" id="products">
        <h2>Campus Essentials</h2>
      <div className="category-buttons">
       {['All', 'Stationery', 'Accessories', 'Essentials', 'Electronics'].map((item) => (
       <button
      key={item}
      onClick={() => setCategory(item)}
      className={category === item ? 'active' : ''}
    >
      {item}
    </button>
  ))}
</div>

        <div className="product-grid">
           {products
             .filter((product) =>
              product.name.toLowerCase().includes(search.toLowerCase()) &&
              (category === 'All' || product.category === category)
            )
              .map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                {product.image ? (
                  <img src={product.image} alt={product.name} />
                ) : (
                  product.emoji
                )}
              </div>
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <h3>₹{product.price}</h3>
              <button onClick={() => setCart([...cart, product])}>
               Add to Cart
              </button>
              <button onClick={() => setSelectedProduct(product)}>
               View Details
              </button>
            </div>
          ))}
        </div>
      </section>

{selectedProduct && (
  <div className="details-box">
    <h2>Product Details</h2>

    <img
      src={selectedProduct.image}
      alt={selectedProduct.name}
    />

    <h3>{selectedProduct.name}</h3>

    <p>Category: {selectedProduct.category}</p>

    <h3>Price: ₹{selectedProduct.price}</h3>

    <p>Perfect for your college needs!</p>

    <button onClick={() => setCart([...cart, selectedProduct])}>
      Add to Cart
    </button>

    <button onClick={() => setSelectedProduct(null)}>
      Close
    </button>
  </div>
)}


      <footer>
        <p>© 2026 Campus Essentials | Your College Shopping Partner</p>
      </footer>
    </div>
  )
}
export default App
