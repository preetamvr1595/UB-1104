/**
 * NotificationToast — Ultra-premium animated toast notifications.
 * Usage: <NotificationToast message="System activated" type="success|warning|error|info" />
 * Auto-dismisses after 4s.
 */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X, Zap } from 'lucide-react';

const icons = {
    success: <CheckCircle size={16} className="text-emerald-400" />,
    error: <AlertCircle size={16} className="text-red-400" />,
    warning: <Zap size={16} style={{ color: '#f59e0b' }} />,
    info: <Info size={16} style={{ color: '#c4b5fd' }} />,
};

const colors = {
    success: { border: 'rgba(52, 211, 153, 0.25)', glow: 'rgba(52, 211, 153, 0.1)' },
    error: { border: 'rgba(239, 68, 68, 0.3)', glow: 'rgba(239, 68, 68, 0.1)' },
    warning: { border: 'rgba(245, 158, 11, 0.3)', glow: 'rgba(245, 158, 11, 0.1)' },
    info: { border: 'rgba(196, 181, 253, 0.25)', glow: 'rgba(124, 58, 237, 0.08)' },
};

const NotificationToast = ({ message, type = 'info', duration = 4000, onClose }) => {
    const [visible, setVisible] = useState(true);
    const c = colors[type] || colors.info;

    useEffect(() => {
        const t = setTimeout(() => {
            setVisible(false);
            setTimeout(() => onClose?.(), 400);
        }, duration);
        return () => clearTimeout(t);
    }, [duration, onClose]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 100, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                    className="flex items-center gap-3 px-5 py-3.5 pointer-events-auto"
                    style={{
                        background: 'rgba(13, 8, 21, 0.92)',
                        backdropFilter: 'blur(20px)',
                        border: `1px solid ${c.border}`,
                        borderRadius: '14px',
                        boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 30px ${c.glow}`,
                        minWidth: '240px',
                        maxWidth: '340px',
                    }}
                >
                    {icons[type]}
                    <span className="flex-1 text-[11px] font-orbitron uppercase tracking-widest text-white">{message}</span>
                    <button onClick={() => setVisible(false)} className="ml-2 transition-opacity hover:opacity-60" style={{ color: 'rgba(196,181,253,0.4)' }}>
                        <X size={12} />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

/**
 * ToastContainer — Fixed position container for all toasts.
 * Usage: place in App.jsx, then use useToast hook.
 */
export const ToastContainer = ({ toasts, removeToast }) => (
    <div className="fixed bottom-8 left-8 z-[200] flex flex-col gap-3 pointer-events-none">
        {toasts.map((t) => (
            <NotificationToast key={t.id} {...t} onClose={() => removeToast(t.id)} />
        ))}
    </div>
);

export default NotificationToast;
