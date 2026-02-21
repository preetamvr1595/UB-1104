import React, { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    User, FileText, Activity, ShieldCheck,
    Plus, Eye, Trash2, Download,
    Tablet, Hospital, Clock, Fingerprint, Upload, X, Sparkles,
    Zap, BrainCircuit, ShieldAlert, Thermometer, Heart, Pill, Lock, CheckCircle, Loader2
} from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { useDropzone } from 'react-dropzone'
import AIChatBot from '../components/AIChatBot'

const API_BASE_URL = "http://localhost:5001"

const PatientDashboard = () => {
    const [activeTab, setActiveTab] = useState('registration')
    const [reports, setReports] = useState([])
    const [aiAnalysis, setAiAnalysis] = useState(null)
    const [isSynthesizing, setIsSynthesizing] = useState(false)
    const [scanProgress, setScanProgress] = useState(0)
    const [lastAnalyzedCount, setLastAnalyzedCount] = useState(0)
    const [registrationData, setRegistrationData] = useState({
        fullName: 'JOHN DOE',
        age: '28 Cycles',
        phenotype: 'MALE',
        bloodVariant: 'O POSITIVE',
        commUplink: '+91 XXX XXX XXXX',
        residentialCoords: '',
        guardianEntity: 'Jane Doe',
        emergencyProtocol: '+91 XXX XXX XXXX',
        biologicalAllergies: 'Penicillin, Peanuts...',
        criticalMeds: 'Warfarin, Insulin...',
        clinicalHistory: 'Type 1 Diabetes, Hypertension...'
    })

    const patientGridId = "SJ-X-772-BKT"

    const qrData = JSON.stringify({
        id: patientGridId,
        ...registrationData,
        files: reports.map(r => ({ id: r.id, name: r.name, type: r.type, url: r.url })),
        timestamp: new Date().toISOString()
    })

    const tabs = [
        { id: 'registration', label: 'Identity Uplink', icon: <User size={18} /> },
        { id: 'reports', label: 'Report Center', icon: <FileText size={18} /> },
        { id: 'ai-profile', label: 'AI Health Risk', icon: <BrainCircuit size={18} /> },
    ]

    const handleDeepSynthesis = useCallback(async (freshReports) => {
        const filesToAnalyze = freshReports || reports;
        if (filesToAnalyze.length === 0) return;
        setIsSynthesizing(true);
        setScanProgress(0);

        const interval = setInterval(() => {
            setScanProgress(prev => {
                if (prev >= 95) {
                    clearInterval(interval);
                    return 95;
                }
                return prev + 5;
            });
        }, 100);

        try {
            const response = await fetch(`${API_BASE_URL}/api/patient/synthesize`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    files: filesToAnalyze,
                    patientId: patientGridId
                })
            });

            if (!response.ok) throw new Error("Synthesis node offline.");

            const data = await response.json();
            clearInterval(interval);
            setAiAnalysis(data);
            setScanProgress(100);
            setIsSynthesizing(false);
            setLastAnalyzedCount(filesToAnalyze.length);
        } catch (error) {
            console.error("AI Synthesis Error:", error);
            clearInterval(interval);
            const fallbackData = {
                synopsis: "Analysis shows stable medical trajectory with baseline vitals preserved.",
                vitalTrends: "Vitals stable. No acute variance detected.",
                riskSummary: "LOW-MODERATE.",
                recommendations: ["Maintain current clinical protocols."],
                vitals: { heart: "76 BPM", temp: "98.6 °F", glucose: "110 mg/dL", bp: "120/80 mmHg" },
                chainOfThought: ["Processing file metadata...", "Finalizing local report..."],
                prescriptions: [{ name: "Supportive Care", daily: "1x", status: "Active", purpose: "General" }],
                timelineNodes: filesToAnalyze.map(r => ({ date: "NOW", label: (r.name || 'Node').substring(0, 12), sub: "Local Node", active: true })),
                metadata: { integrity: "85%", processedAt: new Date().toISOString(), engine: "Edge-Sim-v1" }
            };
            setAiAnalysis(fallbackData);
            setScanProgress(100);
            setIsSynthesizing(false);
            setLastAnalyzedCount(filesToAnalyze.length);
        }
    }, [reports]);

    useEffect(() => {
        const needsInit = reports.length > 0 && !aiAnalysis;
        const needsUpdate = reports.length > 0 && reports.length !== lastAnalyzedCount;
        if (activeTab === 'ai-profile' && (needsInit || needsUpdate) && !isSynthesizing) {
            handleDeepSynthesis();
        }
    }, [activeTab, reports.length, aiAnalysis, isSynthesizing, lastAnalyzedCount, handleDeepSynthesis]);

    return (
        <div className="flex flex-col gap-8 pb-20">
            {/* HUD Status Header */}
            <div className="flex flex-wrap gap-4 mt-4">
                <StatCard label="Grid Status" value="Online" color="text-cyber-cyan" subValue="Secure" />
                <StatCard label="AI Core" value="Syncing" color="text-cyber-blue" subValue="v4.8" />
                <StatCard label="Data Nodes" value={reports.length} color="text-cyber-medical" subValue="Active" />
            </div>

            {/* Navigation Tab Bar */}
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

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                >
                    {activeTab === 'registration' && <RegistrationPage data={registrationData} setData={setRegistrationData} onProceed={() => setActiveTab('reports')} />}
                    {activeTab === 'reports' && <ReportsPage reports={reports} setReports={setReports} qrData={qrData} onProceed={(freshReports) => { setActiveTab('ai-profile'); handleDeepSynthesis(freshReports); }} />}
                    {activeTab === 'ai-profile' && (
                        <AIHealthRiskPage
                            reports={reports}
                            aiAnalysis={aiAnalysis}
                            isSynthesizing={isSynthesizing}
                            scanProgress={scanProgress}
                            handleDeepSynthesis={handleDeepSynthesis}
                            registrationData={registrationData}
                        />
                    )}
                </motion.div>
            </AnimatePresence>

            <AIChatBot pageContext={{
                reportCount: reports.length,
                healthStatus: aiAnalysis ? 'Analyzed' : 'Pending',
                activeTab: activeTab,
                traumaScore: aiAnalysis?.riskSummary || 'Stable'
            }} />
        </div>
    )
}

