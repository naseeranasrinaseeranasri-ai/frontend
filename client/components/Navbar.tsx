"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { User, LogOut, Zap } from 'lucide-react';

export default function Navbar() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [role, setRole] = useState<string | null>(null);
    const [scrolled, setScrolled] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const checkLogin = () => {
            const token = localStorage.getItem('access_token');
            setIsLoggedIn(!!token);
            setRole(localStorage.getItem('user_role'));
        };

        checkLogin();
        window.addEventListener('storage', checkLogin);
        window.addEventListener('login-update', checkLogin);

        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('storage', checkLogin);
            window.removeEventListener('login-update', checkLogin);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        setIsLoggedIn(false);
        router.push('/');
        router.refresh();
    };

    const isActive = (href: string) => pathname === href;

    const navLinkStyle = (href: string): React.CSSProperties => ({
        color: isActive(href) ? 'var(--primary-light)' : 'var(--text-secondary)',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: '500',
        padding: '6px 14px',
        borderRadius: '8px',
        background: isActive(href) ? 'var(--primary-soft)' : 'transparent',
        border: isActive(href) ? '1px solid rgba(79,125,255,0.2)' : '1px solid transparent',
        transition: 'all 0.2s ease',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
    });

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 64px',
            height: '68px',
            position: 'fixed',
            top: 0,
            width: '100%',
            zIndex: 1000,
            background: scrolled
                ? 'rgba(4, 6, 15, 0.92)'
                : 'rgba(4, 6, 15, 0.60)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            borderBottom: scrolled
                ? '1px solid rgba(79, 125, 255, 0.18)'
                : '1px solid rgba(255,255,255,0.05)',
            transition: 'all 0.3s ease',
            boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.5)' : 'none',
        }}>
            {/* Logo */}
            <Link href="/" style={{ textDecoration: 'none' }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontFamily: 'var(--font-display)',
                    fontSize: '22px',
                    fontWeight: '800',
                    letterSpacing: '-0.03em',
                }}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 16px var(--primary-glow)',
                        animation: 'pulseGlow 3s ease-in-out infinite',
                    }}>
                        <Zap size={18} color="white" fill="white" />
                    </div>
                    <span style={{
                        background: 'linear-gradient(135deg, #eef2ff 30%, var(--primary-light) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}>
                        Autohire
                    </span>
                </div>
            </Link>

            {/* Nav links */}
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Link href="/" style={navLinkStyle('/')}>Home</Link>
                <Link href="/jobs" style={navLinkStyle('/jobs')}>Job Market</Link>

                {isLoggedIn ? (
                    <>
                        <Link
                            href={role === 'hr' ? '/recruiter' : '/profile'}
                            style={navLinkStyle(role === 'hr' ? '/recruiter' : '/profile')}
                        >
                            <User size={15} />
                            {role === 'hr' ? 'Dashboard' : 'Profile'}
                        </Link>

                        <button
                            onClick={handleLogout}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '8px 16px',
                                background: 'rgba(255, 77, 109, 0.08)',
                                border: '1px solid rgba(255, 77, 109, 0.20)',
                                color: '#ff7a96',
                                borderRadius: '10px',
                                fontSize: '14px',
                                fontWeight: '500',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                fontFamily: 'var(--font-sans)',
                                marginLeft: '8px',
                            }}
                            onMouseEnter={e => {
                                (e.currentTarget as HTMLElement).style.background = 'rgba(255,77,109,0.15)';
                                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,77,109,0.40)';
                                (e.currentTarget as HTMLElement).style.color = '#ff4d6d';
                            }}
                            onMouseLeave={e => {
                                (e.currentTarget as HTMLElement).style.background = 'rgba(255,77,109,0.08)';
                                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,77,109,0.20)';
                                (e.currentTarget as HTMLElement).style.color = '#ff7a96';
                            }}
                        >
                            <LogOut size={15} /> Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link href="/login" style={navLinkStyle('/login')}>Login</Link>
                        <Link
                            href="/register"
                            style={{
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '9px 22px',
                                background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
                                color: 'white',
                                borderRadius: '10px',
                                fontSize: '14px',
                                fontWeight: '600',
                                marginLeft: '8px',
                                boxShadow: '0 0 20px var(--primary-glow)',
                                transition: 'all 0.25s ease',
                                border: '1px solid rgba(255,255,255,0.1)',
                            }}
                            onMouseEnter={e => {
                                (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
                                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 35px var(--primary-glow)';
                            }}
                            onMouseLeave={e => {
                                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px var(--primary-glow)';
                            }}
                        >
                            Get Started
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}
