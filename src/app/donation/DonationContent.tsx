'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import styles from './page.module.css';
import { haptics } from '@/lib/haptics';
import { useSiteContent } from '@/hooks/useSiteContent';
import { DONATION_DEFAULTS, DonationPageContent } from './donationDefaults';

const DESKTOP_HERO_IMAGES = [
  '/images/desktop1.png',
  '/images/desktop2.png',
  '/images/desktop3.png',
];

const MOBILE_HERO_IMAGES = [
  '/images/hands_bg_team.svg',
  '/images/america_hands_join.png',
  '/images/team_img.svg',
];

function PurchaseCelebrationModal({ content, onClose }: { content: DonationPageContent; onClose: () => void }) {
  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        boxSizing: 'border-box'
      }}
      onClick={onClose}
    >
      <div 
        onClick={e => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '480px',
          height: 'min(640px, 90vh)',
          borderRadius: '24px',
          overflow: 'hidden',
          backgroundImage: 'url(/images/vote_celebration.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '48px 24px 32px',
          boxShadow: '0 24px 60px rgba(0,0,0,0.8)',
          border: '1.5px solid rgba(255,255,255,0.08)',
          animation: 'vpm_slideUp 0.35s cubic-bezier(0.16,1,0.3,1)',
          boxSizing: 'border-box',
          color: '#ffffff'
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            border: '1.5px solid rgba(255,255,255,0.2)',
            background: 'rgba(15,23,42,0.6)',
            backdropFilter: 'blur(8px)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
            zIndex: 10
          }}
        >
          <X size={18} />
        </button>

        {/* Top Section */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', textAlign: 'center' }}>
          {/* Checkmark Circle Icon */}
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            border: '3px solid #ff7b5a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
            background: 'rgba(255, 123, 90, 0.1)',
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff7b5a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h2 style={{ fontSize: '28px', fontWeight: 800, margin: '0 0 10px', color: '#ffffff', letterSpacing: '-0.5px' }}>
            {content.modalTitle}
          </h2>

          <p style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 12px', color: 'rgba(255,255,255,0.9)' }}>
            {content.modalSubtitle}
          </p>

          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', margin: 0, lineHeight: 1.5, padding: '0 12px' }}>
            {content.modalBody}
          </p>
        </div>

        {/* Bottom Section */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '16px', zIndex: 10 }}>
          {/* Supporting Card */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '16px 20px',
            borderRadius: '16px',
            background: 'rgba(15, 13, 23, 0.65)',
            backdropFilter: 'blur(12px)',
            border: '1.5px solid rgba(255, 255, 255, 0.08)',
            width: '100%',
            boxSizing: 'border-box',
          }}>
            {/* Heart Icon Circle */}
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #ff7b5a, #e7421b)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(231, 66, 27, 0.3)',
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', textAlign: 'left' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#ffffff' }}>
                {content.modalCardTitle}
              </span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.3 }}>
                {content.modalCardSubtitle}
              </span>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={onClose}
            style={{
              width: '100%',
              padding: '14px 20px',
              borderRadius: '50px',
              background: 'linear-gradient(135deg, #F8C38F 0%, #E7421B 100%)',
              color: '#ffffff',
              border: 'none',
              fontSize: '14px',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 6px 20px rgba(231, 66, 27, 0.4)',
              transition: 'transform 0.2s',
            }}
          >
            {content.modalBtnLabel}
          </button>
        </div>
      </div>
      <style>{`
        @keyframes vpm_slideUp { from { transform:translateY(24px);opacity:0 } to { transform:translateY(0);opacity:1 } }
      `}</style>
    </div>
  );
}

