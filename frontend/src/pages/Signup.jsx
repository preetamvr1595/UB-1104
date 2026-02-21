import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, User, Stethoscope, Lock, Mail, Eye, EyeOff, Loader2 } from 'lucide-react'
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

const Signup = () => {
    const navigate = useNavigate()
    const { signup } = useAuth()
    const [role, setRole] = useState('user')
    const [showPassword, setShowPassword] = useState(false)
    const [password, setPassword] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const [strength, setStrength] = useState({ score: 0, label: 'Weak', color: 'bg-slate-700' })

    const checkStrength = (val) => {
        setPassword(val)
        let score = 0
        if (val.length > 6) score++
        if (/[A-Z]/.test(val)) score++
        if (/[0-9]/.test(val)) score++
        if (/[^A-Za-z0-9]/.test(val)) score++

        const levels = [
            { label: 'Very Weak', color: 'bg-red-500' },
            { label: 'Weak', color: 'bg-orange-500' },
            { label: 'Medium', color: 'bg-yellow-500' },
            { label: 'Strong', color: 'bg-green-500' },
            { label: 'Very Strong', color: 'bg-emerald-400' }
        ]
        setStrength({ score, ...levels[score] })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)
        try {
            await signup({ name, email, password, role })
            navigate(role === 'doctor' ? '/dashboard/doctor' : '/dashboard/patient')
        } catch (err) {
            setError('Failed to initialize node. Check parameters.')
        } finally {
            setIsLoading(false)
        }
    }

    const onInputFocus = (e) => {
        e.target.style.borderColor = 'rgba(250, 218, 221, 0.45)';
        e.target.style.boxShadow = '0 0 20px rgba(250, 218, 221, 0.1)';
    };
    const onInputBlur = (e) => {
        e.target.style.borderColor = 'rgba(250, 218, 221, 0.1)';
        e.target.style.boxShadow = '';
    };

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
                            background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(236, 72, 153, 0.15))',
                            border: '1px solid rgba(196, 181, 253, 0.25)',
                            boxShadow: '0 0 30px rgba(124, 58, 237, 0.15)',
                        }}>
                        <Shield style={{ color: '#D8B4F8' }} size={28} />
                    </div>
                    <h2 className="text-2xl font-bold font-orbitron gradient-text-pink">UPLINK INITIALIZATION</h2>
                    <p className="text-sm mt-2 font-orbitron uppercase tracking-widest"
                        style={{ color: 'rgba(196, 181, 253, 0.35)' }}>Create Your Secure Identity Node</p>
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
                    {/* Role Selection */}
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { id: 'user', icon: <User size={22} />, label: 'Normal User' },
                            { id: 'doctor', icon: <Stethoscope size={22} />, label: 'Doctor' },
                        ].map(r => (
                            <motion.button
                                key={r.id}
                                type="button"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setRole(r.id)}
                                className="p-4 rounded-xl flex flex-col items-center gap-2 transition-all"
                                style={role === r.id ? {
                                    background: 'linear-gradient(135deg, rgba(250, 218, 221, 0.12), rgba(233, 213, 255, 0.08))',
                                    border: '1px solid rgba(250, 218, 221, 0.3)',
                                    color: '#FADADD',
                                    boxShadow: '0 0 20px rgba(250, 218, 221, 0.1)',
                                } : {
                                    background: 'rgba(250, 218, 221, 0.02)',
                                    border: '1px solid rgba(250, 218, 221, 0.06)',
                                    color: 'rgba(200, 190, 220, 0.35)',
                                }}
                            >
                                {r.icon}
                                <span className="text-[10px] font-orbitron uppercase tracking-widest">{r.label}</span>
                            </motion.button>
                        ))}
                    </div>

                    <div className="space-y-4">
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: 'rgba(196, 181, 253, 0.4)' }} />
                            <input type="text" required value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="FULL NAME" style={inputStyle}
                                onFocus={onInputFocus} onBlur={onInputBlur} />
                        </div>

                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: 'rgba(196, 181, 253, 0.4)' }} />
                            <input type="email" required value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="EMAIL ADDRESS" style={inputStyle}
                                onFocus={onInputFocus} onBlur={onInputBlur} />
                        </div>

                        <div className="space-y-2">
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: 'rgba(196, 181, 253, 0.4)' }} />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password} required
                                    onChange={(e) => checkStrength(e.target.value)}
                                    placeholder="CREATE PASSWORD"
                                    style={{ ...inputStyle, paddingRight: '40px' }}
                                    onFocus={onInputFocus} onBlur={onInputBlur}
                                />
                                <button type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:text-white"
                                    style={{ color: 'rgba(196, 181, 253, 0.4)' }}>
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>

                            {/* Strength Indicator */}
                            {password && (
                                <div className="space-y-1">
                                    <div className="flex justify-between items-center text-[10px] font-orbitron px-1">
                                        <span style={{ color: 'rgba(196, 181, 253, 0.3)' }}>STRENGTH:</span>
                                        <span className={`uppercase tracking-widest ${strength.color.replace('bg-', 'text-')}`}>{strength.label}</span>
                                    </div>
                                    <div className="h-1 w-full rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(strength.score + 1) * 20}%` }}
                                            className={`h-full ${strength.color}`}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <button type="submit" disabled={isLoading}
                        className="w-full py-4 mt-4 rounded-xl font-orbitron text-sm uppercase tracking-widest flex items-center justify-center gap-2 glow-btn-pink ripple-btn transition-all">
                        {isLoading ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            'INITIALIZE ENCRYPTED ACCOUNT'
                        )}
                    </button>

                    <p className="text-center text-xs font-orbitron uppercase tracking-widest" style={{ color: 'rgba(196, 181, 253, 0.3)' }}>
                        Already Recognized? <Link to="/login" className="transition-colors hover:text-white" style={{ color: '#D8B4F8' }}>Access Hub</Link>
                    </p>
                </form>
            </motion.div>
        </div>
    )
}

export default Signup
