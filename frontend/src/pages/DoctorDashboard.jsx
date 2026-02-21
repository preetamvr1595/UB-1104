import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    ShieldCheck, QrCode, User, FileText,
    AlertCircle, Camera, CheckCircle,
    Loader2, Search, X, Zap, ExternalLink, Download,
    Clock, Volume2, VolumeX, Phone, MessageSquare,
    Activity, MapPin, Stethoscope, Navigation, Eye,
    BrainCircuit, Droplets, Hospital, UserPlus
} from 'lucide-react'
import { Html5QrcodeScanner } from 'html5-qrcode'
import AIChatBot from '../components/AIChatBot'
import SmartChartBoard from '../components/SmartChartBoard'
import { CheckCircle2, Siren, Share2, MessageCircle } from 'lucide-react'

const API_BASE_URL = "http://localhost:5001"

const DoctorDashboard = () => {
    const [activeTab, setActiveTab] = useState('verification')
    const [isVerified, setIsVerified] = useState(false)
    const [isEmergency, setIsEmergency] = useState(false)
    const [scannedData, setScannedData] = useState(null)
    const [isScanning, setIsScanning] = useState(false)
    const [viewingFile, setViewingFile] = useState(null)
    const [fileContent, setFileContent] = useState(null)
    const [isMuted, setIsMuted] = useState(false)
    const [emergencyInput, setEmergencyInput] = useState({ injury: '', symptoms: '' })
    const [aiEmergencyAnalysis, setAiEmergencyAnalysis] = useState(null)
    const [smsStatus, setSmsStatus] = useState("IDLE")

    const tabs = [
        { id: 'verification', label: 'Dr. Identity', icon: <ShieldCheck size={18} /> },
        { id: 'access', label: 'Patient Access', icon: <QrCode size={18} /> },
    ]

    useEffect(() => {
        let scanner = null;
        if (isScanning && activeTab === 'access') {
            scanner = new Html5QrcodeScanner("qr-reader", {
                fps: 20,
                qrbox: { width: 300, height: 300 },
                aspectRatio: 1.0
            });
            scanner.render(async (result) => {
                try {
                    const data = JSON.parse(result);

                    // Fetch externalized AI analysis if grid ID is present
                    if (data.id) {
                        try {
                            const res = await fetch(`${API_BASE_URL}/api/patient/analysis/${data.id}`);
                            if (res.ok) {
                                const analysis = await res.json();
                                data.aiAnalysis = analysis;
                            }
                        } catch (err) {
                            console.error("AI Analysis Fetch Failed:", err);
                        }
                    }

                    setScannedData(data);
                    setIsScanning(false);
                    scanner.clear();
                    // Do NOT auto-navigate — doctor must manually press Emergency Protocol
                } catch (e) {
                    setScannedData({ raw: result });
                }
            }, (error) => { });
        }
        return () => {
            if (scanner) scanner.clear();
        }
    }, [isScanning, activeTab]);

    const handleOpenFile = (file) => {
        setViewingFile(file);
        if (file.url) {
            setFileContent(file.url);
            return;
        }
        const storedContent = localStorage.getItem(`blueprint_${file.id}`);
        setFileContent(storedContent);
    };

    const speak = (text) => {
        if (isMuted) return;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.1;
        utterance.pitch = 0.9;
        window.speechSynthesis.speak(utterance);
    };

    useEffect(() => {
        if (isEmergency && scannedData && !isMuted) {
            const blood = scannedData.bloodVariant || scannedData.bloodGroup || 'O+';
            const allergies = scannedData.biologicalAllergies || scannedData.allergies || 'None';
            const meds = scannedData.criticalMeds || 'None';
            speak(`Emergency Protocol Activated. Patient Blood Group is ${blood}. Warning: Patient is allergic to ${allergies}. Critical Medications: ${meds}. Initializing SJ-X Command Grid.`);
        }
    }, [isEmergency, scannedData]);

    return (
        <div className={`flex flex-col gap-8 pb-20 transition-all duration-500 ${isEmergency ? 'emergency-glow' : ''}`}
            style={isEmergency ? { borderRadius: 0 } : {}}>
            {/* Top Info Bar */}
            <div className="flex items-center justify-between glass-card px-8 py-4 mt-4 hover-lift"
                style={{ border: isEmergency ? '1px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(196, 181, 253, 0.12)', transition: 'border-color 0.5s ease' }}>
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden p-0.5"
                        style={{ background: 'linear-gradient(135deg, #7c3aed, #ec4899)', boxShadow: '0 0 15px rgba(124, 58, 237, 0.3)' }}>
                        <div className="w-full h-full rounded-full flex items-center justify-center"
                            style={{ background: 'rgba(13, 8, 21, 0.9)' }}>
                            <User size={22} style={{ color: '#D8B4F8' }} />
                        </div>
                    </div>
                    <div>
                        <h2 className="font-orbitron text-sm font-bold gradient-text-pink">DR. ARYAN SHARMA</h2>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] uppercase font-orbitron" style={{ color: 'rgba(196, 181, 253, 0.4)' }}>Neurological Surgeon • GMC-88293</span>
                            {isVerified && <CheckCircle size={12} className="text-emerald-400" />}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex flex-col items-end">
                        <span className="text-[10px] font-orbitron uppercase" style={{ color: 'rgba(196, 181, 253, 0.3)' }}>System Protocol</span>
                        <span className={`text-[10px] font-bold font-orbitron ${isEmergency ? 'text-red-400 animate-pulse' : ''}`}
                            style={!isEmergency ? { color: '#D8B4F8' } : {}}>
                            {isEmergency ? 'EMERGENCY PROTOCOL ACTIVE' : 'STANDARD OBSERVATION'}
                        </span>
                    </div>
                    <button
                        onClick={() => setIsEmergency(!isEmergency)}
                        className={`p-3 rounded-lg border transition-all ${isEmergency ? 'border-red-500 text-red-400' : ''}`}
                        style={!isEmergency ? {
                            background: 'rgba(124, 58, 237, 0.1)',
                            border: '1px solid rgba(196, 181, 253, 0.15)',
                            color: '#D8B4F8'
                        } : {
                            background: 'rgba(239, 68, 68, 0.1)'
                        }}
                    >
                        <Zap size={20} />
                    </button>
                    {!isEmergency && (
                        <button
                            onClick={() => setIsEmergency(true)}
                            className="px-6 py-2 text-white font-orbitron text-[10px] rounded-lg border border-red-500 animate-pulse"
                            style={{
                                background: 'rgba(220, 38, 38, 0.2)',
                                boxShadow: '0 0 20px rgba(220, 38, 38, 0.4), 0 0 40px rgba(220, 38, 38, 0.1)'
                            }}
                        >
                            ACTIVATE EMERGENCY GRID
                        </button>
                    )}
                </div>
            </div>

            {!isEmergency && (
                <div className="flex gap-2 p-1 backdrop-blur-md rounded-xl self-start"
                    style={{ background: 'rgba(13, 8, 21, 0.7)', border: '1px solid rgba(196, 181, 253, 0.1)' }}>
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-2 rounded-lg font-orbitron text-[10px] uppercase tracking-widest transition-all`}
                            style={activeTab === tab.id ? {
                                background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(236, 72, 153, 0.12))',
                                border: '1px solid rgba(196, 181, 253, 0.3)',
                                color: '#D8B4F8',
                                boxShadow: '0 0 15px rgba(124, 58, 237, 0.15)'
                            } : {
                                border: '1px solid transparent',
                                color: 'rgba(148, 163, 184, 0.4)'
                            }}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>
            )}

            <AnimatePresence mode="wait">
                {isEmergency ? (
                    <EmergencyPortal
                        scannedData={scannedData}
                        isMuted={isMuted}
                        setIsMuted={setIsMuted}
                        emergencyInput={emergencyInput}
                        setEmergencyInput={setEmergencyInput}
                        aiEmergencyAnalysis={aiEmergencyAnalysis}
                        setAiEmergencyAnalysis={setAiEmergencyAnalysis}
                        smsStatus={smsStatus}
                        setSmsStatus={setSmsStatus}
                    />
                ) : (
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        transition={{ duration: 0.3 }}
                    >
                        {activeTab === 'verification' && <VerificationPage isVerified={isVerified} setIsVerified={setIsVerified} />}
                        {activeTab === 'access' && <AccessPage scannedData={scannedData} isScanning={isScanning} setIsScanning={setIsScanning} handleOpenFile={handleOpenFile} setScannedData={setScannedData} />}
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {viewingFile && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="glass-card-premium w-full max-w-6xl h-full flex flex-col overflow-hidden"
                        >
                            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
                                <div className="flex items-center gap-4">
                                    <FileText className="text-cyber-blue" />
                                    <div>
                                        <h3 className="font-orbitron text-[10px] uppercase tracking-widest">{viewingFile.name}</h3>
                                        <p className="text-[8px] text-slate-500 uppercase font-orbitron mt-1">DECRYPTED PATIENT NODE</p>
                                    </div>
                                </div>
                                <button onClick={() => setViewingFile(null)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
                                <div className="flex-1 p-4 bg-black/40 relative flex flex-col gap-4">
                                    {fileContent ? (() => {
                                        const isImage = fileContent.match(/\.(jpeg|jpg|png|gif|webp|bmp)(\?.*)?$/i) ||
                                            fileContent.startsWith('data:image/') ||
                                            (viewingFile?.type || '').toUpperCase().match(/PNG|JPG|JPEG|GIF|WEBP|IMAGE/);
                                        return isImage ? (
                                            <img src={fileContent} alt="Blueprint" className="w-full h-full object-contain rounded-lg" />
                                        ) : (
                                            <iframe src={fileContent} title="PDF Viewer" className="w-full h-full border-none rounded-lg min-h-[400px]" />
                                        );
                                    })() : (
                                        <div className="flex flex-col items-center justify-center h-full text-slate-600 min-h-[300px]">
                                            <AlertCircle size={48} className="mb-4 opacity-20" />
                                            <p className="font-orbitron text-[10px] uppercase tracking-widest">CONTENT RECOVERY FAILED</p>
                                            <p className="text-[8px] text-slate-700 mt-2 font-mono">File URL not found in blueprint grid</p>
                                        </div>
                                    )}
                                    {fileContent && (
                                        <a href={fileContent} target="_blank" rel="noreferrer"
                                            className="self-end px-4 py-2 bg-cyber-blue/20 border border-cyber-blue/30 text-cyber-blue rounded text-[9px] font-orbitron hover:bg-cyber-blue/30 transition-all flex items-center gap-2">
                                            <ExternalLink size={12} /> OPEN FULL VIEW
                                        </a>
                                    )}
                                </div>

                                <div className="w-full md:w-80 p-6 flex flex-col gap-6 bg-slate-900/50 border-l border-slate-800">
                                    <div>
                                        <h4 className="font-orbitron text-[10px] text-cyber-blue uppercase tracking-widest mb-4">AI GRID ANALYSIS</h4>
                                        <div className="space-y-4 bg-black/30 p-4 rounded-xl border border-slate-800 font-mono text-[9px] text-slate-400">
                                            <p>{">"} NODE: {viewingFile.type}</p>
                                            <p>{">"} UPLINK: SECURE</p>
                                            <p>{">"} BIOMETRIC MASK: 99.1%</p>
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-orbitron text-[10px] text-slate-500 uppercase tracking-widest mb-2">SYNTHETIC REPORT</h4>
                                        <p className="text-[10px] text-slate-400 leading-relaxed italic">
                                            "AI engine detected structural signatures consistent with patient's historical cardiac data. Neural mesh recommends immediate trans-uplink."
                                        </p>
                                    </div>
                                    <button className="cyber-button w-full py-4 text-[10px] font-orbitron">INITIATE GRID SYNC</button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AIChatBot pageContext={{
                traumaScore: '7.8/10',
                activeTab: activeTab,
                isEmergency: isEmergency
            }} />
        </div>
    );
};

const VerificationPage = ({ isVerified, setIsVerified }) => {
    const [step, setStep] = useState(isVerified ? 'done' : 'idle')
    const startVerification = () => {
        setStep('processing')
        setTimeout(() => { setStep('done'); setIsVerified(true); }, 2500)
    }

    return (
        <div className="glass-card p-12 flex flex-col items-center text-center max-w-2xl mx-auto">
            <h3 className="font-orbitron text-xl tracking-widest mb-2">IDENTITY AUTHENTICATION</h3>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-10">AI Biometric Credential Mesh</p>

            <div className="grid grid-cols-2 gap-8 w-full mb-10">
                <div className="h-40 glass-card flex flex-col items-center justify-center gap-4 bg-slate-900/80">
                    <div className="w-12 h-12 bg-cyber-blue/10 rounded-xl flex items-center justify-center text-cyber-blue"><FileText size={24} /></div>
                    <span className="text-[9px] font-orbitron text-slate-400 uppercase tracking-widest">GMC LICENSE</span>
                </div>
                <div className="h-40 glass-card flex flex-col items-center justify-center gap-4 bg-slate-900/80">
                    <div className="w-12 h-12 bg-cyber-blue/10 rounded-xl flex items-center justify-center text-cyber-blue"><Camera size={24} /></div>
                    <span className="text-[9px] font-orbitron text-slate-400 uppercase tracking-widest">FACE CAPTURE</span>
                </div>
            </div>

            {step === 'idle' && <button onClick={startVerification} className="cyber-button px-12 py-3">INITIALIZE AUTH</button>}
            {step === 'processing' && <Loader2 className="text-cyber-blue animate-spin" size={32} />}
            {step === 'done' && (
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-cyber-medical/10 border border-cyber-medical flex items-center justify-center text-cyber-medical"><ShieldCheck size={32} /></div>
                    <h4 className="text-cyber-medical font-orbitron text-sm">SECURE ENTRY POSITIVE</h4>
                </div>
            )}
        </div>
    )
}

const AccessPage = ({ scannedData, isScanning, setIsScanning, handleOpenFile, setScannedData }) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 glass-card p-8 flex flex-col items-center justify-center min-h-[400px]">
                {!isScanning && !scannedData && (
                    <div className="text-center">
                        <div className="w-20 h-20 bg-cyber-blue/10 border border-cyber-blue/30 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(59,130,246,0.1)]">
                            <QrCode className="text-cyber-blue" size={32} />
                        </div>
                        <h3 className="font-orbitron text-sm tracking-widest mb-3 uppercase">INITIALIZE UPLINK</h3>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-8 max-w-xs mx-auto leading-relaxed">Scan patient identity grid to decrypt emergency medical blueprint</p>
                        <button onClick={() => setIsScanning(true)} className="cyber-button flex items-center gap-2">
                            <Camera size={16} /> OPEN SCANNER
                        </button>
                    </div>
                )}
                {isScanning && (
                    <div className="w-full">
                        <div id="qr-reader" className="rounded-xl overflow-hidden border border-slate-800 bg-black" />
                        <button onClick={() => setIsScanning(false)} className="mt-4 text-slate-500 text-[9px] font-orbitron tracking-widest hover:text-white flex items-center gap-2 mx-auto">
                            <X size={14} /> ABORT SESSION
                        </button>
                    </div>
                )}
                {scannedData && (
                    <div className="flex flex-col items-center text-center">
                        <div className="w-20 h-20 bg-cyber-medical/10 border border-cyber-medical rounded-full flex items-center justify-center mb-6">
                            <CheckCircle className="text-cyber-medical" size={32} />
                        </div>
                        <h3 className="font-orbitron text-sm text-cyber-medical uppercase tracking-widest">DECRYPTED NODE</h3>
                        <p className="text-[9px] text-slate-500 font-mono mt-2 mb-8">{scannedData.id}</p>
                        <button onClick={() => setScannedData(null)} className="text-slate-500 text-[9px] font-orbitron tracking-widest hover:text-white underline underline-offset-4">
                            NEW SCAN
                        </button>
                    </div>
                )}
            </div>

            <div className="lg:col-span-7 glass-card p-10 flex flex-col">
                <div className="flex items-center justify-between mb-8 border-b border-slate-800 pb-6">
                    <h3 className="font-orbitron text-[10px] uppercase tracking-widest text-slate-400">PATIENT CLINICAL MESH</h3>
                    <div className="flex gap-2">
                        <div className="px-3 py-1 bg-cyber-danger/10 border border-cyber-danger/30 text-cyber-danger text-[8px] font-orbitron rounded flex items-center gap-2 tracking-widest font-bold">CRITICAL</div>
                        <div className="px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue text-[8px] font-orbitron rounded flex items-center gap-2 tracking-widest font-bold">SYNCED</div>
                    </div>
                </div>

                {scannedData ? (
                    <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        <div className="p-6 bg-slate-900/80 rounded-xl border border-slate-800 flex items-center gap-6">
                            <div className="w-16 h-16 bg-slate-800 rounded-lg flex items-center justify-center font-orbitron text-2xl text-cyber-blue border border-slate-700">
                                {scannedData.bloodVariant?.substring(0, 2) || scannedData.bloodGroup || "B+"}
                            </div>
                            <div>
                                <h4 className="font-orbitron text-xs tracking-widest text-blue-100">{scannedData.fullName || "PATIENT NODE"}</h4>
                                <p className="text-[9px] text-slate-500 font-orbitron mt-1 tracking-widest uppercase">NODE: {scannedData.id}</p>
                            </div>
                        </div>

                        {/* AI Synthesis Summary (Injected from QR) */}
                        {scannedData.aiAnalysis && (
                            <div className="p-6 bg-cyber-blue/5 rounded-xl border border-cyber-blue/20 space-y-4">
                                <h5 className="text-[9px] font-orbitron text-cyber-blue uppercase tracking-widest flex items-center gap-2">
                                    <BrainCircuit size={14} /> AI CLINICAL SYNOPSIS
                                </h5>
                                <p className="text-[10px] text-slate-300 leading-relaxed italic uppercase font-orbitron">
                                    "{scannedData.aiAnalysis.synopsis}"
                                </p>
                                <div className="grid grid-cols-2 gap-2">
                                    {scannedData.aiAnalysis.findings?.slice(0, 4).map((f, i) => (
                                        <div key={i} className="text-[7px] text-slate-400 bg-black/40 p-2 rounded border border-slate-800 uppercase font-orbitron">
                                            • {f}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Prescription Grid (Injected from QR) */}
                        {scannedData.aiAnalysis?.prescriptions && (
                            <div className="space-y-3">
                                <h5 className="text-[9px] font-orbitron text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                    <Zap size={14} className="text-cyber-cyan" /> ACTIVE PRESCRIPTIONS
                                </h5>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {scannedData.aiAnalysis.prescriptions.map((pres, i) => (
                                        <div key={i} className="p-3 bg-black/20 rounded-lg border border-slate-800 flex flex-col gap-1">
                                            <div className="text-[9px] font-bold text-white font-orbitron uppercase">{pres.name}</div>
                                            <div className="text-[7px] text-slate-500 font-orbitron uppercase">{pres.daily}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="space-y-3">
                            <h5 className="text-[9px] font-orbitron text-slate-500 uppercase tracking-widest">DECRYPTED DATA NODES (PDF/IMAGES)</h5>
                            <div className="grid grid-cols-1 gap-2">
                                {scannedData.files ? scannedData.files.map((file, i) => (
                                    <div key={i} className="group p-3 rounded-lg bg-black/20 border border-slate-800 hover:border-cyber-blue/30 transition-all flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <FileText size={16} className="text-slate-500 group-hover:text-cyber-blue" />
                                            <span className="text-[10px] font-orbitron text-slate-400 tracking-widest">{file.name}</span>
                                        </div>
                                        <button onClick={() => handleOpenFile(file)} className="text-[8px] font-orbitron text-cyber-blue border border-cyber-blue/20 px-3 py-1 rounded hover:bg-cyber-blue/10">DECRYPT NODE</button>
                                    </div>
                                )) : <div className="text-[9px] text-slate-600 text-center py-8 font-orbitron italic uppercase">NO NODES LINKED</div>}
                            </div>
                        </div>

                        {/* Manual Emergency Trigger */}
                        <button
                            onClick={() => setIsEmergency(true)}
                            className="w-full py-4 bg-red-600/20 border border-red-500/40 text-red-400 font-orbitron text-[10px] tracking-[0.2em] uppercase rounded-xl hover:bg-red-600/40 hover:border-red-400 transition-all flex items-center justify-center gap-3 mt-4"
                        >
                            <Siren size={16} /> ACTIVATE EMERGENCY PROTOCOL →
                        </button>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-800">
                        <Search size={48} className="mb-4 opacity-10" />
                        <p className="font-orbitron text-[9px] uppercase tracking-widest">Awaiting Uplink...</p>
                    </div>
                )}
            </div>
        </div>
    )
}

const EmergencyPortal = ({ scannedData, isMuted, setIsMuted, emergencyInput, setEmergencyInput, aiEmergencyAnalysis, setAiEmergencyAnalysis, smsStatus, setSmsStatus }) => {
    const handleAnalyze = async () => {
        try {
            const response = await fetch('http://localhost:5001/api/doctor/emergency-analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ injury: emergencyInput.injury, symptoms: emergencyInput.symptoms, bloodGroup: scannedData?.bloodVariant || scannedData?.bloodGroup || "B+" })
            });
            setAiEmergencyAnalysis(await response.json());
        } catch (error) { console.error("Synthesis Fail", error); }
    };

    return (
        <div className="space-y-6">
            {/* Top Priority Banner */}
            <div className="bg-red-600 border border-red-500 py-3 text-center shadow-[0_0_50px_rgba(220,38,38,0.2)]">
                <p className="font-orbitron text-xs text-white tracking-[0.3em] font-bold uppercase animate-pulse">
                    EMERGENCY MODE ACTIVE • STANDBY FOR PRIORITY UPLINK
                </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Main HUD */}
                <div className="flex-1 space-y-6">
                    <div className="glass-card p-8 border-red-500/40 bg-red-950/20 relative overflow-hidden group">
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-6">
                                <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.4)]">
                                    <AlertCircle className="text-white" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-orbitron text-lg tracking-widest text-red-100">CRITICAL BIOMETRICS</h3>
                                    <p className="text-[8px] text-red-500/70 font-orbitron tracking-widest uppercase mt-1">RED PROTOCOL ACCESS • NODE: ACCIDENT-UNIT-01</p>
                                </div>
                            </div>
                            <button onClick={() => setIsMuted(!isMuted)} className="p-2 hover:bg-red-500/10 rounded-full text-red-500/60 transition-colors">
                                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                            </button>
                        </div>

                        {/* 4-Card Biometrics HUD */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                            <BiometricCard label="BLOOD GROUP" value={(scannedData?.bloodVariant || scannedData?.bloodGroup || "B+").toUpperCase()} icon={<Droplets size={14} />} active />
                            <BiometricCard label="ALLERGIES" value={(scannedData?.biologicalAllergies || scannedData?.allergies || "PENICILLIN").toUpperCase()} icon={<X size={14} />} isWarning />
                            <BiometricCard label="CRITICAL MEDS" value={(scannedData?.criticalMeds || "WARFARIN").toUpperCase()} icon={<Zap size={14} />} />
                            <BiometricCard label="HEART RATE" value={`${aiEmergencyAnalysis?.vitals?.heart || '112'} BPM`.toUpperCase()} icon={<Activity size={14} />} />
                        </div>

                        {/* AI Emergency Condition Analyzer */}
                        <div className="space-y-6 pt-8 border-t border-red-500/10">
                            <h4 className="font-orbitron text-[9px] text-red-400 uppercase tracking-widest flex items-center gap-2">
                                <BrainCircuit size={14} /> AI EMERGENCY CONDITION ANALYZER
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[8px] font-orbitron text-red-500/50 uppercase ml-1">INJURY TYPE / INCIDENT</label>
                                    <input
                                        value={emergencyInput.injury}
                                        onChange={(e) => setEmergencyInput({ ...emergencyInput, injury: e.target.value })}
                                        placeholder="e.g. Major Accident, Fracture..."
                                        className="w-full bg-black/40 border border-slate-800 p-3 rounded-lg text-[10px] text-white outline-none focus:border-red-500 font-orbitron font-bold transition-all"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[8px] font-orbitron text-red-500/50 uppercase ml-1">OBSERVED SYMPTOMS</label>
                                    <input
                                        value={emergencyInput.symptoms}
                                        onChange={(e) => setEmergencyInput({ ...emergencyInput, symptoms: e.target.value })}
                                        placeholder="e.g. Low BP, Dizziness..."
                                        className="w-full bg-black/40 border border-slate-800 p-3 rounded-lg text-[10px] text-white outline-none focus:border-red-500 font-orbitron font-bold transition-all"
                                    />
                                </div>
                            </div>
                            <button onClick={handleAnalyze} className="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-orbitron text-[10px] font-bold rounded-lg transition-all shadow-[0_0_20px_rgba(220,38,38,0.2)] tracking-[0.2em] uppercase">
                                GENERATE EMERGENCY PROTOCOL
                            </button>
                        </div>

                        {/* Indicators Row */}
                        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-3">
                                <h5 className="font-orbitron text-[8px] text-red-500/50 uppercase tracking-widest ml-1 flex items-center gap-2">
                                    <Droplets size={12} /> BLOOD REQUIREMENT INDICATOR
                                </h5>
                                <div className="glass-card p-4 border-orange-500/20 bg-orange-500/5">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <div className="text-xl font-orbitron text-white">{aiEmergencyAnalysis?.blood?.group || (scannedData?.bloodVariant || "B+")}</div>
                                            <div className="text-[8px] text-slate-500 uppercase tracking-widest mt-1">REQUIRED: {aiEmergencyAnalysis?.blood?.units || "0 Units"}</div>
                                        </div>
                                        <div className={`px-3 py-1 bg-orange-500/10 border border-orange-500/30 text-orange-500 text-[8px] font-orbitron rounded font-bold tracking-widest`}>
                                            {aiEmergencyAnalysis?.blood?.urgency || "MEDIUM"}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <h5 className="font-orbitron text-[8px] text-red-500/50 uppercase tracking-widest ml-1 flex items-center gap-2">
                                    <CheckCircle size={12} /> AI RECOMMENDATION PANEL
                                </h5>
                                <div className="space-y-2">
                                    {(aiEmergencyAnalysis?.actions || ["Monitor Vitals", "Primary Survey (ABCDE)"]).map((action, i) => (
                                        <div key={i} className="flex items-center gap-3 p-2 rounded-md bg-white/5 border border-white/10 group hover:border-red-500/30 transition-all cursor-pointer">
                                            <div className="w-4 h-4 rounded border border-red-500/50 flex items-center justify-center text-red-500 bg-red-500/10">
                                                <CheckCircle2 size={12} />
                                            </div>
                                            <span className="text-[9px] font-orbitron text-slate-300 uppercase tracking-widest">{action}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Smart Referral Engine Section */}
                    {aiEmergencyAnalysis && (
                        <div className="space-y-4">
                            <h4 className="font-orbitron text-[9px] text-cyber-cyan uppercase tracking-[0.3em] flex items-center gap-2 ml-2">
                                <Navigation size={14} /> SMART REFERRAL ENGINE (NEAREST NODES)
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {(aiEmergencyAnalysis.hospitals || []).map((h, i) => (
                                    <div key={i} className="glass-card p-5 bg-slate-900/40 border-slate-800 hover:border-cyber-cyan/30 transition-all group overflow-hidden relative">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="p-2 bg-cyber-cyan/10 rounded-lg text-cyber-cyan"><Navigation size={14} /></div>
                                            <span className="text-[8px] font-orbitron text-slate-500">{h.dist}</span>
                                        </div>
                                        <h5 className="font-orbitron text-[10px] text-white font-bold leading-tight mb-1 uppercase h-8 overflow-hidden">{h.name}</h5>
                                        <p className="text-[8px] text-cyber-cyan/60 font-orbitron uppercase tracking-widest mb-6">ETA: {h.time}</p>

                                        <div className="grid grid-cols-2 gap-2 mt-auto">
                                            <div className={`p-2 rounded border text-[7px] font-orbitron text-center tracking-tighter ${h.icu === 'YES' ? 'border-cyber-cyan/30 text-cyber-cyan bg-cyber-cyan/5' : 'border-slate-800 text-slate-600'}`}>ICU: {h.icu}</div>
                                            <div className={`p-2 rounded border text-[7px] font-orbitron text-center tracking-tighter ${h.spec === 'YES' ? 'border-cyber-cyan/30 text-cyber-cyan bg-cyber-cyan/5' : 'border-slate-800 text-slate-600'}`}>SURGEON: {h.spec}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar HUD */}
                <div className="lg:w-80 space-y-6">
                    {/* Guardian Uplink Card */}
                    <div className="glass-card p-6 border-orange-500/20 bg-orange-500/5">
                        <h4 className="font-orbitron text-[9px] text-orange-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <UserPlus size={14} /> GUARDIAN UPLINK
                        </h4>
                        <div className="flex items-center gap-4 mb-6 p-3 bg-black/40 rounded-xl border border-white/5">
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 border border-slate-700">
                                <User size={18} />
                            </div>
                            <div>
                                <h5 className="text-[10px] font-orbitron text-white uppercase tracking-widest">{scannedData?.guardianEntity || "SARAH KUMAR"}</h5>
                                <p className="text-[8px] text-slate-500 font-orbitron uppercase mt-0.5 tracking-tighter">SPOUSE • EMERGENCY NODE</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <button onClick={() => setSmsStatus("DISPATCHED")} className={`w-full py-3 rounded-lg border flex items-center justify-center gap-2 text-[10px] font-orbitron uppercase tracking-widest transition-all ${smsStatus === 'DISPATCHED' ? 'bg-cyber-medical/10 border-cyber-medical text-cyber-medical' : 'bg-orange-500/10 border-orange-500/30 text-orange-500 hover:bg-orange-500/20'}`}>
                                <MessageSquare size={14} /> {smsStatus === "DISPATCHED" ? "SMS SENT" : "SMS GUARDIAN"}
                            </button>
                            <button className="w-full py-3 bg-slate-800/80 border border-slate-700 rounded-lg flex items-center justify-center gap-2 text-slate-400 text-[10px] font-orbitron hover:bg-slate-700 uppercase tracking-widest">
                                <Phone size={14} /> VOICE UPLINK
                            </button>
                        </div>
                    </div>

                    {/* Holographic Mapping Card */}
                    <div className="glass-card p-6 border-slate-800 bg-slate-900/30 flex flex-col h-[400px]">
                        <h4 className="font-orbitron text-[9px] text-cyber-cyan uppercase tracking-widest mb-8 flex items-center gap-2">
                            <BrainCircuit size={14} /> HOLOGRAPHIC MAPPING
                        </h4>
                        <div className="flex-1 relative flex items-center justify-center">
                            <div className="absolute left-4 top-0 bottom-0 flex flex-col justify-around py-8">
                                <MapperNode label="Cerebral Hub" />
                                <MapperNode label="Cardiac Node" />
                                <MapperNode label="Hepatic Grid" />
                                <MapperNode label="Motor Buffers" />
                            </div>
                            <div className="w-32 opacity-40">
                                <HolographicOrganMapper findings={aiEmergencyAnalysis?.actions || []} traumaScore={aiEmergencyAnalysis?.traumaScore || 7.8} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const BiometricCard = ({ label, value, icon, active, isWarning }) => (
    <div className={`p-4 rounded-xl border flex flex-col gap-3 transition-all ${isWarning ? 'bg-red-600/10 border-red-500 text-red-500' :
        active ? 'bg-red-600 border-red-500 text-white' :
            'bg-black/40 border-slate-800 text-slate-400 group-hover:border-red-500/30'
        }`}>
        <div className="flex justify-between items-center opacity-60">
            <span className="text-[7px] font-orbitron tracking-widest">{label}</span>
            {icon}
        </div>
        <div className={`text-sm font-orbitron font-bold tracking-widest uppercase truncate ${active ? 'text-white' : isWarning ? 'text-red-500' : 'text-slate-300'}`}>
            {value}
        </div>
    </div>
)

const MapperNode = ({ label }) => (
    <div className="flex items-center gap-2 group">
        <div className="w-2 h-2 rounded-full border border-cyber-cyan shadow-[0_0_8px_rgba(6,182,212,0.5)] group-hover:bg-cyber-cyan transition-all" />
        <span className="text-[7px] font-orbitron text-slate-500 uppercase tracking-widest whitespace-nowrap group-hover:text-cyber-cyan transition-colors">{label}</span>
    </div>
);

const CollapseStat = ({ label, value }) => (
    <div className="p-3 rounded-lg bg-black/40 border border-slate-800">
        <div className="text-[8px] text-slate-500 font-orbitron mb-1 tracking-widest">{label}</div>
        <div className="text-xs font-orbitron text-white">{value}%</div>
    </div>
)

const HolographicOrganMapper = ({ findings, traumaScore }) => {
    return (
        <div className="relative aspect-[3/4] w-full flex items-center justify-center p-4">
            <svg viewBox="0 0 100 130" className="h-full w-auto drop-shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                {/* Body Outline */}
                <path d="M50 10 C55 10 58 15 58 20 C58 25 55 28 50 28 C45 28 42 25 42 20 C42 15 45 10 50 10" fill="none" stroke="#334155" strokeWidth="0.5" />
                <path d="M42 28 L30 45 L35 70 L38 120 L50 120 L62 120 L65 70 L70 45 L58 28 Z" fill="none" stroke="#334155" strokeWidth="0.5" />

                {/* Internal Organs (Simulated Heatmap) */}
                <circle cx="50" cy="45" r="4" fill={traumaScore > 7 ? "#ef4444" : "#1e293b"} className={traumaScore > 7 ? "animate-pulse" : ""} /> {/* Heart */}
                <path d="M42 42 Q50 35 58 42" stroke="#334155" fill="none" /> {/* Lungs */}

                {/* Hotspots based on findings */}
                {findings.some(f => f.includes("Airway") || f.includes("Head")) && (
                    <circle cx="50" cy="20" r="3" fill="#ef4444" className="animate-pulse" opacity="0.6" />
                )}
                {findings.some(f => f.includes("Trauma") || f.includes("Hemorrhage")) && (
                    <circle cx="50" cy="60" r="6" fill="#ef4444" className="animate-pulse" opacity="0.4" />
                )}
            </svg>

            {/* Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 0)', backgroundSize: '20px 20px' }} />
        </div>
    )
}

export default DoctorDashboard;
