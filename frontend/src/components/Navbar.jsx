import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart, Zap, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
    { path: '/', label: 'Mission Control' },
    { path: '/dashboard/patient', label: 'Patient Grid' },
    { path: '/dashboard/doctor', label: 'Doctor Terminal' },
];

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [logoHovered, setLogoHovered] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => { setMobileOpen(false); }, [location.pathname]);

    const handleLogout = () => { logout(); navigate('/'); };

    return (
        <header
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
            style={{
                background: scrolled
                    ? 'rgba(13, 8, 21, 0.9)'
                    : 'rgba(13, 8, 21, 0.6)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                borderBottom: scrolled
                    ? '1px solid rgba(216, 180, 248, 0.14)'
                    : '1px solid rgba(216, 180, 248, 0.07)',
                boxShadow: scrolled
                    ? '0 4px 30px rgba(0,0,0,0.4), 0 0 60px rgba(124, 58, 237, 0.04)'
                    : 'none',
            }}
        >
            {/* Shimmer top line */}
            <div className="shimmer-line" />

            <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group"
                    onMouseEnter={() => setLogoHovered(true)}
                    onMouseLeave={() => setLogoHovered(false)}
                >
                    <div className="relative w-9 h-9">
                        <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-400"
                            style={{
                                background: 'linear-gradient(135deg, #f9c2cc, #E9D5FF, #DDD6FE)',
                                backgroundSize: '300% auto',
                                animation: 'borderRotate 4s ease infinite',
                                boxShadow: logoHovered
                                    ? '0 0 30px rgba(250, 218, 221, 0.7), 0 0 60px rgba(233, 213, 255, 0.3)'
                                    : '0 0 15px rgba(250, 218, 221, 0.2)',
                                transform: logoHovered ? 'scale(1.08) rotate(-4deg)' : 'scale(1)',
                                transition: 'box-shadow 0.3s ease, transform 0.3s ease',
                            }}
                        >
                            <Heart size={18} className="text-white" style={{ animation: 'heartbeat 1.6s ease-in-out infinite' }} />
                        </div>
                        {logoHovered && (
                            <motion.div
                                className="absolute inset-0 rounded-xl"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: [0, 0.5, 0], scale: [0.8, 1.5, 1.5] }}
                                transition={{ duration: 0.6 }}
                                style={{ background: 'rgba(250, 218, 221, 0.2)' }}
                            />
                        )}
                    </div>
                    <div>
                        <span
                            className="font-orbitron text-sm font-bold tracking-[0.2em] block leading-none"
                            style={{
                                background: 'linear-gradient(135deg, #FADADD, #E9D5FF, #f9c2cc)',
                                backgroundSize: '300% auto',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                animation: 'shimmerPP 4s linear infinite',
                            }}
                        >
                            SANJEEVANI
                        </span>
                        <span className="font-orbitron text-[7px] tracking-[0.4em] leading-none"
                            style={{ color: 'rgba(196, 181, 253, 0.35)' }}>
                            X GRID
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-1">
                    {NAV_LINKS.map(({ path, label }) => {
                        const isActive = location.pathname === path;
                        return (
                            <Link key={path} to={path}
                                className="relative px-4 py-2 font-orbitron text-[9px] uppercase tracking-widest transition-all rounded-xl"
                                style={{ color: isActive ? '#f9c2cc' : 'rgba(148, 163, 184, 0.4)' }}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="navActive"
                                        className="absolute inset-0 rounded-xl"
                                        style={isActive ? {
                                            background: 'linear-gradient(135deg, rgba(250, 218, 221, 0.1), rgba(233, 213, 255, 0.07))',
                                            border: '1px solid rgba(250, 218, 221, 0.2)',
                                        } : {}}
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">{label}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Right side */}
                <div className="hidden md:flex items-center gap-3">
                    {user ? (
                        <>
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
                                style={{
                                    background: 'rgba(124, 58, 237, 0.08)',
                                    border: '1px solid rgba(196, 181, 253, 0.1)',
                                }}>
                                <div className="live-dot" />
                                <span className="text-[8px] font-orbitron uppercase tracking-widest" style={{ color: '#D8B4F8' }}>
                                    {user.role === 'doctor' ? 'DR. ' : ''}{user.name?.toUpperCase() || 'AGENT'}
                                </span>
                            </div>
                            <button onClick={handleLogout}
                                className="cyber-button ripple-btn">
                                <Zap size={10} />
                                DISCONNECT
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="cyber-button ripple-btn">
                                <Shield size={10} />
                                ACCESS HUB
                            </Link>
                            <Link to="/signup"
                                className="glow-btn-pink ripple-btn"
                                style={{ padding: '8px 20px', borderRadius: '10px', fontSize: '10px' }}>
                                INITIALIZE NODE
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile toggle */}
                <button onClick={() => setMobileOpen(v => !v)}
                    className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                    style={{
                        background: 'rgba(124, 58, 237, 0.08)',
                        border: '1px solid rgba(196, 181, 253, 0.1)',
                        color: '#D8B4F8',
                    }}>
                    {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        key="mobile-menu"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                        style={{
                            overflow: 'hidden',
                            background: 'rgba(13, 8, 21, 0.96)',
                            borderBottom: '1px solid rgba(196, 181, 253, 0.1)',
                        }}
                    >
                        <div className="px-4 py-4 flex flex-col gap-2">
                            {NAV_LINKS.map(({ path, label }, i) => (
                                <motion.div
                                    key={path}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.06 }}
                                >
                                    <Link to={path}
                                        className="flex items-center gap-3 px-4 py-3 rounded-xl font-orbitron text-[10px] uppercase tracking-widest transition-all"
                                        style={location.pathname === path ? {
                                            background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(236, 72, 153, 0.08))',
                                            border: '1px solid rgba(196, 181, 253, 0.2)',
                                            color: '#D8B4F8',
                                        } : {
                                            color: 'rgba(148, 163, 184, 0.5)',
                                        }}>
                                        {label}
                                    </Link>
                                </motion.div>
                            ))}
                            {user && (
                                <button onClick={handleLogout}
                                    className="mt-2 cyber-button w-full justify-center">
                                    <Zap size={10} /> DISCONNECT UPLINK
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
