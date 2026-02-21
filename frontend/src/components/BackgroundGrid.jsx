/**
 * BackgroundGrid — Ultra-premium animated background layer.
 * 4 sub-layers: (1) Canvas particles + neural net, (2) Floating medical glyphs,
 * (3) Parallax orbs, (4) Scanline sweep.
 * Zero impact on app logic. Mouse-reactive.
 */
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, Plus, Star } from 'lucide-react';

const MEDICAL_GLYPHS = [
    { icon: <Heart size={16} />, x: '10%', y: '15%', delay: 0, scale: 1.1 },
    { icon: <Plus size={14} />, x: '25%', y: '70%', delay: 1.5, scale: 0.9 },
    { icon: <Star size={12} />, x: '72%', y: '18%', delay: 0.8, scale: 1.2 },
    { icon: <Plus size={11} />, x: '88%', y: '65%', delay: 2, scale: 0.8 },
    { icon: <Heart size={12} />, x: '45%', y: '85%', delay: 1.2, scale: 1.0 },
    { icon: <Star size={14} />, x: '60%', y: '40%', delay: 3, scale: 0.75 },
    { icon: <Plus size={16} />, x: '15%', y: '50%', delay: 2.5, scale: 0.85 },
    { icon: <Heart size={10} />, x: '82%', y: '30%', delay: 0.5, scale: 1.15 },
];

const GRADIENT_ORBS = [
    { color: 'rgba(233, 213, 255, 0.18)', x: '12%', y: '20%', size: 700, animDur: 28, animDelay: 0 },
    { color: 'rgba(250, 218, 221, 0.12)', x: '75%', y: '65%', size: 850, animDur: 35, animDelay: 5 },
    { color: 'rgba(221, 214, 254, 0.09)', x: '50%', y: '10%', size: 600, animDur: 22, animDelay: 10 },
    { color: 'rgba(249, 194, 204, 0.08)', x: '85%', y: '15%', size: 500, animDur: 30, animDelay: 3 },
    { color: 'rgba(233, 213, 255, 0.07)', x: '30%', y: '80%', size: 600, animDur: 25, animDelay: 7 },
];

const BackgroundGrid = () => {
    const canvasRef = useRef(null);
    const mouseRef = useRef({ x: -9999, y: -9999 });

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let raf;
        let W, H, particles, nodes;

        const resize = () => {
            W = canvas.width = window.innerWidth;
            H = canvas.height = window.innerHeight;
            init();
        };

        const onMouse = (e) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };

        const rand = (a, b) => a + Math.random() * (b - a);

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = rand(0, W);
                this.y = rand(0, H);
                this.r = rand(0.8, 2.5);
                this.alpha = rand(0.08, 0.35);
                this.vx = rand(-0.12, 0.12);
                this.vy = rand(-0.10, 0.10);
            }
            update() {
                const dx = mouseRef.current.x - this.x;
                const dy = mouseRef.current.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 160) {
                    const force = (160 - dist) / 160 * 0.025;
                    this.vx -= dx / dist * force;
                    this.vy -= dy / dist * force;
                }
                this.vx *= 0.98;
                this.vy *= 0.98;
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > W) this.vx *= -1;
                if (this.y < 0 || this.y > H) this.vy *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(250, 218, 221, ${this.alpha})`;
                ctx.fill();
            }
        }

        class NeuralNode {
            constructor() {
                this.x = rand(0, W);
                this.y = rand(0, H);
                this.vx = rand(-0.05, 0.05);
                this.vy = rand(-0.05, 0.05);
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > W) this.vx *= -1;
                if (this.y < 0 || this.y > H) this.vy *= -1;
            }
        }

        const init = () => {
            const pCount = Math.min(90, Math.floor(W * H / 14000));
            const nCount = Math.min(22, Math.floor(W * H / 55000));
            particles = Array.from({ length: pCount }, () => new Particle());
            nodes = Array.from({ length: nCount }, () => new NeuralNode());
        };

        const drawNeuralNet = () => {
            nodes.forEach((n, i) => {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[j].x - n.x;
                    const dy = nodes[j].y - n.y;
                    const d = Math.sqrt(dx * dx + dy * dy);
                    if (d < 260) {
                        const alpha = (1 - d / 260) * 0.1;
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.strokeStyle = `rgba(233, 213, 255, ${alpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
                // Node dot
                ctx.beginPath();
                ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(250, 218, 221, 0.22)';
                ctx.fill();
            });
        };

        const drawScanline = (t) => {
            const y = ((t * 0.3) % (H + 300)) - 150;
            const grad = ctx.createLinearGradient(0, y - 80, 0, y + 80);
            grad.addColorStop(0, 'transparent');
            grad.addColorStop(0.5, 'rgba(250, 218, 221, 0.04)');
            grad.addColorStop(1, 'transparent');
            ctx.fillStyle = grad;
            ctx.fillRect(0, y - 80, W, 160);
        };

        const animate = (t = 0) => {
            ctx.clearRect(0, 0, W, H);

            drawNeuralNet();

            particles.forEach(p => { p.update(); p.draw(); });
            nodes.forEach(n => n.update());

            drawScanline(t);

            raf = requestAnimationFrame(animate);
        };

        resize();
        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', onMouse, { passive: true });
        animate();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMouse);
        };
    }, []);

    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden" style={{ background: '#0d0815' }}>
            {/* Canvas: particles + neural net + scanline */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 pointer-events-none"
                style={{ opacity: 1 }}
            />

            {/* Gradient orbs */}
            {GRADIENT_ORBS.map((orb, i) => (
                <motion.div
                    key={i}
                    className="absolute pointer-events-none"
                    style={{
                        left: orb.x, top: orb.y,
                        width: orb.size, height: orb.size,
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
                        filter: 'blur(70px)',
                        transform: 'translate(-50%, -50%)',
                    }}
                    animate={{
                        x: [0, 45, -25, 0],
                        y: [0, -30, 20, 0],
                        scale: [1, 1.08, 0.96, 1],
                    }}
                    transition={{
                        duration: orb.animDur,
                        delay: orb.animDelay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            ))}

            {/* Medical glyphs */}
            {MEDICAL_GLYPHS.map((g, i) => (
                <motion.div
                    key={i}
                    className="absolute pointer-events-none"
                    style={{
                        left: g.x, top: g.y, color: 'rgba(250, 218, 221, 0.13)', transform: `scale(${g.scale})`
                    }}
                    animate={{
                        y: [0, -15, 5, 0],
                        x: [0, 8, -5, 0],
                        opacity: [0.06, 0.14, 0.06],
                    }}
                    transition={{
                        duration: 10 + g.delay,
                        delay: g.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                >
                    {g.icon}
                </motion.div>
            ))}

            {/* Vignette overlay */}
            <div className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)',
                }} />
        </div>
    );
};

export default BackgroundGrid;