export default function DonationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const content = useSiteContent('donation', DONATION_DEFAULTS);
  const [monthly, setMonthly] = useState(searchParams.get('frequency') === 'monthly');
  const [manageEmail, setManageEmail] = useState('');
  const [manageMessage, setManageMessage] = useState(
    searchParams.get('manage') === 'expired' ? 'That link has expired. Enter your email to get a new one.' : '',
  );
  const [showCelebration, setShowCelebration] = useState(false);
  const [selected, setSelected] = useState<number | 'custom'>(100);
  const [customAmount, setCustomAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [currentHeroImageIndex, setCurrentHeroImageIndex] = useState(0);

  useEffect(() => {
    if (searchParams.get('status') === 'success') {
      setShowCelebration(true);
      router.replace('/donation');
    }
  }, [searchParams, router]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroImageIndex((prev) => (prev + 1) % DESKTOP_HERO_IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleDonate = async () => {
    setErrorMessage('');

    if (!monthly && selected === 'custom') {
      const amount = Number(customAmount);
      if (!amount || amount <= 0) {
        setErrorMessage('Please enter a valid amount.');
        return;
      }
    }

    setLoading(true);
    haptics.tap();

    try {
      const body = monthly
        ? { frequency: 'monthly' }
        : { amount: selected === 'custom' ? Number(customAmount) : selected };
      const res = await fetch('/api/stripe/donate-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok && data.url) {
        window.location.href = data.url;
      } else {
        setErrorMessage(data.message || 'Unable to start checkout. Please try again.');
        setLoading(false);
      }
    } catch (err) {
      setErrorMessage('Network error. Please try again.');
      setLoading(false);
    }
  };

  const handleManage = async (e: React.FormEvent) => {
    e.preventDefault();
    setManageMessage('');
    try {
      const res = await fetch('/api/stripe/manage-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: manageEmail }),
      });
      setManageMessage(res.ok
        ? 'If that email has a monthly gift, we have sent a link to manage or cancel it.'
        : 'We could not send the link. Please check the email and try again.');
    } catch {
      setManageMessage('Network error. Please try again.');
    }
  };

  const donateLabel = selected === 'custom'
    ? (customAmount ? `$${customAmount}` : '')
    : `$${selected}`;

  return (
    <>
      {/* ===== HERO ===== */}
      <section className={styles.hero}>
        <div className={`${styles.heroBgContainer} ${styles.heroBgDesktopOnly}`}>
          {DESKTOP_HERO_IMAGES.map((src, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              className={`${styles.heroBgImage} ${index === currentHeroImageIndex ? styles.heroBgActive : ''}`}
            />
          ))}
        </div>
        <div className={`${styles.heroBgContainer} ${styles.heroBgMobileOnly}`}>
          {MOBILE_HERO_IMAGES.map((src, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              className={`${styles.heroBgImage} ${index === currentHeroImageIndex ? styles.heroBgActive : ''}`}
            />
          ))}
        </div>
        <div style={{ position: 'relative', zIndex: 3, width: '100%' }}>
          <div className="container">
            <div className={styles.heroInner}>
              <span className={styles.eyebrow}>{content.heroEyebrow}</span>
              <h1 className={styles.heroTitle}>{content.heroTitle}</h1>
              <p className={styles.heroLead}>
                {content.heroLead}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DONATE CARD ===== */}
      <section className={`section ${styles.donateSection}`}>
        <div className="container">
          <div className={styles.donateCard}>
            <div className={styles.freqToggle} role="group" aria-label="Giving frequency">
              {[false, true].map((isMonthly) => (
                <button
                  key={String(isMonthly)}
                  type="button"
                  aria-pressed={monthly === isMonthly}
                  className={`${styles.freqBtn} ${monthly === isMonthly ? styles.freqBtnActive : ''}`}
                  onClick={() => { setMonthly(isMonthly); setErrorMessage(''); }}
                >
                  {isMonthly ? 'Monthly' : 'One-time'}
                </button>
              ))}
            </div>

            {monthly ? (
              <p className={styles.monthlyNote}>
                <b>$9.95</b> per month. Renews automatically. Cancel any time.
              </p>
            ) : (
            <>
            <label className={styles.amountLabel}>{content.amountLabel}</label>
            <div className={styles.amtGrid}>
              {content.amountOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`${styles.amtBtn} ${selected === Number(opt.value) ? styles.amtBtnActive : ''}`}
                  onClick={() => setSelected(Number(opt.value))}
                >
                  <b>${opt.value}</b>
                  <small>{opt.label}</small>
                </button>
              ))}
              <button
                type="button"
                className={`${styles.amtBtn} ${selected === 'custom' ? styles.amtBtnActive : ''}`}
                onClick={() => setSelected('custom')}
              >
                <b className={styles.customIcon}>✎</b>
                <small>Custom</small>
              </button>
            </div>

            {selected === 'custom' && (
              <div className={styles.customWrap}>
                <label className={styles.fieldLabel}>Custom amount</label>
                <input
                  type="number"
                  className={styles.customInput}
                  placeholder="Enter amount ($)"
                  min={1}
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                />
              </div>
            )}

            </>
            )}

            <button
              type="button"
              className={styles.donateBtn}
              onClick={handleDonate}
              disabled={loading || (!monthly && selected === 'custom' && !customAmount)}
            >
              {loading ? 'Loading…' : (
                <>{monthly ? 'Give $9.95 / month' : `Donate ${donateLabel}`} <span className={styles.donateBtnArrow}>→</span></>
              )}
            </button>

            {errorMessage && <div className={styles.errorMessage}>{errorMessage}</div>}

            <div className={styles.secureNote}>
              <span className={styles.secureIcon}>🔒</span>
              <span>{content.secureNoteText}</span>
            </div>

            <form id="manage" className={styles.fieldGroup} onSubmit={handleManage} style={{ marginTop: '24px' }}>
              <label className={styles.fieldLabel} htmlFor="manage-email">Manage or cancel monthly giving</label>
              <input
                id="manage-email"
                type="email"
                required
                className={styles.customInput}
                placeholder="Email you gave with"
                value={manageEmail}
                onChange={(e) => setManageEmail(e.target.value)}
              />
              <button type="submit" className={styles.freqBtn} style={{ marginTop: '10px' }}>Email me a link</button>
              {manageMessage && <p role="status" className={styles.monthlyNote}>{manageMessage}</p>}
            </form>
          </div>
        </div>
      </section>

      {/* ===== BENEFIT ROWS ===== */}
      <section className={`section ${styles.benefitsSection}`}>
        <div className="container">
          <div className={styles.benefitsGrid}>
            {content.benefits.map((benefit, i) => (
              <div className={styles.benefitRow} key={benefit.title}>
                <div className={i === 1 ? `${styles.benefitIcon} ${styles.benefitIconGold}` : styles.benefitIcon}>
                  {i === 0 ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
                  )}
                </div>
                <div>
                  <h4>{benefit.title}</h4>
                  <p>{benefit.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Celebration Modal on Successful checkout */}
      {showCelebration && (
        <PurchaseCelebrationModal content={content} onClose={() => setShowCelebration(false)} />
      )}
    </>
  );
}
