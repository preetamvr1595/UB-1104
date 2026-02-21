/**
 * CursorGlow — A soft mouse-reactive glow that follows the cursor.
 * Purely visual, zero performance impact (uses requestAnimationFrame + transform).
 * Usage: Place once in App.jsx above the content.
 */
import React, { useEffect, useRef } from 'react';

const CursorGlow = () => {
    const glowRef = useRef(null);
    const posRef = useRef({ x: 0, y: 0 });
    const currentRef = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const onMove = (e) => {
            posRef.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener('mousemove', onMove, { passive: true });

        let raf;
        const lerp = (a, b, t) => a + (b - a) * t;

        const animate = () => {
            currentRef.current.x = lerp(currentRef.current.x, posRef.current.x, 0.08);
            currentRef.current.y = lerp(currentRef.current.y, posRef.current.y, 0.08);
            if (glowRef.current) {
                glowRef.current.style.transform = `translate(${currentRef.current.x - 200}px, ${currentRef.current.y - 200}px)`;
            }
            raf = requestAnimationFrame(animate);
        };
        animate();

        return () => {
            window.removeEventListener('mousemove', onMove);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <div
            ref={glowRef}
            className="fixed pointer-events-none z-[1]"
            style={{
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(124, 58, 237, 0.05) 0%, transparent 70%)',
                willChange: 'transform',
            }}
        />
    );
};

export default CursorGlow;
