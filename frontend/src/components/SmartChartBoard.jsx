/**
 * SmartChartBoard — Premium interactive chart component.
 * Enhanced colors, tooltips, time-range selector, zoom, Ask AI integration.
 * ZERO changes to data logic or chart data sources.
 */
import React, { useState, useRef, useCallback } from 'react';
import {
    LineChart, Line, AreaChart, Area, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, ZoomOut, Maximize2, Minimize2, MessageSquarePlus, Clock } from 'lucide-react';

const RANGES = ['5 MIN', '15 MIN', '30 MIN'];

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || !payload.length) return null;
    return (
        <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.15 }}
            style={{
                background: 'rgba(13, 8, 21, 0.96)',
                border: '1px solid rgba(196, 181, 253, 0.2)',
                borderRadius: '12px',
                padding: '10px 14px',
                boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
            }}
        >
            <p style={{ color: 'rgba(196, 181, 253, 0.5)', fontSize: '9px', fontFamily: 'var(--font-orbitron)', letterSpacing: '0.12em', marginBottom: '6px' }}>
                {label}
            </p>
            {payload.map((p, i) => (
                <p key={i} style={{ fontSize: '12px', fontFamily: 'var(--font-orbitron)', fontWeight: 700, color: p.color }}>
                    {p.name}: <span style={{ color: '#fff' }}>{p.value}</span>
                </p>
            ))}
        </motion.div>
    );
};

const ChartCard = ({ title, subtitle, data, dataKey, color, unit, onAskAI, refVal }) => {
    const [range, setRange] = useState(1);
    const [zoom, setZoom] = useState(1);
    const [fullscreen, setFullscreen] = useState(false);

    const displayData = data
        ? data.slice(-Math.floor(data.length * ([0.3, 0.6, 1][range])))
        : [];

    const gradientId = `grad_${dataKey}`;

    return (
        <motion.div
            layout
            className={`glass-card hover-lift card-3d transition-all ${fullscreen ? 'fixed inset-6 z-[90]' : 'relative'}`}
            style={{
                padding: fullscreen ? '24px' : '20px',
                border: `1px solid rgba(${color === '#ec4899' ? '236,72,153' : '196,181,253'}, 0.12)`,
            }}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-4 gap-2 flex-wrap">
                <div>
                    <h3 className="font-orbitron text-[10px] font-bold uppercase tracking-widest" style={{ color: '#D8B4F8' }}>{title}</h3>
                    {subtitle && <p className="text-[8px] mt-1 font-orbitron uppercase tracking-widest" style={{ color: 'rgba(196,181,253,0.3)' }}>{subtitle}</p>}
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                    {/* Time range */}
                    <div className="flex items-center gap-1 rounded-xl p-0.5" style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(196,181,253,0.08)' }}>
                        <Clock size={9} style={{ color: 'rgba(196,181,253,0.3)', marginLeft: '4px' }} />
                        {RANGES.map((r, i) => (
                            <button key={i} onClick={() => setRange(i)}
                                className="px-2 py-1 rounded-lg text-[8px] font-orbitron uppercase tracking-widest transition-all"
                                style={range === i ? {
                                    background: 'linear-gradient(135deg, rgba(250, 218, 221, 0.2), rgba(233, 213, 255, 0.15))',
                                    color: '#FADADD',
                                } : { color: 'rgba(250, 218, 221, 0.2)' }}>
                                {r}
                            </button>
                        ))}
                    </div>
                    {/* Zoom */}
                    <button onClick={() => setZoom(z => Math.min(z + 0.15, 2))}
                        className="w-6 h-6 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(196,181,253,0.08)', color: 'rgba(196,181,253,0.4)' }}>
                        <ZoomIn size={10} />
                    </button>
                    <button onClick={() => setZoom(z => Math.max(z - 0.15, 0.5))}
                        className="w-6 h-6 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(196,181,253,0.08)', color: 'rgba(196,181,253,0.4)' }}>
                        <ZoomOut size={10} />
                    </button>
                    {/* Fullscreen */}
                    <button onClick={() => setFullscreen(f => !f)}
                        className="w-6 h-6 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(196,181,253,0.08)', color: 'rgba(196,181,253,0.4)' }}>
                        {fullscreen ? <Minimize2 size={10} /> : <Maximize2 size={10} />}
                    </button>
                    {/* Ask AI */}
                    <button onClick={() => onAskAI?.(title)}
                        className="px-2 py-1 rounded-lg flex items-center gap-1 text-[8px] font-orbitron uppercase tracking-widest transition-all hover:scale-105"
                        style={{
                            background: 'linear-gradient(135deg, rgba(250, 218, 221, 0.1), rgba(233, 213, 255, 0.07))',
                            border: '1px solid rgba(250, 218, 221, 0.2)',
                            color: '#FADADD',
                        }}>
                        <MessageSquarePlus size={9} /> AI
                    </button>
                </div>
            </div>

            {/* Chart */}
            <div style={{ height: fullscreen ? 'calc(100vh - 200px)' : 180, transform: `scaleY(${zoom})`, transformOrigin: 'bottom', transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)' }}>
                {displayData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={displayData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                            <defs>
                                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor={color} stopOpacity={0.25} />
                                    <stop offset="100%" stopColor={color} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(196,181,253,0.04)" vertical={false} />
                            {refVal && <ReferenceLine y={refVal} stroke="rgba(196,181,253,0.2)" strokeDasharray="5 5" />}
                            <XAxis dataKey="time" tick={{ fill: 'rgba(196,181,253,0.3)', fontSize: 7, fontFamily: 'var(--font-orbitron)' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'rgba(196,181,253,0.3)', fontSize: 7, fontFamily: 'var(--font-orbitron)' }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                type="monotoneX"
                                dataKey={dataKey}
                                name={title}
                                stroke={color}
                                strokeWidth={2}
                                fill={`url(#${gradientId})`}
                                dot={false}
                                activeDot={{
                                    r: 5,
                                    fill: color,
                                    stroke: 'rgba(13,8,21,0.9)',
                                    strokeWidth: 2,
                                    style: { filter: `drop-shadow(0 0 8px ${color})` }
                                }}
                                animationDuration={800}
                                animationEasing="ease-out"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-full flex items-center justify-center">
                        <div className="skeleton-shimmer w-full h-full rounded-xl" />
                    </div>
                )}
            </div>

            {/* Live badge */}
            <div className="flex items-center gap-1.5 mt-3">
                <div className="live-dot" />
                <span className="text-[8px] font-orbitron uppercase tracking-widest" style={{ color: 'rgba(196,181,253,0.3)' }}>Live Telemetry</span>
            </div>
        </motion.div>
    );
};

const SmartChartBoard = ({ data, onAskAI }) => {
    const hasData = data && data.length > 0;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ChartCard
                title="Heart Rate"
                subtitle="BPM — Cardiac Telemetry"
                data={hasData ? data : []}
                dataKey="heartRate"
                color="#FADADD"
                unit="BPM"
                onAskAI={onAskAI}
                refVal={80}
            />
            <ChartCard
                title="SpO₂ Saturation"
                subtitle="% — Oxygen Node Stream"
                data={hasData ? data : []}
                dataKey="spo2"
                color="#DDD6FE"
                unit="%"
                onAskAI={onAskAI}
                refVal={95}
            />
        </div>
    );
};

export default SmartChartBoard;
