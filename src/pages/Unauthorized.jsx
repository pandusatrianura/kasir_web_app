import React from 'react'
import { Link } from 'react-router-dom'
import { ShieldAlert, ArrowLeft } from 'lucide-react'

const Unauthorized = () => {
    return (
        <div className="unauthorized-container">
            <div className="unauthorized-card">
                <ShieldAlert size={64} className="icon" />
                <h1>Access Denied</h1>
                <p>Your role is not authorized to access this page.</p>
                <Link to="/dashboard" className="btn-back">
                    <ArrowLeft size={18} /> Back to Dashboard
                </Link>
            </div>

            <style>{`
        .unauthorized-container {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background-color: var(--color-bg);
          padding: 1rem;
        }
        .unauthorized-card {
          text-align: center;
          background-color: var(--color-surface);
          padding: 3rem;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-md);
          border: 1px solid var(--color-border);
          max-width: 450px;
          width: 100%;
        }
        .icon {
            color: var(--color-danger);
            margin-bottom: 1.5rem;
        }
        h1 {
            font-size: 1.75rem;
            margin-bottom: 1rem;
            color: var(--color-text);
        }
        p {
            color: var(--color-text-muted);
            margin-bottom: 2rem;
            font-size: 1.1rem;
        }
        .btn-back {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background-color: var(--color-primary);
            color: white;
            padding: 0.75rem 1.5rem;
            border-radius: var(--radius-md);
            text-decoration: none;
            font-weight: 500;
            transition: background-color 0.2s;
        }
        .btn-back:hover {
            background-color: var(--color-primary-hover);
        }
      `}</style>
        </div>
    )
}

export default Unauthorized