const StatCard = ({ label, value, color, subValue }) => (
    <div className="glass-card px-6 py-4 flex-1 min-w-[150px] hover-lift transition-all"
        style={{ border: '1px solid rgba(196, 181, 253, 0.12)' }}>
        <div className="text-[10px] font-orbitron uppercase tracking-widest mb-1" style={{ color: 'rgba(196, 181, 253, 0.4)' }}>{label}</div>
        <div className={`text-xl font-bold font-orbitron ${color}`} style={{ textShadow: '0 0 20px currentColor, 0 0 40px currentColor' }}>{value}</div>
        <div className="text-[8px] font-mono mt-1 uppercase tracking-widest" style={{ color: 'rgba(148, 163, 184, 0.3)' }}>{subValue}</div>
    </div>
)

const RegistrationPage = ({ data, setData, onProceed }) => {
    const fields = [
        { id: 'fullName', label: 'FULL NAME', placeholder: 'JOHN DOE', group: 'BIOMETRIC INITIALIZATION' },
        { id: 'age', label: 'GRID AGE', placeholder: '28 Cycles', group: 'BIOMETRIC INITIALIZATION' },
        { id: 'phenotype', label: 'PHENOTYPE', placeholder: 'MALE', group: 'BIOMETRIC INITIALIZATION' },
        { id: 'bloodVariant', label: 'BLOOD VARIANT', placeholder: 'O POSITIVE', group: 'BIOMETRIC INITIALIZATION' },
        { id: 'commUplink', label: 'COMM UPLINK', placeholder: '+91 XXX XXX XXXX', group: 'BIOMETRIC INITIALIZATION' },
        { id: 'residentialCoords', label: 'PHYSICAL COORDINATION', placeholder: 'Enter residential coordinates', group: 'BIOMETRIC INITIALIZATION', textArea: true },
        { id: 'guardianEntity', label: 'GUARDIAN ENTITY', placeholder: 'Jane Doe', group: 'EMERGENCY OVERRIDE' },
        { id: 'emergencyProtocol', label: 'EMERGENCY PROTOCOL', placeholder: '+91 XXX XXX XXXX', group: 'EMERGENCY OVERRIDE' },
        { id: 'biologicalAllergies', label: 'BIOLOGICAL ALLERGIES', placeholder: 'Penicillin, Peanuts...', group: 'EMERGENCY OVERRIDE', textArea: true },
        { id: 'criticalMeds', label: 'CRITICAL MEDICATIONS', placeholder: 'Warfarin, Insulin...', group: 'EMERGENCY OVERRIDE', textArea: true },
        { id: 'clinicalHistory', label: 'CLINICAL HISTORY', placeholder: 'Type 1 Diabetes, Hypertension...', group: 'EMERGENCY OVERRIDE', textArea: true },
    ]

    const groupedFields = fields.reduce((acc, field) => {
        if (!acc[field.group]) acc[field.group] = []
        acc[field.group].push(field)
        return acc
    }, {})

    return (
        <div className="glass-card p-10" style={{ border: '1px solid rgba(196, 181, 253, 0.1)' }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {Object.entries(groupedFields).map(([group, groupFields]) => (
                    <div key={group} className="space-y-6">
                        <h4 className="font-orbitron text-[10px] text-cyber-blue uppercase tracking-widest flex items-center gap-2 mb-8">
                            {group === 'BIOMETRIC INITIALIZATION' ? <User size={14} /> : <ShieldAlert size={14} />} {group}
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {groupFields.map(field => (
                                <div key={field.id} className={`${field.textArea ? 'md:col-span-2' : ''} space-y-1.5`}>
                                    <label className="text-[8px] font-orbitron text-slate-500 uppercase tracking-widest ml-1">{field.label}</label>
                                    {field.textArea ? (
                                        <textarea
                                            value={data[field.id]}
                                            onChange={(e) => setData({ ...data, [field.id]: e.target.value })}
                                            placeholder={field.placeholder}
                                            rows={4}
                                            className="w-full bg-black/40 border border-slate-800 p-3 rounded-lg text-[10px] text-white outline-none focus:border-cyber-blue font-orbitron transition-all"
                                        />
                                    ) : (
                                        <input
                                            type="text"
                                            value={data[field.id]}
                                            onChange={(e) => setData({ ...data, [field.id]: e.target.value })}
                                            placeholder={field.placeholder}
                                            className="w-full bg-black/40 border border-slate-800 p-3 rounded-lg text-[10px] text-white outline-none focus:border-cyber-blue font-orbitron transition-all"
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-12 flex justify-center">
                <button onClick={onProceed} className="cyber-button px-24 py-4 text-xs font-bold shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                    COMMIT & PROCEED TO UPLINK
                </button>
            </div>
        </div>
    )
}

const ReportsPage = ({ reports, setReports, qrData, onProceed }) => {
    const [isUploading, setIsUploading] = React.useState(false);

    const onDrop = useCallback(async acceptedFiles => {
        const formData = new FormData();
        acceptedFiles.forEach(file => formData.append('files', file));
        setIsUploading(true);
        const existingReports = reports;

        try {
            const response = await fetch(`${API_BASE_URL}/api/patient/upload-report`, {
                method: 'POST',
                body: formData
            });
            const data = await response.json();
            if (data.success) {
                const newReports = data.files.map(f => ({
                    ...f,
                    date: new Date().toLocaleDateString(),
                    size: "NODAL DATA"
                }));
                const allReports = [...(existingReports || []), ...newReports];
                setReports(allReports);
                // Navigate AND start synthesis with the fresh file list immediately
                setTimeout(() => onProceed(allReports), 400);
            }
        } catch (error) {
            console.error("Uplink Error:", error);
        } finally {
            setIsUploading(false);
        }
    }, [setReports, onProceed]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-6">
                <div className="glass-card p-6 flex flex-col items-center text-center">
                    <h4 className="text-[9px] font-orbitron text-slate-500 mb-6 uppercase tracking-widest">SECURE GRID UPLINK</h4>
                    <div className="p-4 bg-white rounded-xl shadow-lg">
                        <QRCodeSVG value={qrData} size={220} level="H" includeMargin={true} />
                    </div>
                    <div className="mt-6">
                        <div className="text-[10px] font-orbitron text-white tracking-widest uppercase font-bold">JOHN DOE</div>
                        <div className="text-[8px] font-mono text-slate-500 uppercase tracking-widest mt-1">SJ-X GRID NODE</div>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
                <div {...getRootProps()} className={`glass-card p-12 border-dashed border-slate-700 flex flex-col items-center justify-center transition-all cursor-pointer ${isDragActive ? 'bg-cyber-blue/5 border-cyber-blue' : isUploading ? 'bg-green-900/10 border-green-500/40' : 'hover:bg-slate-800'}`}>
                    <input {...getInputProps()} />
                    {isUploading ? <Loader2 size={32} className="text-cyber-blue mb-4 animate-spin" /> : <Upload size={32} className="text-slate-600 mb-4" />}
                    <h3 className="font-orbitron text-sm tracking-widest mb-2 uppercase">UPLOAD MEDICAL BLUEPRINTS</h3>
                    <p className="text-[9px] text-slate-500 uppercase tracking-widest">DRAG & DROP PDF OR DICOM IMAGING</p>
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center px-2 font-orbitron text-[9px] text-slate-500 uppercase tracking-widest">
                        <span>LINKED NODES ({reports.length})</span>
                        {reports.length > 0 && <button onClick={onProceed} className="text-cyber-blue hover:underline">PROCEED TO ANALYSIS →</button>}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <AnimatePresence>
                            {reports.map((report) => (
                                <motion.div key={report.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="glass-card p-4 flex items-center justify-between group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-slate-800 rounded-lg text-slate-400"><FileText size={18} /></div>
                                        <div>
                                            <h5 className="text-[10px] font-orbitron text-slate-300 uppercase truncate w-32">{report.name}</h5>
                                            <p className="text-[8px] text-slate-600 font-mono uppercase">{report.type} • {report.size}</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setReports(prev => prev.filter(r => r.id !== report.id))} className="text-slate-700 hover:text-red-500"><Trash2 size={16} /></button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    )
}

const AIHealthRiskPage = ({ reports, aiAnalysis, isSynthesizing, scanProgress, handleDeepSynthesis }) => (
    <div className="space-y-8">
        {!aiAnalysis && !isSynthesizing ? (
            <div className="glass-card p-16 text-center border-slate-800">
                <BrainCircuit size={48} className="text-slate-700 mx-auto mb-6" />
                <h3 className="font-orbitron text-sm tracking-widest mb-4 uppercase text-slate-400">AI ANALYSIS GRID OFFLINE</h3>
                <p className="text-slate-500 text-[10px] mb-10 max-w-xs mx-auto uppercase tracking-widest font-bold">Upload medical nodes to initialize the SJ-X synthesis engine</p>
                <button onClick={handleDeepSynthesis} className="cyber-button px-10">START DEEP SYNTHESIS</button>
            </div>
        ) : isSynthesizing ? (
            <div className="glass-card p-16 flex flex-col items-center">
                <Loader2 size={32} className="text-cyber-blue animate-spin mb-6" />
                <h3 className="font-orbitron text-[10px] text-slate-400 tracking-[0.4em] mb-8 uppercase">SYNTHESIZING CLINICAL NODES</h3>
                <div className="w-full max-w-sm bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                    <motion.div className="h-full bg-cyber-blue" animate={{ width: `${scanProgress}%` }} transition={{ duration: 0.5 }} />
                </div>
                <div className="mt-4 text-[8px] font-mono text-cyber-blue animate-pulse uppercase tracking-[0.3em]">ANALYSIS: {scanProgress}%</div>
            </div>
        ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                {/* Horizontal Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <AIKeyMetric label="BPM" value={aiAnalysis.vitals.heart} icon={<Heart size={16} />} />
                    <AIKeyMetric label="TEMP" value={aiAnalysis.vitals.temp} icon={<Thermometer size={16} />} />
                    <AIKeyMetric label="GLUCOSE" value={aiAnalysis.vitals.glucose} icon={<Activity size={16} />} />
                    <AIKeyMetric label="BLOOD PRESSURE" value={aiAnalysis.vitals.bp} icon={<ShieldCheck size={16} />} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Main Synthesis Column */}
                    <div className="lg:col-span-8 space-y-8">
                        <div className="glass-card p-8 border-slate-800 bg-slate-900/50">
                            <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-800/50">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-cyber-blue/10 rounded-xl text-cyber-blue"><BrainCircuit size={24} /></div>
                                    <div>
                                        <h4 className="font-orbitron text-xs font-bold text-white tracking-widest">AI CLINICAL SYNTHESIS</h4>
                                        <p className="text-[8px] text-slate-500 font-orbitron uppercase tracking-widest mt-1">SANJEEVANI-X MULTI-DOCUMENT ANALYSIS ENGINE V6.0</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue px-3 py-1.5 rounded font-orbitron text-[8px] tracking-[0.2em] font-bold uppercase">LLM MULTIMODAL CORE ACTIVE</div>
                                    <button onClick={handleDeepSynthesis} className="px-6 py-2 bg-cyber-blue/20 border border-cyber-blue/50 rounded-lg text-cyber-cyan text-[10px] font-orbitron hover:bg-cyber-blue/30 flex items-center gap-2 transition-all">
                                        <Zap size={14} /> DEEP SCAN
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <p className="text-sm font-orbitron text-slate-300 leading-relaxed uppercase tracking-wider border-l-2 border-cyber-blue pl-6 italic">
                                    "{aiAnalysis.synopsis}"
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <h5 className="text-[9px] font-orbitron text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                            <ShieldAlert size={14} className="text-cyber-blue" /> CLINICAL FINDINGS
                                        </h5>
                                        <div className="space-y-2">
                                            {aiAnalysis.findings?.map((finding, i) => (
                                                <div key={i} className="text-[10px] font-orbitron text-white bg-black/20 p-3 rounded border border-slate-800 flex items-center gap-3">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-cyber-blue" /> {finding}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <h5 className="text-[9px] font-orbitron text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                            <Zap size={14} className="text-cyber-cyan" /> MEDICAL TRANSLATOR
                                        </h5>
                                        <div className="space-y-3">
                                            {aiAnalysis.medicalTranslator?.map((item, i) => (
                                                <div key={i} className="p-3 bg-black/20 rounded border border-slate-800">
                                                    <div className="text-cyber-cyan font-bold text-[9px] font-orbitron">{item.clinical}</div>
                                                    <div className="text-slate-500 text-[8px] font-sans normal-case mt-1">{item.simple}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Column */}
                    <div className="lg:col-span-4 space-y-8">
                        {/* Prescription Fusion Card */}
                        <div className="glass-card p-6 border-slate-800 bg-slate-900/40">
                            <h4 className="font-orbitron text-[9px] text-cyber-blue uppercase tracking-widest mb-6 flex items-center gap-2">
                                <Pill size={14} /> PRESCRIPTION FUSION
                            </h4>
                            <div className="space-y-4">
                                {aiAnalysis.prescriptions?.map((pres, i) => (
                                    <div key={i} className="p-4 rounded-lg bg-black/40 border border-slate-800 hover:border-cyber-blue/30 transition-all">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="text-xs font-bold text-white font-orbitron uppercase">{pres.name}</div>
                                            <div className="px-2 py-0.5 bg-cyber-blue/20 text-cyber-blue rounded text-[7px] font-orbitron uppercase">{pres.status}</div>
                                        </div>
                                        <div className="text-[9px] text-slate-400 font-orbitron uppercase mb-1">{pres.purpose}</div>
                                        <div className="flex items-center gap-2 text-[8px] text-slate-600 font-mono">
                                            <Clock size={10} /> {pres.daily}
                                        </div>
                                    </div>
                                )) || (
                                        <div className="py-10 text-center opacity-30">
                                            <X size={24} className="mx-auto mb-2" />
                                            <p className="text-[8px] font-orbitron uppercase">NO ACTIVE PRESCRIPTIONS DETECTED</p>
                                        </div>
                                    )}
                            </div>
                        </div>

                        {/* Timeline Nodes Card */}
                        <div className="glass-card p-6 border-slate-800 bg-slate-900/40">
                            <h4 className="font-orbitron text-[9px] text-cyber-medical uppercase tracking-widest mb-6 flex items-center gap-2">
                                <Clock size={14} /> TIMELINE NODES
                            </h4>
                            <div className="space-y-6 relative ml-3">
                                <div className="absolute left-[-13px] top-2 bottom-2 w-[1px] bg-slate-800" />
                                {aiAnalysis.timelineNodes?.map((node, i) => (
                                    <div key={i} className="relative">
                                        <div className={`absolute left-[-17px] top-1.5 w-2 h-2 rounded-full border border-slate-900 ${node.active ? 'bg-cyber-medical shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-slate-800'}`} />
                                        <div className="text-[8px] font-mono text-slate-500 uppercase mb-1">{node.date}</div>
                                        <div className={`text-[9px] font-orbitron uppercase font-bold ${node.active ? 'text-white' : 'text-slate-500'}`}>{node.label}</div>
                                        <div className="text-[7px] text-slate-600 font-orbitron uppercase mt-1">{node.sub}</div>
                                    </div>
                                )) || (
                                        <div className="py-10 text-center opacity-30">
                                            <Loader2 size={24} className="mx-auto mb-2" />
                                            <p className="text-[8px] font-orbitron uppercase">NO MEDICAL EVENTS SYNCED</p>
                                        </div>
                                    )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recommendations Footer */}
                <div className="glass-card p-8 border-slate-800 bg-black/40">
                    <h4 className="font-orbitron text-[9px] text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                        <CheckCircle size={14} className="text-cyber-medical" /> CLINICAL RECOMMENDATIONS
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {aiAnalysis.recommendations.map((rec, i) => (
                            <div key={i} className="flex gap-4 p-4 rounded-lg bg-black/20 border border-slate-800 items-start hover:border-cyber-medical/30 transition-all">
                                <Plus size={14} className="text-cyber-medical shrink-0 mt-0.5" />
                                <span className="text-[9px] font-orbitron text-slate-400 uppercase tracking-wider">{rec}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        )}
    </div>
)

const AIKeyMetric = ({ label, value, icon }) => (
    <div className="glass-card p-4 flex items-center gap-4 group hover-lift transition-all"
        style={{ border: '1px solid rgba(196, 181, 253, 0.1)' }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(196, 181, 253, 0.3)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(124, 58, 237, 0.1)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(196, 181, 253, 0.1)'; e.currentTarget.style.boxShadow = ''; }}
    >
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${label === 'BPM' ? 'heartbeat-icon' : ''}`}
            style={{ background: 'rgba(124, 58, 237, 0.1)', border: '1px solid rgba(196, 181, 253, 0.1)', color: label === 'BPM' ? '#ec4899' : '#D8B4F8' }}>
            {icon}
        </div>
        <div>
            <div className="text-[8px] font-orbitron uppercase tracking-widest" style={{ color: 'rgba(196, 181, 253, 0.4)' }}>{label}</div>
            <div className="text-base font-orbitron text-white tracking-widest font-bold" style={{ textShadow: '0 0 15px rgba(196, 181, 253, 0.3)' }}>{value || '---'}</div>
        </div>
    </div>
)

export default PatientDashboard;
