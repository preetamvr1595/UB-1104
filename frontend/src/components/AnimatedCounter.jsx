/**
 * AnimatedCounter — Smoothly counts up a number value when it enters view.
 * Usage: <AnimatedCounter value={84} suffix="%" duration={1500} />
 */
import React, { useEffect, useRef, useState } from 'react';

const AnimatedCounter = ({ value = 0, suffix = '', prefix = '', duration = 1400, decimals = 0, className = '' }) => {
    const [display, setDisplay] = useState(0);
    const ref = useRef(null);
    const startedRef = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !startedRef.current) {
                    startedRef.current = true;
                    const start = performance.now();
                    const tick = (now) => {
                        const progress = Math.min((now - start) / duration, 1);
                        // Ease-out cubic
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setDisplay(+(eased * value).toFixed(decimals));
                        if (progress < 1) requestAnimationFrame(tick);
                        else setDisplay(value);
                    };
                    requestAnimationFrame(tick);
                }
            },
            { threshold: 0.5 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [value, duration, decimals]);

    return (
        <span ref={ref} className={`stat-number tabular-nums ${className}`}>
            {prefix}{typeof display === 'number' ? (decimals > 0 ? display.toFixed(decimals) : Math.round(display)) : display}{suffix}
        </span>
    );
};

export default AnimatedCounter;
