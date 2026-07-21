import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

export default function Login() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [formData, setFormData] = useState({ email: '', password: '' })
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleChange = (field) => (e) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        const email = formData.email.trim()
        const password = formData.password

        if (!email || !password) {
            setError('Please enter your email and password.')
            return
        }

        setIsSubmitting(true)
        try {
            await login({ email, password })
            navigate('/')
        } catch (err) {
            setError(err.message || 'Login failed. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section className="auth-page">
            <h1>Log in</h1>
            <p className="auth-subtitle">
                Sign in to save your profile and preferences.
            </p>

            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="search-field">
                    <label htmlFor="login-email">Email</label>
                    <input
                        id="login-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange('email')}
                    />
                </div>

                <div className="search-field">
                    <label htmlFor="login-password">Password</label>
                    <input
                        id="login-password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Your password"
                        value={formData.password}
                        onChange={handleChange('password')}
                    />
                </div>

                <div className="search-actions">
                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Logging in…' : 'Log in'}
                    </button>
                </div>
            </form>

            {error && <p className="search-error">{error}</p>}

            <p className="auth-footer">
                Don&apos;t have an account?{' '}
                <Link to="/signup" className="auth-link">
                    Sign up
                </Link>
            </p>
        </section>
    )
}
