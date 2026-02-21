import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { Shield, Zap, Globe, Fingerprint, Activity, HeartPulse, BrainCircuit, Lock, Wifi, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedCounter from '../components/AnimatedCounter'

const featureCards = [
    { icon: <BrainCircuit size={20} />, title: 'AI Synthesis Engine', desc: 'Multi-document LLM analysis with real-time biometric fusion' },
    { icon: <Lock size={20} />, title: 'Blockchain ID', desc: 'Immutable incident records secured by distributed ledger' },
    { icon: <Wifi size={20} />, title: 'Live Telemetry Grid', desc: 'Sub-second vital node sync across emergency uplinks' },
]

const Landing = () => {
    return (
        <div className="relative min-h-screen pt-20 flex flex-col items-center overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
                <div className="flex flex-col lg:flex-row gap-12 items-center py-12 md:py-24">

                    {/* Left Column: Hero Content */}
                    <div className="flex-1 text-center lg:text-left z-10">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            {/* Status badge */}
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-[10px] font-orbitron uppercase tracking-widest"
                                style={{
                                    background: 'rgba(124, 58, 237, 0.1)',
                                    border: '1px solid rgba(196, 181, 253, 0.2)',
                                    color: '#D8B4F8',
                                    boxShadow: '0 0 20px rgba(124, 58, 237, 0.1)',
                                }}
                            >
                                <Activity size={10} className="animate-pulse" style={{ color: '#ec4899' }} />
                                Advanced Protocol: SJ-X ALPHA
                            </motion.div>

                            {/* Hero title */}
                            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.7, delay: 0.3 }}
                                    className="block text-white font-orbitron"
                                >
                                    MEDICAL
                                </motion.span>
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.7, delay: 0.5 }}
                                    className="block font-orbitron gradient-text-pink"
                                >
                                    COMMAND
                                </motion.span>
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.7, delay: 0.7 }}
                                    className="block text-white font-orbitron"
                                >
                                    CENTER.
                                </motion.span>
                            </h1>

                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 0.9 }}
                                className="text-lg mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                                style={{ color: 'rgba(148, 163, 184, 0.7)', fontFamily: 'var(--font-exo2)' }}
                            >
                                The world's most advanced autonomous emergency intelligence ecosystem. Instant diagnostic synthesis via secure biometric medical nodes.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 1.1 }}
                                className="flex flex-wrap gap-4 justify-center lg:justify-start"
                            >
                                <Link to="/signup" className="cyber-button ripple-btn hover-lift px-10 py-4 flex items-center gap-3 text-[11px]">
                                    INITIALIZE UPLINK
                                    <Zap size={16} />
                                </Link>
                                <button
                                    className="px-10 py-4 rounded-lg text-[11px] font-orbitron uppercase tracking-widest transition-all hover:bg-white/5"
                                    style={{
                                        border: '1px solid rgba(196, 181, 253, 0.1)',
                                        color: 'rgba(148, 163, 184, 0.5)',
                                    }}>
                                    SYSTEM ARCHIVE
                                </button>
                            </motion.div>

                            {/* Stats row */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.7, delay: 1.4 }}
                                className="flex gap-8 mt-12 justify-center lg:justify-start items-stretch"
                            >
                                {[
                                    { val: 99.9, suffix: '%', label: 'Uptime SLA', decimals: 1 },
                                    { val: 2, suffix: 's', prefix: '<', label: 'Response', decimals: 0 },
                                    { val: 256, suffix: '-bit', prefix: 'AES-', label: 'Encrypted', decimals: 0 },
                                ].map(({ val, suffix, prefix, label, decimals }, i) => (
                                    <div key={i} className="text-center lg:text-left relative" style={i > 0 ? { paddingLeft: '32px', borderLeft: '1px solid rgba(196, 181, 253, 0.08)' } : {}}>
                                        <div className="text-xl font-orbitron font-bold stat-number" style={{ color: '#D8B4F8' }}>
                                            <AnimatedCounter value={val} suffix={suffix} prefix={prefix} decimals={decimals} />
                                        </div>
                                        <div className="text-[9px] uppercase tracking-widest mt-1" style={{ color: 'rgba(148, 163, 184, 0.4)' }}>{label}</div>
                                    </div>
                                ))}
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Right Column: Interactive Visual Proxy */}
                    <motion.div
                        className="flex-1 w-full max-w-xl"
                        initial={{ opacity: 0, scale: 0.85, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                    >
                        <div className="glass-card-premium p-8 relative overflow-hidden hover-lift">
                            {/* Rotating gradient border effect */}
                            <div className="absolute inset-0 rounded-xl opacity-20 pointer-events-none"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.3), transparent 50%, rgba(236, 72, 153, 0.2))',
                                }} />

                            <div className="flex justify-between items-center mb-10 pb-4" style={{ borderBottom: '1px solid rgba(196, 181, 253, 0.08)' }}>
                                <h3 className="font-orbitron text-xs tracking-widest" style={{ color: 'rgba(196, 181, 253, 0.5)' }}>DATA NODE STATUS</h3>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" style={{ boxShadow: '0 0 10px rgba(52,211,153,0.5)' }} />
                                    <span className="text-[8px] font-orbitron text-emerald-400 uppercase tracking-widest">LIVE</span>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[9px] uppercase tracking-widest ml-1 font-orbitron" style={{ color: 'rgba(148, 163, 184, 0.4)' }}>Identity Decryption Hash</label>
                                    <div className="w-full p-3 rounded-lg font-mono text-[10px] truncate"
                                        style={{
                                            background: 'rgba(0,0,0,0.4)',
                                            border: '1px solid rgba(196, 181, 253, 0.08)',
                                            color: 'rgba(196, 181, 253, 0.5)',
                                        }}>
                                        0xA7B8C2D9E1F5043B92E1C0...
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        { icon: <Fingerprint size={22} />, label: 'Biometric Mask', value: 'READY', color: '#D8B4F8' },
                                        { icon: <Globe size={22} />, label: 'Grid Signal', value: '99.9%', color: '#f9a8d4' },
                                    ].map((item, i) => (
                                        <motion.div key={i}
                                            whileHover={{ scale: 1.03, y: -2 }}
                                            className="p-4 rounded-xl flex flex-col gap-3 transition-all cursor-default"
                                            style={{
                                                background: 'rgba(124, 58, 237, 0.06)',
                                                border: '1px solid rgba(196, 181, 253, 0.1)',
                                            }}>
                                            <div style={{ color: item.color }}>{item.icon}</div>
                                            <div className="text-[9px] font-orbitron uppercase tracking-widest" style={{ color: 'rgba(148, 163, 184, 0.4)' }}>{item.label}</div>
                                            <div className="text-[11px] font-orbitron text-white">{item.value}</div>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="pt-4">
                                    <div className="flex justify-between items-center mb-3 font-orbitron text-[9px] uppercase tracking-widest"
                                        style={{ color: 'rgba(148, 163, 184, 0.4)' }}>
                                        <span>System Integrity</span>
                                        <span style={{ color: '#D8B4F8' }}>SECURE</span>
                                    </div>
                                    <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                        <motion.div
                                            className="h-full rounded-full progress-pink"
                                            initial={{ width: 0 }}
                                            animate={{ width: '94%' }}
                                            transition={{ duration: 1.5, delay: 1 }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Feature Cards Row */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.6 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-20"
                >
                    {featureCards.map((card, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -4, scale: 1.02 }}
                            className="glass-card p-6 flex flex-col gap-4 cursor-default hover-lift"
                            style={{ animationDelay: `${i * 0.2}s` }}
                            transition={{ duration: 0.2 }}
                        >
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(236, 72, 153, 0.1))',
                                    border: '1px solid rgba(196, 181, 253, 0.15)',
                                    color: '#D8B4F8',
                                }}>
                                {card.icon}
                            </div>
                            <div>
                                <h4 className="font-orbitron text-[10px] uppercase tracking-widest mb-2 text-white">{card.title}</h4>
                                <p className="text-[11px] leading-relaxed" style={{ color: 'rgba(148, 163, 184, 0.5)', fontFamily: 'var(--font-exo2)' }}>{card.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    )
}

export default Landing
