import React, { useEffect, useState } from 'react'
import { api } from '../services/api'
import Modal from '../components/Modal'
import { Plus, Edit2, Trash2 } from 'lucide-react'

const Categories = () => {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingCategory, setEditingCategory] = useState(null)

    // Form State
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [formError, setFormError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const fetchCategories = async () => {
        setLoading(true)
        try {
            const data = await api('/api/categories')
            setCategories(data)
        } catch (err) {
            console.error("Failed to fetch categories", err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCategories()
    }, [])

    const handleOpenModal = (category = null) => {
        setFormError('')
        if (category) {
            setEditingCategory(category)
            setName(category.name)
            setDescription(category.description)
        } else {
            setEditingCategory(null)
            setName('')
            setDescription('')
        }
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingCategory(null)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setFormError('')
        setSubmitting(true)

        try {
            const payload = { name, description }
            if (editingCategory) {
                await api(`/api/categories/${editingCategory.id}`, {
                    method: 'PUT',
                    body: JSON.stringify(payload)
                })
            } else {
                await api('/api/categories', {
                    method: 'POST',
                    body: JSON.stringify(payload)
                })
            }
            handleCloseModal()
            fetchCategories()
        } catch (err) {
            setFormError(err.message || 'Failed to save category')
        } finally {
            setSubmitting(false)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this category?')) return

        try {
            await api(`/api/categories/${id}`, { method: 'DELETE' })
            fetchCategories()
        } catch (err) {
            alert(err.message || 'Failed to delete category')
        }
    }

    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">Categories</h2>
                <button className="btn btn-primary" onClick={() => handleOpenModal()}>
                    <Plus size={18} />
                    Add Category
                </button>
            </div>

            {loading ? (
                <div>Loading...</div>
            ) : (
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Description</th>
                                <th style={{ width: '100px' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.length === 0 ? (
                                <tr><td colSpan="3" style={{ textAlign: 'center' }}>No categories found.</td></tr>
                            ) : (
                                categories.map((cat) => (
                                    <tr key={cat.id}>
                                        <td>{cat.name}</td>
                                        <td>{cat.description}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button className="btn-icon" onClick={() => handleOpenModal(cat)} title="Edit">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button className="btn-icon danger" onClick={() => handleDelete(cat.id)} title="Delete">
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
                title={editingCategory ? 'Edit Category' : 'Add Category'}
            >
                <form onSubmit={handleSubmit} className="category-form">
                    {formError && <div className="error-message">{formError}</div>}

                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            placeholder="e.g. Beverages"
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Category description..."
                            rows={3}
                        />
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
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }
        .page-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--color-text);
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
        .btn-primary:disabled {
            opacity: 0.7;
            cursor: not-allowed;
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
            background-color: var(--color-bg); /* slightly darker header */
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

        /* Form Styles (reused from Login mostly) */
        .category-form {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        .form-group {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        .form-group label {
            font-weight: 500;
            font-size: 0.875rem;
            color: var(--color-text);
        }
        .form-group input, .form-group textarea {
            padding: 0.75rem;
            border: 1px solid var(--color-border);
            border-radius: var(--radius-md);
            background-color: var(--color-bg);
            color: var(--color-text);
        }
        .form-group input:focus, .form-group textarea:focus {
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

export default Categories
