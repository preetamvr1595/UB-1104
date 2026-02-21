import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, Mail, Eye, EyeOff, Loader2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const inputStyle = {
    width: '100%',
    background: 'rgba(250, 218, 221, 0.03)',
    border: '1px solid rgba(250, 218, 221, 0.1)',
    borderRadius: '10px',
    padding: '12px 12px 12px 40px',
    fontSize: '12px',
    fontFamily: 'var(--font-orbitron)',
    color: '#F5F0FF',
    outline: 'none',
    letterSpacing: '0.1em',
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
};

const Login = () => {
    const navigate = useNavigate()
    const { login } = useAuth()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)
        try {
            const user = await login(email, password)
            navigate(user.role === 'doctor' ? '/dashboard/doctor' : '/dashboard/patient')
        } catch (err) {
            setError('Access denied. Invalid credentials.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="max-w-md mx-auto py-10">
            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="glass-card-premium p-8"
            >
                <div className="text-center mb-8">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                        style={{
                            background: 'linear-gradient(135deg, rgba(250, 218, 221, 0.1), rgba(233, 213, 255, 0.08))',
                            border: '1px solid rgba(250, 218, 221, 0.2)',
                            boxShadow: '0 0 30px rgba(250, 218, 221, 0.08)',
                        }}>
                        <Lock style={{ color: '#FADADD' }} size={28} />
                    </div>
                    <h2 className="text-2xl font-bold font-orbitron gradient-text-pink">IDENTITY ACCESS</h2>
                    <p className="text-sm mt-2 font-orbitron uppercase tracking-widest"
                        style={{ color: 'rgba(196, 181, 253, 0.35)' }}>Provide Your Secure Credentials</p>
                </div>

                {error && (
                    <div className="text-xs p-3 rounded-xl mb-6 font-orbitron uppercase text-center"
                        style={{
                            background: 'rgba(239, 68, 68, 0.08)',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            color: '#f87171'
                        }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-4">
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: 'rgba(196, 181, 253, 0.4)' }} />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="EMAIL ADDRESS"
                                style={inputStyle}
                                onFocus={e => {
                                    e.target.style.borderColor = 'rgba(250, 218, 221, 0.45)';
                                    e.target.style.boxShadow = '0 0 20px rgba(250, 218, 221, 0.1)';
                                }}
                                onBlur={e => {
                                    e.target.style.borderColor = 'rgba(250, 218, 221, 0.1)';
                                    e.target.style.boxShadow = '';
                                }}
                            />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: 'rgba(196, 181, 253, 0.4)' }} />
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="SECURE PASSWORD"
                                style={{ ...inputStyle, paddingRight: '40px' }}
                                onFocus={e => {
                                    e.target.style.borderColor = 'rgba(196, 181, 253, 0.4)';
                                    e.target.style.boxShadow = '0 0 15px rgba(124, 58, 237, 0.1)';
                                }}
                                onBlur={e => {
                                    e.target.style.borderColor = 'rgba(196, 181, 253, 0.1)';
                                    e.target.style.boxShadow = '';
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:text-white"
                                style={{ color: 'rgba(196, 181, 253, 0.4)' }}
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 mt-4 rounded-xl font-orbitron text-sm uppercase tracking-widest relative overflow-hidden flex items-center justify-center gap-2 transition-all glow-btn-pink ripple-btn"
                    >
                        {isLoading ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            'ACCESS SECURE HUB'
                        )}
                    </button>

                    <p className="text-center text-xs font-orbitron uppercase tracking-widest" style={{ color: 'rgba(196, 181, 253, 0.3)' }}>
                        New Entity? <Link to="/signup" className="transition-colors hover:text-white" style={{ color: '#D8B4F8' }}>Initialize Node</Link>
                    </p>
                </form>
            </motion.div>
        </div>
    )
}

export default Login
