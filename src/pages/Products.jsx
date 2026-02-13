import React, { useEffect, useState } from 'react'
import { api } from '../services/api'
import Modal from '../components/Modal'
import { Plus, Edit2, Trash2, Search } from 'lucide-react'

const Products = () => {
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingProduct, setEditingProduct] = useState(null)

    // Form State
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [stock, setStock] = useState('')
    const [categoryId, setCategoryId] = useState('')
    const [formError, setFormError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const fetchProducts = async (query = '') => {
        setLoading(true)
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

    const fetchCategories = async () => {
        try {
            const data = await api('/api/categories')
            setCategories(data)
        } catch (err) {
            console.error("Failed to fetch categories", err)
        }
    }

    useEffect(() => {
        fetchProducts()
        fetchCategories()
    }, [])

    // Debounce search
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchProducts(searchTerm)
        }, 500)

        return () => clearTimeout(delayDebounceFn)
    }, [searchTerm])


    const handleOpenModal = (product = null) => {
        setFormError('')
        if (product) {
            setEditingProduct(product)
            setName(product.name)
            setPrice(product.price)
            setStock(product.stock)
            setCategoryId(product.category_id)
        } else {
            setEditingProduct(null)
            setName('')
            setPrice('')
            setStock('')
            setCategoryId('')
        }
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingProduct(null)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setFormError('')
        setSubmitting(true)

        try {
            const payload = {
                name,
                price: parseInt(price),
                stock: parseInt(stock),
                category_id: parseInt(categoryId)
            }

            if (editingProduct) {
                await api(`/api/products/${editingProduct.id}`, {
                    method: 'PUT',
                    body: JSON.stringify(payload)
                })
            } else {
                await api('/api/products', {
                    method: 'POST',
                    body: JSON.stringify(payload)
                })
            }
            handleCloseModal()
            fetchProducts(searchTerm)
        } catch (err) {
            setFormError(err.message || 'Failed to save product')
        } finally {
            setSubmitting(false)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return

        try {
            await api(`/api/products/${id}`, { method: 'DELETE' })
            fetchProducts(searchTerm)
        } catch (err) {
            alert(err.message || 'Failed to delete product')
        }
    }

    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">Products</h2>
                <button className="btn btn-primary" onClick={() => handleOpenModal()}>
                    <Plus size={18} />
                    Add Product
                </button>
            </div>

            <div className="search-bar">
                <Search size={20} className="search-icon" />
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {loading ? (
                <div>Loading...</div>
            ) : (
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th style={{ width: '100px' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length === 0 ? (
                                <tr><td colSpan="5" style={{ textAlign: 'center' }}>No products found.</td></tr>
                            ) : (
                                products.map((prod) => (
                                    <tr key={prod.id}>
                                        <td>{prod.name}</td>
                                        <td>{prod.category_name}</td>
                                        <td>Rp {prod.price.toLocaleString()}</td>
                                        <td>{prod.stock}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button className="btn-icon" onClick={() => handleOpenModal(prod)} title="Edit">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button className="btn-icon danger" onClick={() => handleDelete(prod.id)} title="Delete">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingProduct ? 'Edit Product' : 'Add Product'}
            >
                <form onSubmit={handleSubmit} className="product-form">
                    {formError && <div className="error-message">{formError}</div>}

                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            placeholder="Product Name"
                        />
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <select
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            required
                        >
                            <option value="">Select Category</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Price</label>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                required
                                min="0"
                                placeholder="0"
                            />
                        </div>

                        <div className="form-group">
                            <label>Stock</label>
                            <input
                                type="number"
                                value={stock}
                                onChange={(e) => setStock(e.target.value)}
                                required
                                min="0"
                                placeholder="0"
                            />
                        </div>
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" disabled={submitting}>
                            {submitting ? 'Saving...' : 'Save'}
                        </button>
                    </div>
                </form>
            </Modal>

            <style>{`
        /* Reuse common styles plus search specific */
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        .page-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--color-text);
        }
        .search-bar {
            position: relative;
            margin-bottom: 1.5rem;
            max-width: 400px;
        }
        .search-icon {
            position: absolute;
            left: 0.75rem;
            top: 50%;
            transform: translateY(-50%);
            color: var(--color-text-muted);
        }
        .search-bar input {
            width: 100%;
            padding: 0.75rem 0.75rem 0.75rem 2.5rem;
            border: 1px solid var(--color-border);
            border-radius: var(--radius-md);
            background-color: var(--color-surface);
            color: var(--color-text);
        }
        .search-bar input:focus {
            outline: none;
            border-color: var(--color-primary);
        }

        .btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: var(--radius-md);
          font-weight: 500;
          font-size: 0.875rem;
          border: 1px solid transparent;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-primary {
          background-color: var(--color-primary);
          color: white;
        }
        .btn-primary:hover {
          background-color: var(--color-primary-hover);
        }
        .btn-secondary {
            background-color: transparent;
            border-color: var(--color-border);
            color: var(--color-text);
        }
        .btn-secondary:hover {
            background-color: var(--color-bg);
        }

        .table-container {
            background-color: var(--color-surface);
            border-radius: var(--radius-md);
            border: 1px solid var(--color-border);
            overflow-x: auto;
        }
        .data-table {
            width: 100%;
            border-collapse: collapse;
        }
        .data-table th, .data-table td {
            text-align: left;
            padding: 1rem;
            border-bottom: 1px solid var(--color-border);
        }
        .data-table th {
            background-color: var(--color-bg);
            color: var(--color-text-muted);
            font-weight: 600;
            font-size: 0.875rem;
        }
        .data-table tr:last-child td {
            border-bottom: none;
        }
        
        .action-buttons {
            display: flex;
            gap: 0.5rem;
        }
        .btn-icon {
            background: none;
            border: none;
            cursor: pointer;
            color: var(--color-text-muted);
            padding: 0.25rem;
            border-radius: 4px;
        }
        .btn-icon:hover {
            color: var(--color-primary);
            background-color: var(--color-bg);
        }
        .btn-icon.danger:hover {
            color: var(--color-danger);
            background-color: rgba(239, 68, 68, 0.1);
        }

        .product-form {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        .form-group {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        .form-row {
            display: flex;
            gap: 1rem;
        }
        .form-row .form-group {
            flex: 1;
        }
        .form-group label {
            font-weight: 500;
            font-size: 0.875rem;
            color: var(--color-text);
        }
        .form-group input, .form-group select {
            padding: 0.75rem;
            border: 1px solid var(--color-border);
            border-radius: var(--radius-md);
            background-color: var(--color-bg);
            color: var(--color-text);
        }
        .form-group input:focus, .form-group select:focus {
            outline: none;
            border-color: var(--color-primary);
        }
        .modal-actions {
            display: flex;
            justify-content: flex-end;
            gap: 1rem;
            margin-top: 1rem;
        }
        .error-message {
            background-color: rgba(239, 68, 68, 0.1);
            color: var(--color-danger);
            padding: 0.75rem;
            border-radius: var(--radius-md);
            font-size: 0.875rem;
        }
      `}</style>
        </div>
    )
}

export default Products
