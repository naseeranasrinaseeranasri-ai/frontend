"use client";
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LogIn, Lock, User as UserIcon, ArrowRight, Loader2, Briefcase, User } from 'lucide-react';
import { useForm } from 'react-hook-form';
import AuthService from '@/services/AuthService';

export default function Login() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [demoRole, setDemoRole] = useState<'job_seeker' | 'hr'>('job_seeker');
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);
    const router = useRouter();

    useEffect(() => { setMounted(true); }, []);

    const onSubmit = async (data: Record<string, string>) => {
        setLoading(true);
        try {
            const result = await AuthService.login(data);
            if (result.role === 'hr') {
                router.push('/recruiter');
            } else {
                router.push('/profile');
            }
        } catch (error) {
            console.error(error);
            alert('Invalid credentials. For demo, try your registered accounts.');
        } finally {
            setLoading(false);
        }
    };

    if (!mounted) return null;

    const isHr = demoRole === 'hr';
    const accentColor = isHr ? 'var(--success)' : 'var(--primary)';
    const accentGlow = isHr ? 'var(--success-glow)' : 'var(--primary-glow)';
    const accentSoft = isHr ? 'var(--success-soft)' : 'var(--primary-soft)';

    return (
        <>
            <Navbar />

            {/* Background */}
            <div style={{
                position: 'fixed', inset: 0, zIndex: 0,
                background: isHr
                    ? 'radial-gradient(ellipse 700px 500px at 50% 50%, rgba(0,212,161,0.09) 0%, transparent 70%)'
                    : 'radial-gradient(ellipse 700px 500px at 50% 50%, rgba(79,125,255,0.10) 0%, transparent 70%)',
                transition: 'background 0.5s ease',
                pointerEvents: 'none',
            }} />

            <div style={{
                minHeight: '100vh', display: 'flex',
                justifyContent: 'center', alignItems: 'center',
                padding: '100px 24px 60px', position: 'relative', zIndex: 10,
            }}>
                <motion.div
                    className="glass-card"
                    style={{
                        padding: '52px 48px',
                        width: '100%', maxWidth: '460px',
                        borderColor: isHr ? 'rgba(0,212,161,0.22)' : 'rgba(79,125,255,0.22)',
                        boxShadow: `0 0 60px ${accentGlow}, var(--shadow-elevated)`,
                        transition: 'border-color 0.5s, box-shadow 0.5s',
                    }}
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Header */}
                    <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                        <motion.div
                            animate={{ boxShadow: `0 0 30px ${accentGlow}` }}
                            transition={{ duration: 0.5 }}
                            style={{
                                width: '72px', height: '72px',
                                background: accentSoft,
                                borderRadius: '22px',
                                display: 'flex', justifyContent: 'center', alignItems: 'center',
                                margin: '0 auto 22px',
                                border: `1px solid ${isHr ? 'rgba(0,212,161,0.25)' : 'rgba(79,125,255,0.25)'}`,
                            }}
                        >
                            <LogIn color={accentColor} size={32} />
                        </motion.div>

                        <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px', letterSpacing: '-0.03em' }}>
                            Security Portal
                        </h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                            Authenticating for{' '}
                            <span style={{ color: accentColor, fontWeight: '600' }}>
                                {isHr ? 'Recruiter Access' : 'Candidate Suite'}
                            </span>
                        </p>
                    </div>

                    {/* Role Switcher */}
                    <div style={{
                        display: 'flex', gap: '8px', marginBottom: '32px',
                        background: 'rgba(255,255,255,0.03)',
                        padding: '6px', borderRadius: '14px',
                        border: '1px solid var(--border-subtle)',
                    }}>
                        {[
                            { value: 'job_seeker' as const, label: 'Job Seeker', Icon: User },
                            { value: 'hr' as const, label: 'Recruiter', Icon: Briefcase },
                        ].map(({ value, label, Icon }) => {
                            const active = demoRole === value;
                            const bg = active
                                ? (value === 'hr'
                                    ? 'linear-gradient(135deg, var(--success) 0%, #00a882 100%)'
                                    : 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)')
                                : 'transparent';
                            return (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => setDemoRole(value)}
                                    style={{
                                        flex: 1, padding: '11px 8px',
                                        borderRadius: '10px', fontSize: '13px', fontWeight: '700',
                                        background: bg,
                                        color: active ? 'white' : 'var(--text-muted)',
                                        border: 'none', transition: 'all 0.3s ease',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        gap: '6px', cursor: 'pointer',
                                        boxShadow: active
                                            ? `0 0 20px ${value === 'hr' ? 'var(--success-glow)' : 'var(--primary-glow)'}`
                                            : 'none',
                                        fontFamily: 'var(--font-sans)',
                                    }}
                                >
                                    <Icon size={14} /> {label.toUpperCase()}
                                </button>
                            );
                        })}
                    </div>

                    {/* Form */}
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '18px' }} onSubmit={handleSubmit(onSubmit)}>
                        <div style={{ position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }}>
                                <UserIcon size={17} />
                            </span>
                            <input
                                type="text"
                                placeholder="Username"
                                {...register('username', { required: true })}
                                style={{ paddingLeft: '48px' }}
                                required
                            />
                        </div>

                        <div style={{ position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }}>
                                <Lock size={17} />
                            </span>
                            <input
                                type="password"
                                placeholder="Password"
                                {...register('password', { required: true })}
                                style={{ paddingLeft: '48px' }}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                height: '54px', fontSize: '15px', fontWeight: '700',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                                border: 'none', borderRadius: '12px', cursor: loading ? 'not-allowed' : 'pointer',
                                fontFamily: 'var(--font-sans)',
                                opacity: loading ? 0.7 : 1,
                                marginTop: '4px',
                                background: isHr
                                    ? 'linear-gradient(135deg, var(--success) 0%, #00a882 100%)'
                                    : 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
                                color: 'white',
                                boxShadow: `0 0 24px ${accentGlow}`,
                                transition: 'all 0.3s ease',
                            }}
                            onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
                        >
                            {loading
                                ? <Loader2 className="animate-spin" size={20} />
                                : <><span>Sign In</span><ArrowRight size={18} /></>
                            }
                        </button>
                    </form>

                    <p style={{ marginTop: '28px', textAlign: 'center', fontSize: '14px', color: 'var(--text-muted)' }}>
                        No account?{' '}
                        <a href="/register" style={{ color: accentColor, fontWeight: '700', textDecoration: 'none' }}>
                            Register now
                        </a>
                    </p>
                </motion.div>
            </div>
        </>
    );
}
