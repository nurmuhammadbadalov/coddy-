import { useState } from 'react';
import { useApp } from '../../context/useApp';
import {
  BookIcon,
  CloseIcon,
  CoinIcon,
  HomeIcon,
  InfoIcon,
  LogInIcon,
  MenuIcon,
  MoonIcon,
  PhoneIcon,
  ReactAtomIcon,
  ShieldIcon,
  SparklesIcon,
  SunIcon,
} from '../../components/Icons';

const NAV_ITEMS = [
  { id: 'home', label: 'Bosh sahifa', icon: HomeIcon },
  { id: 'courses', label: 'Kurslar', icon: BookIcon },
  { id: 'coinshop', label: 'Coinshop', icon: CoinIcon },
  { id: 'about', label: 'Biz haqimizda', icon: InfoIcon },
  { id: 'contact', label: 'Bog‘lanish', icon: PhoneIcon },
];

export function LandingLayout({
  activePage,
  onNavigate,
  onOpenLogin,
  onOpenAdmin,
  children,
}) {
  const { theme, toggleTheme, isAuthenticated, userCoins, promoCodes, showToast } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const featuredPromo = promoCodes.find((p) => p.active) || promoCodes[0];

  const handleCopyPromo = (code) => {
    navigator.clipboard?.writeText(code);
    showToast(`Promo kod "${code}" nusxalandi!`, 'success');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {featuredPromo && (
        <div className="promo-strip">
          <SparklesIcon size={15} />
          <span>
            Maxsus taklif: <strong>{featuredPromo.description}</strong>
          </span>
          <button
            type="button"
            className="promo-strip-code"
            onClick={() => handleCopyPromo(featuredPromo.code)}
            title="Nusxalash"
          >
            {featuredPromo.code}
          </button>
        </div>
      )}

      <header className="navbar">
        <div className="container navbar-inner">
          <div className="brand" onClick={() => onNavigate('home')}>
            <div className="brand-mark">
              <ReactAtomIcon size={22} className="react-spin" />
            </div>
            <div>
              <span>CoddyCamp</span>
              <span className="brand-sub">React &amp; IT O‘quv Markazi</span>
            </div>
          </div>

          <nav className="nav-links desktop-nav" aria-label="Asosiy menyu">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-link ${activePage === item.id ? 'active' : ''}`}
                  onClick={() => onNavigate(item.id)}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => onNavigate('coinshop')}
              title="Coin balans"
            >
              <CoinIcon size={16} />
              <span style={{ color: 'var(--coin)', fontWeight: 700 }}>{userCoins}</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Yorug‘ rejim' : 'Tungi rejim'}
              aria-label="Mavzuni almashtirish"
            >
              {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>

            {isAuthenticated ? (
              <button
                type="button"
                className="btn btn-sm btn-primary desktop-nav"
                onClick={onOpenAdmin}
              >
                <ShieldIcon size={16} />
                Admin Panel
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-sm btn-primary desktop-nav"
                onClick={onOpenLogin}
              >
                <LogInIcon size={16} />
                Kirish
              </button>
            )}

            <button
              type="button"
              className="icon-btn mobile-only"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menyuni ochish"
            >
              {mobileOpen ? <CloseIcon size={19} /> : <MenuIcon size={19} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            style={{
              borderTop: '1px solid var(--border)',
              background: 'var(--bg-elevated)',
              padding: '14px 20px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-link ${activePage === item.id ? 'active' : ''}`}
                  style={{ justifyContent: 'flex-start', padding: '11px 14px' }}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileOpen(false);
                  }}
                >
                  <Icon size={17} />
                  {item.label}
                </button>
              );
            })}
            <div style={{ marginTop: 8, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
              {isAuthenticated ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAdmin();
                  }}
                >
                  <ShieldIcon size={17} />
                  Admin Panelga o‘tish
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenLogin();
                  }}
                >
                  <LogInIcon size={17} />
                  Kirish (salom / 0000)
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <footer
        style={{
          borderTop: '1px solid var(--border)',
          background: 'var(--bg-elevated)',
          padding: '44px 0 28px',
          marginTop: 64,
        }}
      >
        <div className="container">
          <div className="grid grid-4" style={{ gap: 28, marginBottom: 32 }}>
            <div>
              <div className="brand" style={{ marginBottom: 10 }}>
                <div className="brand-mark">CC</div>
                <span>CoddyCamp</span>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                Zamonaviy IT kasblarini amaliy loyihalar, kuchli mentorlar va Coinshop tizimi
                bilan o‘rgatuvchi innovatsion o‘quv markazi.
              </p>
            </div>

            <div>
              <h4 style={{ margin: '0 0 12px', fontSize: 14 }}>Sahifalar</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      textAlign: 'left',
                      color: 'var(--text-muted)',
                      fontSize: 13.5,
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ margin: '0 0 12px', fontSize: 14 }}>Aloqa</h4>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 7,
                  fontSize: 13.5,
                  color: 'var(--text-muted)',
                }}
              >
                <span>+998 (71) 200-45-00</span>
                <span>Toshkent sh., Chilonzor tumani, Bunyodkor 42</span>
                <span>Du–Sha: 09:00 – 21:00</span>
              </div>
            </div>

            <div>
              <h4 style={{ margin: '0 0 12px', fontSize: 14 }}>Tezkor kirish</h4>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>
                Admin panelga kirish uchun login: <code>salom</code>, parol: <code>0000</code>
              </p>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={isAuthenticated ? onOpenAdmin : onOpenLogin}
              >
                {isAuthenticated ? 'Admin Panel' : 'Admin Kirish'}
              </button>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid var(--border)',
              paddingTop: 18,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: 13,
              color: 'var(--text-muted)',
            }}
          >
            <span>© 2026 CoddyCamp IT O‘quv Markazi. Barcha huquqlar himoyalangan.</span>
            <span>Dark &amp; Light Mode • Promo kodlar tizimi</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
