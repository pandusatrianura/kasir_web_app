import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBag, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Landing = () => {
    const { isAuthenticated } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard')
        }
    }, [isAuthenticated, navigate])
    return (
        <div className="landing-page">
            <header className="landing-header">
                <div className="logo">
                    <ShoppingBag size={28} className="logo-icon" />
                    <h1>Kasir App</h1>
                </div>
                <nav>
                    <Link to="/login" className="btn-login">Login</Link>
                </nav>
            </header>

            <main>
                <section className="hero-section">
                    <div className="hero-content">
                        <h2>Streamline Your Business with Our Modern Kasir</h2>
                        <p>
                            Experience the future of retail management. Our simple, intuitive, and powerful
                            Point of Sale system helps you manage sales, inventory, and reports with ease.
                        </p>
                        <div className="hero-actions">
                            <Link to="/login" className="btn-cta">
                                Get Started <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                    <div className="hero-image">
                        {/* Placeholder since generation failed */}
                        <div className="placeholder-image">
                            <div className="floating-card c1">
                                <TrendingUp size={32} />
                                <span>Real-time Analytics</span>
                            </div>
                            <div className="floating-card c2">
                                <ShoppingBag size={32} />
                                <span>Easy Checkout</span>
                            </div>
                            <div className="floating-card c3">
                                <ShieldCheck size={32} />
                                <span>Secure Transactions</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="features-section">
                    <div className="feature-card">
                        <ShoppingBag size={40} className="feature-icon" />
                        <h3>Product Management</h3>
                        <p>Easily organize your inventory with categories, stock tracking, and quick search.</p>
                    </div>
                    <div className="feature-card">
                        <TrendingUp size={40} className="feature-icon" />
                        <h3>Sales Reporting</h3>
                        <p>Gain insights into your business performance with detailed daily and custom reports.</p>
                    </div>
                    <div className="feature-card">
                        <ShieldCheck size={40} className="feature-icon" />
                        <h3>Secure & Reliable</h3>
                        <p>Built with modern security standards to keep your transaction data safe.</p>
                    </div>
                </section>
            </main>

            <footer className="landing-footer">
                <p>&copy; {new Date().getFullYear()} Kasir App. All rights reserved.</p>
            </footer>

            <style>{`
        .landing-page {
          min-height: 100vh;
          background-color: var(--color-bg);
          color: var(--color-text);
          display: flex;
          flex-direction: column;
        }
        
        /* Header */
        .landing-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--color-primary);
        }
        .logo h1 {
            font-size: 1.5rem;
            font-weight: 700;
        }
        .btn-login {
            display: inline-block;
            padding: 0.6rem 1.5rem;
            border-radius: 50px;
            font-weight: 600;
            color: var(--color-primary);
            background-color: transparent;
            border: 2px solid var(--color-primary);
            transition: all 0.2s;
            text-decoration: none;
        }
        .btn-login:hover {
            background-color: var(--color-primary);
            color: white;
            transform: translateY(-2px);
            box-shadow: 0 4px 6px -1px rgba(99, 102, 241, 0.3);
        }

        /* Hero */
        .hero-section {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 4rem 2rem;
            max-width: 1200px;
            margin: 0 auto;
            gap: 4rem;
        }
        .hero-content {
            flex: 1;
            max-width: 600px;
        }
        .hero-content h2 {
            font-size: 3.5rem;
            line-height: 1.2;
            font-weight: 800;
            margin-bottom: 1.5rem;
            background: linear-gradient(to right, var(--color-primary), #a855f7);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .hero-content p {
            font-size: 1.25rem;
            color: var(--color-text-muted);
            margin-bottom: 2.5rem;
            line-height: 1.6;
        }
        .btn-cta {
            display: inline-flex;
            align-items: center;
            gap: 0.75rem;
            background-color: var(--color-primary);
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            font-weight: 600;
            font-size: 1.125rem;
            transition: transform 0.2s, box-shadow 0.2s;
            box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.3);
        }
        .btn-cta:hover {
            transform: translateY(-2px);
            box-shadow: 0 20px 25px -5px rgba(99, 102, 241, 0.4);
            text-decoration: none;
        }
        
        .hero-image {
            flex: 1;
            display: flex;
            justify-content: center;
            position: relative;
        }
        
        /* Placeholder Image Art */
        .placeholder-image {
            position: relative;
            width: 400px;
            height: 400px;
            background: radial-gradient(circle at center, rgba(99, 102, 241, 0.1) 0%, transparent 70%);
        }
        .floating-card {
            position: absolute;
            background-color: var(--color-surface);
            padding: 1.5rem;
            border-radius: 1rem;
            box-shadow: var(--shadow-md);
            display: flex;
            align-items: center;
            gap: 1rem;
            border: 1px solid var(--color-border);
            animation: float 6s ease-in-out infinite;
        }
        .floating-card span {
            font-weight: 600;
        }
        .c1 { top: 10%; left: 0; animation-delay: 0s; color: var(--color-primary); }
        .c2 { top: 40%; right: -20px; animation-delay: 2s; color: var(--color-success); }
        .c3 { bottom: 10%; left: 20px; animation-delay: 4s; color: #f59e0b; }

        @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
        }

        /* Features */
        .features-section {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            padding: 4rem 2rem;
            max-width: 1200px;
            margin: 0 auto;
        }
        .feature-card {
            background-color: var(--color-surface);
            padding: 2rem;
            border-radius: 1rem;
            border: 1px solid var(--color-border);
            text-align: center;
            transition: transform 0.2s;
        }
        .feature-card:hover {
            transform: translateY(-5px);
        }
        .feature-icon {
            color: var(--color-primary);
            margin-bottom: 1.5rem;
        }
        .feature-card h3 {
            font-size: 1.25rem;
            margin-bottom: 1rem;
        }
        .feature-card p {
            color: var(--color-text-muted);
        }

        /* Footer */
        .landing-footer {
            text-align: center;
            padding: 2rem;
            border-top: 1px solid var(--color-border);
            color: var(--color-text-muted);
            margin-top: auto;
        }

        @media (max-width: 768px) {
            .hero-section {
                flex-direction: column;
                text-align: center;
                padding: 2rem 1.5rem;
            }
            .hero-content h2 {
                font-size: 2.5rem;
            }
            .placeholder-image {
                width: 100%;
                max-width: 300px;
                height: 300px;
            }
            .c2 { right: 0; }
        }
      `}</style>
        </div>
    )
}

export default Landing
