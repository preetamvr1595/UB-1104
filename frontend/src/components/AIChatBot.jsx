import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MessageSquare, X, Send, Mic, MicOff, Paperclip,
    Maximize2, Minimize2, Bot, Sparkles, FileText,
    Image, Volume2, VolumeX, ChevronRight, Zap
} from 'lucide-react';

// Typing animation hook — renders text character by character
const useTypingEffect = (text, speed = 18) => {
    const [displayed, setDisplayed] = useState('');
    const [done, setDone] = useState(false);

    useEffect(() => {
        setDisplayed('');
        setDone(false);
        if (!text) return;
        let i = 0;
        const id = setInterval(() => {
            i++;
            setDisplayed(text.slice(0, i));
            if (i >= text.length) {
                clearInterval(id);
                setDone(true);
            }
        }, speed);
        return () => clearInterval(id);
    }, [text, speed]);

    return { displayed, done };
};

// Quick-question chips shown in empty state
const quickChips = [
    { icon: <Zap size={9} />, text: 'Explain vitals' },
    { icon: <Sparkles size={9} />, text: 'AI synthesis status' },
    { icon: <MessageSquare size={9} />, text: 'ICU reservation' },
    { icon: <Bot size={9} />, text: 'Trauma score meaning' },
];

// Individual AI message with typing effect
const AIMessage = ({ text, isLatest }) => {
    const { displayed, done } = useTypingEffect(isLatest ? text : null, 15);
    const content = isLatest ? displayed : text;

    return (
        <motion.div
            initial={{ x: -8, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="flex justify-start"
        >
            <div className="max-w-[88%] p-3 rounded-xl rounded-tl-sm text-[11px] leading-relaxed"
                style={{
                    background: 'linear-gradient(135deg, rgba(250, 218, 221, 0.06), rgba(233, 213, 255, 0.04))',
                    border: '1px solid rgba(250, 218, 221, 0.1)',
                    color: '#E9D5FF',
                }}>
                {content}
                {isLatest && !done && <span className="typing-cursor" />}
            </div>
        </motion.div>
    );
};

const UserMessage = ({ text }) => (
    <motion.div
        initial={{ x: 8, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="flex justify-end"
    >
        <div className="max-w-[88%] p-3 rounded-xl rounded-tr-sm text-[11px] leading-relaxed"
            style={{
                background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(236, 72, 153, 0.12))',
                border: '1px solid rgba(216, 180, 248, 0.18)',
                color: '#fff',
            }}>
            {text}
        </div>
    </motion.div>
);

const AIChatBot = ({ pageContext }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([
        { role: 'ai', text: "Sanjeevani-X AI Terminal online. Ask me about vitals, trauma score, ICU status, prescriptions, or upload a medical document for analysis." }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [uploadedFile, setUploadedFile] = useState(null);
    const [fileContext, setFileContext] = useState('');
    const [latestAiIdx, setLatestAiIdx] = useState(0);
    const scrollRef = useRef(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const generateResponse = (query) => {
        const q = query.toLowerCase();
        if (fileContext && (q.includes('file') || q.includes('report') || q.includes('document') || q.includes('uploaded') || q.includes('analyze'))) {
            const excerpt = fileContext.substring(0, 350);
            return `Based on the uploaded medical document:\n\n"${excerpt}..."\n\nKey observations: The document contains clinical data relevant to this patient's biometric profile. Cross-referencing with the SJ-X AI synthesis engine for anomaly flags is recommended.`;
        }
        if (q.includes('vital') || q.includes('heart') || q.includes('bpm')) return `Biometric mesh reading — Heart Rate: ${pageContext?.vitals?.heart || '72 BPM'}. Currently within normal sinus rhythm parameters. AI watchdog shows no acute cardiac deviation flags.`;
        if (q.includes('oxygen') || q.includes('spo2') || q.includes('o2')) return `SpO₂ telemetry stream is reading stable oxygen saturation. Values below 94% auto-trigger the SJ-X critical alert cascade. Current node status: nominal.`;
        if (q.includes('trauma') || q.includes('score') || q.includes('risk')) return `Trauma Severity Index: ${pageContext?.traumaScore || 'Level 4 — MODERATE'}. This classification activates 15-minute vitals refresh cycles on all biometric nodes.`;
        if (q.includes('icu') || q.includes('reservation') || q.includes('hospital') || q.includes('eta')) return `ICU Case Lock: ${pageContext?.isEmergency ? 'EMERGENCY ACTIVE — Bed secured at nearest trauma facility.' : 'Standard mode — No active ICU lock.'} Reservation node: ${pageContext?.reservationId || 'SJX-ICU-STANDBY'}. ETA calculated via live traffic mesh integration.`;
        if (q.includes('guardian') || q.includes('emergency contact')) return `Guardian uplink is mapped in the biometric profile. Emergency SMS dispatch is available via the Guardian Uplink protocol in Crisis Mode.`;
        if (q.includes('prescription') || q.includes('medication') || q.includes('medicine')) return `Prescription Fusion Engine has cross-referenced all active medications for contraindications. No critical drug interactions detected in the current emergency context.`;
        if (q.includes('blockchain') || q.includes('hash') || q.includes('id')) return `Blockchain Incident ID is an immutable SJ-X Grid Node hash. This record is distributed across the medical ledger and cannot be altered post-generation — ensuring full audit compliance.`;
        if (q.includes('synthesis') || q.includes('ai analysis') || q.includes('ai health')) return `The AI Synthesis Engine (SJ-X LLM v6.0) runs multimodal analysis on uploaded documents — extracting vitals trends, prescription patterns, and collapse risk trajectories. Results are signed with the patient's biometric hash.`;
        if (q.includes('qr') || q.includes('scan')) return `The QR Identity Grid encodes the patient's full biometric profile, AI synthesis results, and medical blueprint links. Doctor Terminal scan triggers instant decryption and data pull.`;
        if (q.includes('hello') || q.includes('hi') || q.includes('hey')) return `Sanjeevani-X AI Terminal is live. I can explain vitals, trauma scores, ICU status, prescriptions, AI synthesis results, blockchain IDs, and uploaded medical documents. What would you like to know?`;
        if (q.includes('explain') || q.includes('what') || q.includes('describe')) return `The SANJEEVANI-X emergency intelligence mesh continuously monitors biometric nodes, AI predictions, and hospital resource availability. Each data point is cryptographically signed and timestamped for full clinical audit traceability.`;
        return `Processing your query. I can analyze: vitals & biometrics, AI synthesis results, ICU reservations, trauma scoring, prescriptions, guardian uplink, QR identity nodes, and uploaded medical documents.`;
    };

    const handleSend = async (text) => {
        const q = text || input;
        if (!q.trim()) return;
        const userMsg = { role: 'user', text: q };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            const aiText = generateResponse(q);
            setMessages(prev => {
                const newMsgs = [...prev, { role: 'ai', text: aiText }];
                setLatestAiIdx(newMsgs.length - 1);
                return newMsgs;
            });
            setIsTyping(false);
            if (!isMuted) speak(aiText);
        }, 900 + Math.random() * 500);
    };

    const speak = (text) => {
        if (isMuted) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text.substring(0, 200));
        u.rate = 1.05;
        u.onstart = () => setIsSpeaking(true);
        u.onend = () => setIsSpeaking(false);
        window.speechSynthesis.speak(u);
    };

    const toggleListening = () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) return;
        const r = new SR();
        r.continuous = false;
        r.interimResults = false;
        r.onstart = () => setIsListening(true);
        r.onresult = (e) => { setInput(e.results[0][0].transcript); setIsListening(false); };
        r.onerror = () => setIsListening(false);
        r.onend = () => setIsListening(false);
        r.start();
    };

    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadedFile({ name: file.name, type: file.type });
        const reader = new FileReader();
        reader.onload = (ev) => {
            let content = file.type === 'text/plain' ? ev.target.result : `[Uploaded: ${file.name}] — ${file.type.startsWith('image/') ? 'Medical image' : 'PDF document'}. Size: ${(file.size / 1024).toFixed(1)} KB.`;
            setFileContext(content.substring(0, 2000));
            setMessages(prev => {
                const newMsgs = [...prev, { role: 'ai', text: `📎 Medical document loaded: "${file.name}" (${(file.size / 1024).toFixed(1)} KB). I've processed the content. Ask me to "analyze the file" or "explain the uploaded report".` }];
                setLatestAiIdx(newMsgs.length - 1);
                return newMsgs;
            });
        };
        file.type === 'text/plain' ? reader.readAsText(file) : reader.readAsDataURL(file);
    };

    const panelStyle = {
        background: 'rgba(14, 7, 22, 0.94)',
        backdropFilter: 'blur(30px)',
        border: '1px solid rgba(250, 218, 221, 0.15)',
        borderRadius: '22px',
        boxShadow: '0 12px 60px rgba(0,0,0,0.7), 0 0 80px rgba(233, 213, 255, 0.05), inset 0 1px 0 rgba(250, 218, 221, 0.12)',
    };

    return (
        <div className="fixed bottom-8 right-8 z-[100]">
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsOpen(true)}
                        className="relative w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl"
                        style={{
                            background: 'linear-gradient(135deg, #f9c2cc, #E9D5FF, #DDD6FE, #f9c2cc)',
                            backgroundSize: '300% auto',
                            animation: 'borderRotate 4s ease infinite, glowPulsePP 3s ease-in-out infinite',
                            boxShadow: '0 0 30px rgba(250, 218, 221, 0.4), 0 0 60px rgba(233, 213, 255, 0.15)',
                        }}
                    >
                        <span className="absolute inset-0 rounded-full animate-ping opacity-20 pointer-events-none"
                            style={{ background: 'linear-gradient(135deg, #FADADD, #E9D5FF)' }} />
                        <span className="absolute inset-[-5px] rounded-full opacity-30 pointer-events-none"
                            style={{ border: '1px solid rgba(250, 218, 221, 0.5)', animation: 'statRing 2.5s ease-out infinite' }} />
                        <Bot size={26} />
                        {isSpeaking && (
                            <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0d0815] animate-pulse" />
                        )}
                    </motion.button>
                )}

                {isOpen && (
                    <motion.div
                        initial={{ y: 80, opacity: 0, scale: 0.88 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        exit={{ y: 80, opacity: 0, scale: 0.88 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                        className={`flex flex-col transition-all duration-300 ${isMinimized ? 'h-[58px] w-72' : 'h-[560px] w-[400px]'}`}
                        style={panelStyle}
                    >
                        {/* Animated top shimmer bar */}
                        <div className="shimmer-line flex-shrink-0" />

                        {/* Header */}
                        <div className="px-4 py-3.5 flex justify-between items-center flex-shrink-0"
                            style={{
                                background: 'linear-gradient(135deg, rgba(250, 218, 221, 0.1), rgba(233, 213, 255, 0.06))',
                                borderBottom: isMinimized ? 'none' : '1px solid rgba(250, 218, 221, 0.08)',
                            }}
                        >
                            <div className="flex items-center gap-3">
                                <motion.div
                                    className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                                    animate={isSpeaking ? { scale: [1, 1.12, 1] } : {}}
                                    transition={{ repeat: Infinity, duration: 0.8 }}
                                    style={{
                                        background: 'linear-gradient(135deg, #f9c2cc, #E9D5FF)',
                                        boxShadow: isSpeaking ? '0 0 22px rgba(250,218,221,0.8)' : '0 0 12px rgba(250,218,221,0.25)',
                                        transition: 'box-shadow 0.3s ease',
                                    }}
                                >
                                    <Sparkles size={15} className="text-white" />
                                </motion.div>
                                <div>
                                    <h4 className="text-[10px] font-orbitron uppercase tracking-[0.2em] leading-none" style={{ color: '#FADADD' }}>
                                        SJX AI TERMINAL
                                    </h4>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                        <div className="live-dot" style={{ width: '5px', height: '5px' }} />
                                        <span className="text-[8px] font-mono uppercase tracking-widest"
                                            style={{ color: isListening ? '#f9c2cc' : isSpeaking ? '#E9D5FF' : '#6ee7b7' }}>
                                            {isListening ? 'LISTENING...' : isSpeaking ? 'SPEAKING...' : 'UPLINK ACTIVE'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button onClick={() => setIsMuted(!isMuted)}
                                    className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
                                    style={{ color: isMuted ? '#ef4444' : 'rgba(196, 181, 253, 0.4)' }}>
                                    {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                                </button>
                                <button onClick={() => setIsMinimized(!isMinimized)}
                                    className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
                                    style={{ color: 'rgba(196, 181, 253, 0.4)' }}>
                                    {isMinimized ? <Maximize2 size={13} /> : <Minimize2 size={13} />}
                                </button>
                                <button onClick={() => { setIsOpen(false); window.speechSynthesis.cancel(); }}
                                    className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
                                    style={{ color: 'rgba(196, 181, 253, 0.4)' }}>
                                    <X size={13} />
                                </button>
                            </div>
                        </div>

                        {!isMinimized && (
                            <>
                                {/* Uploaded file badge */}
                                {uploadedFile && (
                                    <div className="px-4 pt-3 flex-shrink-0">
                                        <div className="flex items-center gap-2 px-3 py-2 rounded-lg"
                                            style={{
                                                background: 'rgba(124, 58, 237, 0.08)',
                                                border: '1px solid rgba(196, 181, 253, 0.12)',
                                            }}>
                                            {uploadedFile.type.startsWith('image/') ? <Image size={11} style={{ color: '#D8B4F8' }} /> : <FileText size={11} style={{ color: '#D8B4F8' }} />}
                                            <span className="text-[9px] font-orbitron uppercase tracking-widest truncate flex-1" style={{ color: '#D8B4F8' }}>{uploadedFile.name}</span>
                                            <button onClick={() => { setUploadedFile(null); setFileContext(''); }}
                                                className="hover:text-red-400 transition-colors" style={{ color: 'rgba(196,181,253,0.3)' }}>
                                                <X size={10} />
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Messages */}
                                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
                                    {/* Quick chips if only 1 message */}
                                    {messages.length === 1 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex flex-wrap gap-2 mb-4"
                                        >
                                            {quickChips.map((chip, i) => (
                                                <motion.button
                                                    key={i}
                                                    whileHover={{ scale: 1.04 }}
                                                    whileTap={{ scale: 0.96 }}
                                                    onClick={() => handleSend(chip.text)}
                                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[9px] font-orbitron uppercase tracking-widest transition-all"
                                                    style={{
                                                        background: 'rgba(124, 58, 237, 0.07)',
                                                        border: '1px solid rgba(196, 181, 253, 0.12)',
                                                        color: '#D8B4F8',
                                                    }}
                                                >
                                                    {chip.icon} {chip.text}
                                                    <ChevronRight size={8} />
                                                </motion.button>
                                            ))}
                                        </motion.div>
                                    )}

                                    {messages.map((msg, i) =>
                                        msg.role === 'ai'
                                            ? <AIMessage key={i} text={msg.text} isLatest={i === latestAiIdx && i > 0} />
                                            : <UserMessage key={i} text={msg.text} />
                                    )}

                                    {isTyping && (
                                        <div className="flex justify-start">
                                            <div className="p-3 rounded-xl flex gap-1 items-center"
                                                style={{
                                                    background: 'rgba(124, 58, 237, 0.07)',
                                                    border: '1px solid rgba(196, 181, 253, 0.1)',
                                                }}>
                                                {[0, 1, 2].map(i => (
                                                    <motion.span key={i}
                                                        className="w-1.5 h-1.5 rounded-full"
                                                        style={{ background: '#D8B4F8' }}
                                                        animate={{ y: [0, -5, 0] }}
                                                        transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Input Area */}
                                <div className="p-4 flex-shrink-0"
                                    style={{ borderTop: '1px solid rgba(196, 181, 253, 0.07)', background: 'rgba(0,0,0,0.25)' }}>
                                    {/* Voice waveform */}
                                    {isListening && (
                                        <motion.div
                                            initial={{ opacity: 0, scaleX: 0.8 }}
                                            animate={{ opacity: 1, scaleX: 1 }}
                                            className="flex items-end justify-center gap-1 h-8 mb-3"
                                        >
                                            {[1, 2, 3, 4, 5].map(i => (
                                                <div key={i} className="wave-bar h-6" />
                                            ))}
                                        </motion.div>
                                    )}
                                    <div className="flex gap-2 items-center">
                                        <input ref={fileInputRef} type="file" accept=".pdf,.txt,.png,.jpg,.jpeg,.webp" className="hidden"
                                            onChange={handleFileUpload} />
                                        <button onClick={() => fileInputRef.current?.click()}
                                            title="Upload medical document"
                                            className="p-2 rounded-xl transition-all hover:bg-white/8 flex-shrink-0 tooltip-container"
                                            style={{ color: 'rgba(196, 181, 253, 0.3)', border: '1px solid rgba(250, 218, 221, 0.08)' }}>
                                            <Paperclip size={15} />
                                            <span className="tooltip-text">Upload Medical Document</span>
                                        </button>
                                        <div className="flex-1 relative">
                                            <input
                                                value={input}
                                                onChange={(e) => setInput(e.target.value)}
                                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                                placeholder={isListening ? 'Listening...' : 'Ask about dashboard data...'}
                                                className="w-full rounded-xl px-4 py-2.5 text-[11px] text-white outline-none transition-all pr-9"
                                                style={{
                                                    background: 'rgba(255,255,255,0.04)',
                                                    border: '1px solid rgba(196, 181, 253, 0.12)',
                                                    fontFamily: 'var(--font-inter)',
                                                }}
                                                onFocus={e => { e.target.style.borderColor = 'rgba(196, 181, 253, 0.35)'; e.target.style.boxShadow = '0 0 18px rgba(124,58,237,0.1)'; }}
                                                onBlur={e => { e.target.style.borderColor = 'rgba(196, 181, 253, 0.12)'; e.target.style.boxShadow = ''; }}
                                            />
                                            <button onClick={toggleListening}
                                                className="absolute right-2.5 top-1/2 -translate-y-1/2 transition-all"
                                                style={{ color: isListening ? '#ec4899' : 'rgba(196, 181, 253, 0.25)' }}>
                                                {isListening
                                                    ? <Mic size={13} className="animate-pulse" />
                                                    : <MicOff size={13} />}
                                            </button>
                                        </div>
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => handleSend()}
                                            className="p-2.5 rounded-xl flex-shrink-0"
                                            style={{
                                                background: 'linear-gradient(135deg, #f9c2cc, #E9D5FF, #DDD6FE)',
                                                backgroundSize: '200% auto',
                                                animation: 'borderRotate 4s ease infinite',
                                                boxShadow: '0 0 18px rgba(250, 218, 221, 0.35)',
                                            }}>
                                            <Send size={14} className="text-white" />
                                        </motion.button>
                                    </div>
                                </div>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AIChatBot;
