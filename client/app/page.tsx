"use client";
import { useState, useRef, useEffect } from 'react';
import {
  Upload, FileText, CheckCircle, Loader2, AlertCircle,
  Sparkles, Code, Briefcase, GraduationCap, ArrowRight,
  Shield, Zap, Brain, ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import { api } from '@/services/api';
import { useRouter } from 'next/navigation';

/* ── Animated stat counter ── */
function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

/* ── Floating particle ── */
function Particle({ style }: { style: React.CSSProperties }) {
  return (
    <div style={{
      position: 'absolute',
      width: '4px',
      height: '4px',
      borderRadius: '50%',
      background: 'var(--primary)',
      opacity: 0.6,
      ...style,
    }} />
  );
}

export default function Home() {
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'' | 'success' | 'error'>('');
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [mousePos, setMousePos] = useState({ x: '50%', y: '50%' });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRef(useRouter());

  // Glow mesh follows cursor
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100 + '%';
      const y = (e.clientY / window.innerHeight) * 100 + '%';
      document.documentElement.style.setProperty('--x', x);
      document.documentElement.style.setProperty('--y', y);
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  const processFile = async (file: File) => {
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file.');
      return;
    }
    setIsUploading(true);
    setError(null);
    setUploadStatus('');
    setAnalysisResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = localStorage.getItem('access_token');
      const endpoint = token ? '/resume/upload/' : '/resume/guest-upload/';
      const res = await api.upload(endpoint, formData);
      if (res.ok) {
        const data = await res.json();
        setUploadStatus('success');
        if (!token) {
          setAnalysisResult(data);
        } else {
          setTimeout(() => router.current.push('/profile'), 1500);
        }
      } else {
        let errorMsg = 'Upload failed. Please try again.';
        try {
          const data = await res.json();
          errorMsg = data.error || errorMsg;
        } catch {
          errorMsg = `Server Error (${res.status}): The backend encountered an issue.`;
        }
        setError(errorMsg);
        setUploadStatus('error');
      }
    } catch {
      setError('Network error. Is the backend server running?');
      setUploadStatus('error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const onDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = () => setIsDragging(false);
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const stats = [
    { value: 50000, suffix: '+', label: 'Resumes Analyzed' },
    { value: 98, suffix: '%', label: 'Match Accuracy' },
    { value: 3, suffix: 's', label: 'Avg. Scan Time' },
    { value: 12000, suffix: '+', label: 'Jobs Matched' },
  ];

  const features = [
    { icon: Brain, color: 'var(--primary)', bg: 'var(--primary-soft)', title: 'AI Extraction', desc: 'Gemini 1.5 Flash maps every skill, role, and achievement from your CV automatically.' },
    { icon: Zap, color: 'var(--accent)', bg: 'var(--accent-soft)', title: 'Instant Matching', desc: 'Real-time job fit scoring against thousands of live openings across industries.' },
    { icon: Shield, color: 'var(--success)', bg: 'var(--success-soft)', title: 'Private & Secure', desc: 'End-to-end encrypted uploads. Your data is never shared without your consent.' },
  ];

  return (
    <>
      <Navbar />

      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Cursor glow mesh */}
      <div className="glow-mesh" />

      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '100px 24px 80px',
        position: 'relative',
        zIndex: 10,
      }}>
        <AnimatePresence mode="wait">
          {!analysisResult ? (
            <motion.div
              key="hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              style={{ width: '100%', maxWidth: '1100px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              {/* ── Hero Section ── */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="badge badge-primary animate-fade-up"
                style={{ marginTop: '32px', marginBottom: '28px', fontSize: '12px' }}
              >
                <Sparkles size={13} className="animate-bounce" />
                Powered by Gemini 1.5 Flash AI
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                style={{
                  fontSize: 'clamp(42px, 6vw, 80px)',
                  textAlign: 'center',
                  marginBottom: '20px',
                  lineHeight: 1.1,
                  maxWidth: '800px',
                }}
              >
                Smart AI Resume{' '}
                <span className="gradient-text">Screening</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{
                  fontSize: 'clamp(16px, 2vw, 20px)',
                  color: 'var(--text-secondary)',
                  maxWidth: '620px',
                  textAlign: 'center',
                  marginBottom: '64px',
                  lineHeight: 1.7,
                }}
              >
                Upload your resume and let our AI handle the matching, polishing, and interview
                preparation.{' '}
                <span style={{ color: 'var(--primary-light)', fontWeight: '600' }}>100% automated, 100% efficient.</span>
              </motion.p>

              {/* ── Upload Zone ── */}
              <motion.div
                className="glass-card"
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.015, y: -4 }}
                style={{
                  width: '100%',
                  maxWidth: '580px',
                  padding: '60px 48px',
                  cursor: 'pointer',
                  border: isDragging
                    ? '2px dashed var(--primary)'
                    : '2px dashed rgba(79, 125, 255, 0.25)',
                  background: isDragging
                    ? 'rgba(79, 125, 255, 0.08)'
                    : 'var(--bg-card)',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: isDragging
                    ? '0 0 50px var(--primary-glow), inset 0 0 40px rgba(79,125,255,0.05)'
                    : 'var(--shadow-card)',
                }}
              >
                {/* Corner accents */}
                {[
                  { top: 0, left: 0, borderTop: '2px solid var(--primary)', borderLeft: '2px solid var(--primary)', borderRight: 'none', borderBottom: 'none' },
                  { top: 0, right: 0, borderTop: '2px solid var(--primary)', borderRight: '2px solid var(--primary)', borderLeft: 'none', borderBottom: 'none' },
                  { bottom: 0, left: 0, borderBottom: '2px solid var(--primary)', borderLeft: '2px solid var(--primary)', borderRight: 'none', borderTop: 'none' },
                  { bottom: 0, right: 0, borderBottom: '2px solid var(--primary)', borderRight: '2px solid var(--primary)', borderLeft: 'none', borderTop: 'none' },
                ].map((s, i) => (
                  <div key={i} style={{
                    position: 'absolute', width: '20px', height: '20px',
                    opacity: isDragging ? 1 : 0.4,
                    transition: 'opacity 0.3s',
                    ...s,
                  }} />
                ))}

                <AnimatePresence mode="wait">
                  {!isUploading ? (
                    <motion.div
                      key="prompt"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
                    >
                      {/* Icon */}
                      <motion.div
                        className={isDragging ? 'animate-bounce' : 'animate-float'}
                        style={{
                          width: '88px', height: '88px',
                          borderRadius: '28px',
                          background: isDragging ? 'var(--primary-soft)' : 'rgba(255,255,255,0.03)',
                          display: 'flex', justifyContent: 'center', alignItems: 'center',
                          marginBottom: '28px',
                          border: `1px solid ${isDragging ? 'var(--primary)' : 'var(--border-subtle)'}`,
                          boxShadow: isDragging ? '0 0 30px var(--primary-glow)' : 'none',
                          transition: 'all 0.3s ease',
                        }}
                      >
                        {isDragging
                          ? <FileText color="var(--primary)" size={36} />
                          : <Upload color="var(--primary-light)" size={34} />
                        }
                      </motion.div>

                      <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '10px', color: 'var(--text-primary)' }}>
                        {isDragging ? '✦ Drop it right here' : 'Select Your Resume'}
                      </h3>
                      <p style={{ color: 'var(--text-muted)', marginBottom: '28px', fontSize: '14px', lineHeight: 1.6 }}>
                        Drag & drop your PDF or click to browse
                      </p>

                      {/* Error */}
                      {error && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          style={{
                            color: 'var(--danger)',
                            fontSize: '13px',
                            marginBottom: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            background: 'var(--danger-soft)',
                            padding: '10px 18px',
                            borderRadius: '10px',
                            border: '1px solid rgba(255,77,109,0.2)',
                          }}
                        >
                          <AlertCircle size={15} /> {error}
                        </motion.div>
                      )}

                      {/* Upload status */}
                      {uploadStatus === 'success' && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '8px',
                            color: 'var(--success)', fontSize: '14px',
                            background: 'var(--success-soft)',
                            padding: '10px 20px', borderRadius: '10px',
                            border: '1px solid rgba(0,212,161,0.2)',
                          }}
                        >
                          <CheckCircle size={16} /> Upload successful! Redirecting…
                        </motion.div>
                      )}

                      <input
                        type="file"
                        ref={fileInputRef}
                        accept=".pdf"
                        style={{ display: 'none' }}
                        onChange={handleFileUpload}
                      />

                      <div style={{
                        display: 'flex', gap: '8px', fontSize: '11px',
                        color: 'var(--text-muted)', fontWeight: '500', marginTop: '8px',
                        letterSpacing: '0.04em',
                      }}>
                        <span>PDF only</span><span>•</span><span>Max 10MB</span><span>•</span><span>Instant analysis</span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
                    >
                      {/* Spinning loader with rings */}
                      <div style={{ position: 'relative', marginBottom: '36px', width: '80px', height: '80px' }}>
                        {/* Outer ring */}
                        <div style={{
                          position: 'absolute', inset: 0,
                          borderRadius: '50%',
                          border: '2px solid rgba(79,125,255,0.15)',
                          borderTopColor: 'var(--primary)',
                          animation: 'spin 1.2s linear infinite',
                        }} />
                        {/* Middle ring */}
                        <div style={{
                          position: 'absolute', inset: '10px',
                          borderRadius: '50%',
                          border: '2px solid rgba(79,125,255,0.1)',
                          borderBottomColor: 'var(--accent)',
                          animation: 'spin 0.9s linear infinite reverse',
                        }} />
                        {/* Center */}
                        <div style={{
                          position: 'absolute', inset: '22px',
                          borderRadius: '50%',
                          background: 'var(--primary-soft)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '10px', fontWeight: '800', color: 'var(--primary-light)',
                          letterSpacing: '0.05em',
                        }}>AI</div>
                      </div>

                      <h3 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '12px' }}>
                        Deep Extraction in Progress
                      </h3>

                      {/* Animated dots */}
                      <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
                        {[0, 1, 2].map(i => (
                          <div key={i} style={{
                            width: '6px', height: '6px', borderRadius: '50%',
                            background: 'var(--primary)',
                            animation: `blink 1.2s ease-in-out ${i * 0.2}s infinite`,
                          }} />
                        ))}
                      </div>

                      <p style={{ color: 'var(--text-muted)', fontSize: '14px', maxWidth: '280px', lineHeight: 1.6 }}>
                        Our AI is mapping your skills, experience, and achievements
                      </p>

                      {/* Progress bar */}
                      <div style={{
                        marginTop: '24px', width: '200px', height: '3px',
                        background: 'rgba(79,125,255,0.15)', borderRadius: '999px', overflow: 'hidden',
                      }}>
                        <div style={{
                          height: '100%', width: '60%',
                          background: 'linear-gradient(90deg, var(--primary), var(--accent))',
                          borderRadius: '999px',
                          animation: 'shimmer 1.4s ease-in-out infinite',
                        }} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* ── Stats Row ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                style={{
                  display: 'flex', gap: '16px', marginTop: '64px',
                  flexWrap: 'wrap', justifyContent: 'center',
                }}
              >
                {stats.map((s, i) => (
                  <div key={i} className="stat-card animate-fade-up" style={{ minWidth: '140px', animationDelay: `${0.5 + i * 0.1}s` }}>
                    <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--primary-light)', fontFamily: 'var(--font-display)', marginBottom: '6px' }}>
                      <AnimatedNumber target={s.value} suffix={s.suffix} />
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '500', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{s.label}</div>
                  </div>
                ))}
              </motion.div>

              {/* ── Features Row ── */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                style={{
                  display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '20px', marginTop: '64px', width: '100%', maxWidth: '1000px',
                }}
              >
                {features.map(({ icon: Icon, color, bg, title, desc }, i) => (
                  <motion.div
                    key={i}
                    className="glass-card"
                    whileHover={{ y: -6, scale: 1.02 }}
                    style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px', animationDelay: `${0.7 + i * 0.15}s` }}
                  >
                    <div style={{
                      width: '52px', height: '52px', borderRadius: '16px',
                      background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      border: `1px solid ${color}33`,
                    }}>
                      <Icon size={24} color={color} />
                    </div>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '16px', color: 'var(--text-primary)', marginBottom: '8px' }}>{title}</div>
                      <div style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{desc}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Footer strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                style={{
                  marginTop: '72px', display: 'flex', gap: '32px',
                  color: 'var(--text-muted)', fontSize: '13px', fontWeight: '500',
                  flexWrap: 'wrap', justifyContent: 'center',
                }}
              >
                {['Secure & Private', 'Instant AI Analysis', 'Gemini 1.5 Powered', 'Zero Data Sharing'].map((t, i) => (
                  <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ color: 'var(--success)', fontSize: '16px' }}>✓</span> {t}
                  </span>
                ))}
              </motion.div>
            </motion.div>

          ) : (
            /* ── Analysis Result ── */
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              style={{ width: '100%', maxWidth: '1060px', textAlign: 'left', paddingTop: '40px' }}
            >
              {/* Header */}
              <div style={{ textAlign: 'center', marginBottom: '56px' }}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '10px',
                    padding: '10px 24px', background: 'var(--success-soft)',
                    color: 'var(--success)', borderRadius: '999px',
                    marginBottom: '24px', border: '1px solid rgba(0,212,161,0.25)',
                    fontWeight: '700', fontSize: '14px',
                    boxShadow: '0 0 20px var(--success-glow)',
                  }}
                >
                  <CheckCircle size={18} /> Analysis Successful
                </motion.div>
                <h1 style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
                  Behold Your{' '}
                  <span className="gradient-text">AI Profile</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', marginTop: '12px', fontSize: '15px' }}>
                  This is a guest preview. Create an account to save and unlock full matching.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)', gap: '28px' }}>
                {/* Left card */}
                <div className="glass-card animate-fade-up" style={{ padding: '40px' }}>
                  <h2 style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '26px' }}>
                    <Sparkles color="var(--accent)" size={22} />
                    {analysisResult.full_name || 'Candidate Profile'}
                  </h2>
                  <div style={{ display: 'flex', gap: '16px', marginBottom: '36px', color: 'var(--text-muted)', fontSize: '13px', flexWrap: 'wrap' }}>
                    <span>{analysisResult.email}</span>
                    <span style={{ color: 'var(--border)' }}>•</span>
                    <span>{analysisResult.phone}</span>
                  </div>

                  {/* Summary */}
                  <div style={{ marginBottom: '36px' }}>
                    <h3 style={{
                      fontSize: '13px', fontWeight: '700', letterSpacing: '0.08em',
                      textTransform: 'uppercase', color: 'var(--primary-light)',
                      marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px',
                    }}>
                      <div style={{ width: '3px', height: '14px', background: 'var(--primary)', borderRadius: '2px' }} />
                      Professional Summary
                    </h3>
                    <p style={{ lineHeight: 1.7, color: 'var(--text-secondary)', fontSize: '14px' }}>{analysisResult.summary}</p>
                  </div>

                  {/* Experience */}
                  <div style={{ marginBottom: '36px' }}>
                    <h3 style={{
                      fontSize: '13px', fontWeight: '700', letterSpacing: '0.08em',
                      textTransform: 'uppercase', color: 'var(--accent)',
                      marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px',
                    }}>
                      <Briefcase size={14} color="var(--accent)" /> Experience
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {analysisResult.experience?.slice(0, 2).map((exp: any, i: number) => (
                        <div key={i} style={{
                          padding: '16px 20px', background: 'rgba(79,125,255,0.04)',
                          borderRadius: '12px', borderLeft: '3px solid var(--primary)',
                        }}>
                          <div style={{ fontWeight: '600', fontSize: '14px', color: 'var(--text-primary)', marginBottom: '4px' }}>{exp.title}</div>
                          <div style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '500' }}>{exp.company} · {exp.duration}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    className="btn-primary"
                    style={{ width: '100%', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '15px' }}
                    onClick={() => router.current.push('/register')}
                  >
                    Save Profile & Get Started <ArrowRight size={18} />
                  </button>
                </div>

                {/* Right column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {/* Skills */}
                  <div className="glass-card animate-fade-up delay-2" style={{ padding: '32px' }}>
                    <h3 style={{
                      fontSize: '13px', fontWeight: '700', letterSpacing: '0.08em',
                      textTransform: 'uppercase', color: 'var(--primary-light)',
                      marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px',
                    }}>
                      <Code size={14} /> Skills Found
                    </h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {analysisResult.skills?.map((skill: string) => (
                        <span key={skill} className="tag">{skill}</span>
                      ))}
                    </div>
                  </div>

                  {/* Education */}
                  <div className="glass-card animate-fade-up delay-3" style={{ padding: '32px' }}>
                    <h3 style={{
                      fontSize: '13px', fontWeight: '700', letterSpacing: '0.08em',
                      textTransform: 'uppercase', color: 'var(--success)',
                      marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px',
                    }}>
                      <GraduationCap size={14} /> Education
                    </h3>
                    {analysisResult.education?.map((edu: any, i: number) => (
                      <div key={i} style={{
                        marginBottom: '14px', paddingBottom: '14px',
                        borderBottom: i < analysisResult.education.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                      }}>
                        <div style={{ fontWeight: '600', fontSize: '14px', color: 'var(--text-primary)', marginBottom: '4px' }}>{edu.degree}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{edu.institution}, {edu.year}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
