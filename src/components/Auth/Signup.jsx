import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

export default function Signup() {
    const { signup } = useAuth()
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    })
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleChange = (field) => (e) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        const name = formData.name.trim()
        const email = formData.email.trim()
        const password = formData.password

        if (!name || !email || !password) {
            setError('Please fill in all fields.')
            return
        }

        setIsSubmitting(true)
        try {
            await signup({ name, email, password })
            navigate('/')
        } catch (err) {
            setError(err.message || 'Sign up failed. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section className="auth-page">
            <h1>Sign up</h1>
            <p className="auth-subtitle">
                Create an account to personalize your brewery finder.
            </p>

            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="search-field">
                    <label htmlFor="signup-name">Name</label>
                    <input
                        id="signup-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange('name')}
                    />
                </div>

                <div className="search-field">
                    <label htmlFor="signup-email">Email</label>
                    <input
                        id="signup-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange('email')}
                    />
                </div>

                <div className="search-field">
                    <label htmlFor="signup-password">Password</label>
                    <input
                        id="signup-password"
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={handleChange('password')}
                    />
                </div>

                <div className="search-actions">
                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Creating account…' : 'Sign up'}
                    </button>
                </div>
            </form>

            {error && <p className="search-error">{error}</p>}

            <p className="auth-footer">
                Already have an account?{' '}
                <Link to="/login" className="auth-link">
                    Log in
                </Link>
            </p>
        </section>
    )
}
