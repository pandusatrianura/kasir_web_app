import React, { useEffect, useState } from 'react'
import { api } from '../services/api'
import { DollarSign, ShoppingBag, TrendingUp, Package } from 'lucide-react'

const Dashboard = () => {
    const [report, setReport] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const data = await api('/api/reports/hari-ini')
                setReport(data)
            } catch (err) {
                console.error("Failed to fetch dashboard data", err)
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchReport()
    }, [])

    if (loading) return <div>Loading Dashboard...</div>

    if (error) {
        return (
            <div className="dashboard">
                <h2 className="page-title">Dashboard</h2>
                <div style={{
                    padding: '3rem',
                    textAlign: 'center',
                    backgroundColor: 'var(--color-surface)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    marginTop: '2rem',
                    boxShadow: 'var(--shadow-sm)'
                }}>
                    <h3 style={{ color: 'var(--color-text)', marginBottom: '1rem', fontSize: '1.2rem' }}>
                        Welcome to the Dashboard
                    </h3>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem' }}>
                        {error.includes('role not authorized')
                            ? "You do not have permission to view sales statistics."
                            : `Unable to load dashboard data: ${error}`}
                    </p>
                </div>
            </div>
        )
    }

    // Safe defaults if API fails or returns null
    const revenue = report?.total_revenue || 0
    const transactions = report?.total_transactions || 0
    const topProducts = report?.most_sold_product || []

    return (
        <div className="dashboard">
            <h2 className="page-title">Dashboard</h2>
            <p className="subtitle">Overview for Today</p>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon revenue">
                        <DollarSign size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>Total Revenue</h3>
                        <p className="stat-value">Rp {revenue.toLocaleString()}</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon transactions">
                        <ShoppingBag size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>Transactions</h3>
                        <p className="stat-value">{transactions}</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon products">
                        <Package size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>Top Product</h3>
                        <p className="stat-value">{topProducts.length > 0 ? topProducts[0].name : '-'}</p>
                    </div>
                </div>
            </div>

            <div className="full-width-section">
                <h3>Most Sold Products Today</h3>
                {topProducts.length > 0 ? (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>Quantity Sold</th>
                            </tr>
                        </thead>
                        <tbody>
                            {topProducts.map((p, idx) => (
                                <tr key={idx}>
                                    <td>{p.name}</td>
                                    <td>{p.quantity_sold}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p>No sales yet today.</p>
                )}
            </div>

            <style>{`
        .page-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--color-text);
          margin-bottom: 0.5rem;
        }
        .subtitle {
          color: var(--color-text-muted);
          margin-bottom: 2rem;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        .stat-card {
          background-color: var(--color-surface);
          padding: 1.5rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--color-border);
          display: flex;
          align-items: center;
          gap: 1rem;
          box-shadow: var(--shadow-sm);
        }
        .stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .stat-icon.revenue { background-color: var(--color-success); }
        .stat-icon.transactions { background-color: var(--color-primary); }
        .stat-icon.products { background-color: #f59e0b; } /* Amber */

        .stat-info h3 {
          font-size: 0.875rem;
          color: var(--color-text-muted);
          margin-bottom: 0.25rem;
        }
        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-text);
        }
        
        .full-width-section {
            background-color: var(--color-surface);
            padding: 1.5rem;
            border-radius: var(--radius-md);
            border: 1px solid var(--color-border);
        }
        .full-width-section h3 {
            margin-bottom: 1rem;
        }

        .data-table {
            width: 100%;
            border-collapse: collapse;
        }
        .data-table th, .data-table td {
            text-align: left;
            padding: 0.75rem;
            border-bottom: 1px solid var(--color-border);
        }
        .data-table th {
            color: var(--color-text-muted);
            font-weight: 600;
            font-size: 0.875rem;
        }
      `}</style>
        </div>
    )
}

export default Dashboard
