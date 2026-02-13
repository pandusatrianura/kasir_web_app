import React, { useState } from 'react'
import { api } from '../services/api'
import { Calendar, DollarSign, ShoppingBag, FileText } from 'lucide-react'

const Reports = () => {
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState('')
    const [report, setReport] = useState(null)
    const [loading, setLoading] = useState(false)
    const [searched, setSearched] = useState(false)

    const handleSearch = async (e) => {
        e.preventDefault()
        setLoading(true)
        setSearched(true)
        try {
            let endpoint = '/api/reports'
            const queryParams = new URLSearchParams()
            if (startDate) queryParams.append('start_date', startDate)
            if (endDate) queryParams.append('end_date', endDate)

            const queryString = queryParams.toString()
            if (queryString) {
                endpoint += `?${queryString}`
            }

            const data = await api(endpoint)
            setReport(data)
        } catch (err) {
            console.error("Failed to fetch report", err)
            alert("Failed to load report")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <h2 className="page-title">Sales Reports</h2>

            <div className="filter-section">
                <form onSubmit={handleSearch} className="report-form">
                    <div className="form-group">
                        <label>Start Date</label>
                        <div className="input-wrapper">
                            <Calendar size={18} className="input-icon" />
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>End Date</label>
                        <div className="input-wrapper">
                            <Calendar size={18} className="input-icon" />
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary">
                        Generate Report
                    </button>
                </form>
            </div>

            {loading ? (
                <div className="loading-state">Loading report data...</div>
            ) : searched && report ? (
                <div className="report-results">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon revenue">
                                <DollarSign size={24} />
                            </div>
                            <div className="stat-info">
                                <h3>Total Revenue</h3>
                                <p className="stat-value">Rp {report.total_revenue.toLocaleString()}</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon transactions">
                                <ShoppingBag size={24} />
                            </div>
                            <div className="stat-info">
                                <h3>Total Transactions</h3>
                                <p className="stat-value">{report.total_transactions}</p>
                            </div>
                        </div>
                    </div>

                    <div className="full-width-section">
                        <h3>Product Sales Breakdown</h3>
                        {report.most_sold_product && report.most_sold_product.length > 0 ? (
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Product Name</th>
                                        <th>Quantity Sold</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {report.most_sold_product.map((p, idx) => (
                                        <tr key={idx}>
                                            <td>{p.name}</td>
                                            <td>{p.quantity_sold}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <p>No product sales data for this period.</p>
                        )}
                    </div>
                </div>
            ) : searched ? (
                <div className="empty-state">No data found or an error occurred.</div>
            ) : (
                <div className="empty-state">Select dates to generate a report.</div>
            )}

            <style>{`
        /* Reuse common styles */
        .page-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--color-text);
          margin-bottom: 2rem;
        }
        
        .filter-section {
            background-color: var(--color-surface);
            padding: 1.5rem;
            border-radius: var(--radius-md);
            border: 1px solid var(--color-border);
            margin-bottom: 2rem;
        }
        .report-form {
            display: flex;
            align-items: flex-end;
            gap: 1rem;
            flex-wrap: wrap;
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
        .input-wrapper {
          position: relative;
        }
        .input-icon {
          position: absolute;
          left: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--color-text-muted);
        }
        .input-wrapper input {
          padding: 0.75rem 0.75rem 0.75rem 2.5rem;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          background-color: var(--color-bg);
          color: var(--color-text);
        }
        
        .btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius-md);
          font-weight: 500;
          font-size: 0.875rem;
          border: none;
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
            color: var(--color-text);
        }

        .data-table {
            width: 100%;
            border-collapse: collapse;
        }
        .data-table th, .data-table td {
            text-align: left;
            padding: 0.75rem;
            border-bottom: 1px solid var(--color-border);
            color: var(--color-text);
        }
        .data-table th {
            color: var(--color-text-muted);
            font-weight: 600;
            font-size: 0.875rem;
        }
        
        .empty-state, .loading-state {
            text-align: center;
            padding: 2rem;
            color: var(--color-text-muted);
            font-style: italic;
        }
      `}</style>
        </div>
    )
}

export default Reports
