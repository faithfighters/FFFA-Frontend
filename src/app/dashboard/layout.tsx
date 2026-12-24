'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import styles from './DashboardLayout.module.css';

import { Video, User, LogOut, ChevronDown, ArrowLeft, Calendar, Menu, HeartHandshake, PlayCircle, Users, Mail } from 'lucide-react';
import NotificationBell from '@/components/shared/NotificationBell';
import { haptics } from '@/lib/haptics';

const navItems = [
    { label: 'My Requests', href: '/dashboard/requests', icon: <HeartHandshake size={20} /> },
    { label: 'Submit Video', href: '/dashboard/submit', icon: <Video size={20} /> },
    { label: 'Testimonial Videos', href: '/dashboard/testimonials', icon: <PlayCircle size={20} /> },
    { label: 'Events', href: '/dashboard/events', icon: <Calendar size={20} /> },
];

const bottomNavItems = [...navItems.slice(0, 2), navItems[3], { label: 'Profile', href: '/dashboard/profile', icon: <User size={20} /> }];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { user, isLoading: loading, logout, isAdmin } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const userMenuRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
                setUserMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (!loading && !user) router.replace('/login');
    }, [user, loading, router]);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    if (loading) {
        return (
            <div className={styles.adminContainer} style={{ alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>Loading…</p>
            </div>
        );
    }

    if (!user) return null;

    const sidebarNavItems = isAdmin
        ? [
            ...navItems,
            { label: 'Volunteers', href: '/dashboard/admin/volunteers', icon: <Users size={20} /> },
            { label: 'Contact Messages', href: '/dashboard/admin/messages', icon: <Mail size={20} /> },
        ]
        : navItems;

    return (
        <div className={styles.adminContainer}>
            <div
                className={`${styles.mobileOverlay} ${mobileOpen ? styles.overlayVisible : ''}`}
                onClick={() => setMobileOpen(false)}
            />

            <aside className={`${styles.sidebar} ${mobileOpen ? styles.sidebarOpen : ''}`}>
                <div className={styles.sidebarHeader}>
                    <div className={styles.logoBadge}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/FFFA_logo_Horizontal.svg" alt="Faith Fighters logo" style={{ height: '32px', width: 'auto', objectFit: 'contain' }} />
                    </div>
                    <a href="/" className={styles.backLink}>
                        <ArrowLeft size={12} /> Back to site
                    </a>
                </div>

                <nav className={styles.sidebarNav}>
                    {sidebarNavItems.map((item) => {
                        const isActive = pathname === item.href ||
                            (item.href !== '/dashboard' && pathname.startsWith(item.href));
                        return (
                            <a
                                key={item.href}
                                href={item.href}
                                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    router.push(item.href);
                                }}
                            >
                                <span className={styles.navIcon}>{item.icon}</span>
                                <span className={styles.navLabel}>{item.label}</span>
                            </a>
                        );
                    })}
                </nav>

                <div className={styles.sidebarFooter} />
            </aside>

            <div className={styles.mainContent}>
                <header className={styles.topbar}>
                    <Link href="/" className={styles.headerLeft}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/FFFA_logo_Horizontal.svg" alt="Faith Fighters logo" className={styles.headerLogo} />
                    </Link>

                    <div className={styles.topbarRight}>
                        <NotificationBell />

                        {/* Profile Wrapper - only visible on desktop screen */}
                        <div className={styles.userProfileWrapper} ref={userMenuRef}>
                            <div 
                                className={styles.userProfile}
                                onClick={() => setUserMenuOpen(!userMenuOpen)}
                            >
                                <div className={styles.userAvatar}>
                                    {user.image ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={user.image} alt={user.name || 'User'} />
                                    ) : (
                                        <div className={styles.userAvatarFallback}>
                                            {(user.name || 'U').charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                </div>
                                <div className={styles.userInfoContainer}>
                                    <span className={styles.userName}>{user.name || 'User'}</span>
                                </div>
                                <ChevronDown size={14} className={styles.userDropdownChevron} />
                            </div>

                            {userMenuOpen && (
                                <div className={styles.userMenu}>
                                    <button 
                                        className={styles.userMenuItem}
                                        onClick={() => { setUserMenuOpen(false); router.push('/dashboard/profile'); }}
                                    >
                                        <User size={14} /> Profile Settings
                                    </button>
                                    <div className={styles.userMenuDivider} />
                                    <button 
                                        className={`${styles.userMenuItem} ${styles.userMenuItemDanger}`}
                                        onClick={() => { setUserMenuOpen(false); logout(); }}
                                    >
                                        <LogOut size={14} /> Sign Out
                                    </button>
                                </div>
                            )}
                        </div>

                        <button
                            className={styles.menuToggle}
                            onClick={() => { haptics.menu(); setMobileOpen(!mobileOpen); }}
                            aria-label="Toggle menu"
                        >
                            <Menu size={22} />
                        </button>
                    </div>
                </header>

                <main className={styles.contentWrapper}>
                    {children}
                </main>
            </div>

            {/* Mobile Bottom Navigation */}
            <nav className={styles.bottomNav}>
                {bottomNavItems.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(item.href);
                    return (
                        <a
                            key={item.label}
                            href={item.href}
                            className={`${styles.bottomNavItem} ${isActive ? styles.bottomNavActive : ''}`}
                            onClick={(e) => {
                                e.preventDefault();
                                haptics.select();
                                router.push(item.href);
                            }}
                            aria-label={item.label}
                        >
                            <span className={styles.bottomNavIcon}>{item.icon}</span>
                            <span className={styles.bottomNavLabel}>{item.label}</span>
                        </a>
                    );
                })}
            </nav>
        </div>
    );
}
