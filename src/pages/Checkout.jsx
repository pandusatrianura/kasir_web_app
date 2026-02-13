import React, { useEffect, useState } from 'react'
import { api } from '../services/api'
import { Search, ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react'

const Checkout = () => {
    const [products, setProducts] = useState([])
    const [cart, setCart] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        fetchProducts()
    }, [])

    // Debounce search
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchProducts(searchTerm)
        }, 500)
        return () => clearTimeout(delayDebounceFn)
    }, [searchTerm])

    const fetchProducts = async (query = '') => {
        try {
            const endpoint = query ? `/api/products?name=${encodeURIComponent(query)}` : '/api/products'
            const data = await api(endpoint)
            setProducts(data)
        } catch (err) {
            console.error("Failed to fetch products", err)
        } finally {
            setLoading(false)
        }
    }

    const addToCart = (product) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.product.id === product.id)
            if (existing) {
                return prev.map((item) =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }
            return [...prev, { product, quantity: 1 }]
        })
    }

    const removeFromCart = (productId) => {
        setCart((prev) => prev.filter((item) => item.product.id !== productId))
    }

    const updateQuantity = (productId, delta) => {
        setCart((prev) => {
            return prev.map((item) => {
                if (item.product.id === productId) {
                    const newQty = Math.max(1, item.quantity + delta)
                    return { ...item, quantity: newQty }
                }
                return item
            })
        })
    }

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + item.product.price * item.quantity, 0)
    }

    const handleCheckout = async () => {
        if (cart.length === 0) return
        if (!window.confirm('Process transaction?')) return

        setSubmitting(true)
        try {
            const payload = {
                checkout: cart.map((item) => ({
                    product_id: item.product.id,
                    quantity: item.quantity,
                })),
            }

            await api('/api/transactions/checkout', {
                method: 'POST',
                body: JSON.stringify(payload),
            })

            alert('Transaction successful!')
            setCart([])
            // Refresh products to update stock if needed, though API doesn't push updates.
            fetchProducts(searchTerm)
        } catch (err) {
            alert(err.message || 'Transaction failed')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="checkout-container">
            <div className="products-section">
                <div className="section-header">
                    <h2>Products</h2>
                    <div className="search-bar compact">
                        <Search size={18} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {loading ? (
                    <div>Loading products...</div>
                ) : (
                    <div className="products-grid">
                        {products.length === 0 ? (
                            <p>No products found.</p>
                        ) : (
                            products.map(product => (
                                <div
                                    key={product.id}
                                    className={`product-card ${product.stock <= 0 ? 'disabled' : ''}`}
                                    onClick={() => product.stock > 0 && addToCart(product)}
                                >
                                    <div className="product-info">
                                        <h3>{product.name}</h3>
                                        <p className="product-category">{product.category_name}</p>
                                        <p className="product-stock">Stock: {product.stock}</p>
                                    </div>
                                    <div className="product-price">
                                        Rp {product.price.toLocaleString()}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            <div className="cart-section">
                <h2>Current Order</h2>

                <div className="cart-items">
                    {cart.length === 0 ? (
                        <div className="empty-cart">
                            <ShoppingCart size={48} />
                            <p>Cart is empty</p>
                            <p className="hint">Select products to add them to order</p>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.product.id} className="cart-item">
                                <div className="cart-item-info">
                                    <h4>{item.product.name}</h4>
                                    <p>Rp {item.product.price.toLocaleString()}</p>
                                </div>
                                <div className="cart-item-actions">
                                    <button className="qty-btn" onClick={() => updateQuantity(item.product.id, -1)}>
                                        <Minus size={14} />
                                    </button>
                                    <span className="qty">{item.quantity}</span>
                                    <button className="qty-btn" onClick={() => updateQuantity(item.product.id, 1)}>
                                        <Plus size={14} />
                                    </button>
                                    <button className="remove-btn" onClick={() => removeFromCart(item.product.id)}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-footer">
                    <div className="total-row">
                        <span>Total:</span>
                        <span className="total-amount">Rp {calculateTotal().toLocaleString()}</span>
                    </div>
                    <button
                        className="checkout-btn"
                        disabled={cart.length === 0 || submitting}
                        onClick={handleCheckout}
                    >
                        {submitting ? 'Processing...' : 'Complete Payment'}
                    </button>
                </div>
            </div>

            <style>{`
        .checkout-container {
            display: flex;
            height: calc(100vh - 64px - 4rem); /* Adjust based on layout padding/header */
            gap: 2rem;
        }

        /* Products Section */
        .products-section {
            flex: 1;
            display: flex;
            flex-direction: column;
            overflow: hidden;
        }
        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        .section-header h2 {
            font-size: 1.5rem;
            color: var(--color-text);
        }
        .search-bar.compact {
            position: relative;
            width: 250px;
        }
        .search-bar.compact .search-icon {
            position: absolute;
            left: 0.5rem;
            top: 50%;
            transform: translateY(-50%);
            color: var(--color-text-muted);
        }
        .search-bar.compact input {
            width: 100%;
            padding: 0.5rem 0.5rem 0.5rem 2rem;
            border: 1px solid var(--color-border);
            border-radius: var(--radius-md);
            background-color: var(--color-surface);
            color: var(--color-text);
        }

        .products-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
            gap: 1rem;
            overflow-y: auto;
            padding-right: 0.5rem;
            padding-bottom: 1rem;
        }
        .product-card {
            background-color: var(--color-surface);
            border: 1px solid var(--color-border);
            border-radius: var(--radius-md);
            padding: 1rem;
            cursor: pointer;
            transition: all 0.2s;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 120px;
        }
        .product-card:hover {
            transform: translateY(-2px);
            border-color: var(--color-primary);
            box-shadow: var(--shadow-sm);
        }
        .product-card.disabled {
            opacity: 0.6;
            cursor: not-allowed;
            background-color: var(--color-bg);
        }
        .product-info h3 {
            font-size: 1rem;
            font-weight: 600;
            color: var(--color-text);
            margin-bottom: 0.25rem;
        }
        .product-category {
            font-size: 0.75rem;
            color: var(--color-text-muted);
        }
        .product-stock {
            font-size: 0.75rem;
            color: var(--color-text-muted);
            margin-top: 0.25rem;
        }
        .product-price {
            margin-top: 0.75rem;
            font-weight: 700;
            color: var(--color-primary);
        }

        /* Cart Section */
        .cart-section {
            width: 350px;
            background-color: var(--color-surface);
            border-radius: var(--radius-md);
            border: 1px solid var(--color-border);
            display: flex;
            flex-direction: column;
            padding: 1.5rem;
        }
        .cart-section h2 {
            font-size: 1.25rem;
            margin-bottom: 1.5rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--color-border);
        }
        .cart-items {
            flex: 1;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        .empty-cart {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100%;
            color: var(--color-text-muted);
            text-align: center;
        }
        .empty-cart .hint {
            font-size: 0.875rem;
            margin-top: 0.5rem;
        }
        
        .cart-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--color-border);
        }
        .cart-item-info h4 {
            font-size: 0.9rem;
            font-weight: 600;
            color: var(--color-text);
        }
        .cart-item-info p {
            font-size: 0.8rem;
            color: var(--color-text-muted);
        }
        .cart-item-actions {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .qty-btn {
            width: 24px;
            height: 24px;
            border-radius: 4px;
            border: 1px solid var(--color-border);
            background-color: var(--color-bg);
            color: var(--color-text);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
        }
        .qty-btn:hover {
            border-color: var(--color-primary);
        }
        .qty {
            font-weight: 600;
            font-size: 0.9rem;
            min-width: 1.5rem;
            text-align: center;
        }
        .remove-btn {
            background: none;
            border: none;
            color: var(--color-text-muted);
            cursor: pointer;
            margin-left: 0.5rem;
        }
        .remove-btn:hover {
            color: var(--color-danger);
        }

        .cart-footer {
            margin-top: 1.5rem;
            padding-top: 1rem;
            border-top: 1px solid var(--color-border);
        }
        .total-row {
            display: flex;
            justify-content: space-between;
            font-size: 1.25rem;
            font-weight: 700;
            margin-bottom: 1rem;
        }
        .total-amount {
            color: var(--color-primary);
        }
        .checkout-btn {
            width: 100%;
            padding: 1rem;
            background-color: var(--color-primary);
            color: white;
            border: none;
            border-radius: var(--radius-md);
            font-weight: 600;
            font-size: 1rem;
            cursor: pointer;
            transition: background-color 0.2s;
        }
        .checkout-btn:hover {
            background-color: var(--color-primary-hover);
        }
        .checkout-btn:disabled {
            opacity: 0.7;
            cursor: not-allowed;
            background-color: var(--color-text-muted);
        }

        @media (max-width: 768px) {
            .checkout-container {
                flex-direction: column;
                height: auto;
            }
            .cart-section {
                width: 100%;
                height: 400px; /* Fixed height for mobile cart area? or just auto */
            }
        }
      `}</style>
        </div>
    )
}

export default Checkout
