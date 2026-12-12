import { useState } from 'react';
import { useApp } from '../../context/useApp';
import {
  ArrowRightIcon,
  BookIcon,
  CloseIcon,
  CreditCardIcon,
  HomeIcon,
  LayersIcon,
  LogOutIcon,
  MenuIcon,
  MoonIcon,
  ReactAtomIcon,
  SunIcon,
  TagIcon,
  UsersIcon,
} from '../../components/Icons';

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Bosh sahifa', icon: HomeIcon },
  { id: 'courses', label: 'Kurslar ro‘yxati', icon: BookIcon },
  { id: 'groups', label: 'Guruhlar ro‘yxati', icon: LayersIcon },
  { id: 'students', label: 'O‘quvchilar ro‘yxati', icon: UsersIcon },
  { id: 'payments', label: 'To‘lovlar', icon: CreditCardIcon },
  { id: 'promos', label: 'Promo kodlar', icon: TagIcon },
];

export function AdminLayout({
  activeTab,
  onSelectTab,
  onGoLanding,
  onLogout,
  children,
}) {
  const {
    theme,
    toggleTheme,
    courses,
    groups,
    students,
    payments,
    promoCodes,
  } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const counts = {
    courses: courses.length,
    groups: groups.length,
    students: students.length,
    payments: payments.length,
    promos: promoCodes.filter((p) => p.active).length,
  };

  const currentTitle =
    SIDEBAR_ITEMS.find((item) => item.id === activeTab)?.label || 'Admin Panel';

  return (
    <div className="admin-shell">
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '2px 6px',
          }}
        >
          <div className="brand" onClick={() => onSelectTab('dashboard')}>
            <div className="brand-mark">
              <ReactAtomIcon size={22} className="react-spin" />
            </div>
            <div>
              <span style={{ fontSize: 18 }}>CoddyCamp</span>
              <span className="brand-sub">Admin Panel</span>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={() => setSidebarOpen(false)}
            aria-label="Yopish"
          >
            <CloseIcon size={17} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Admin sahifalar">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const badgeCount = counts[item.id];
            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => {
                  onSelectTab(item.id);
                  setSidebarOpen(false);
                }}
              >
                <span className="sidebar-item-left">
                  <Icon size={18} />
                  <span>{item.label}</span>
                </span>
                {badgeCount !== undefined && (
                  <span className="badge badge-neutral" style={{ fontSize: 11 }}>
                    {badgeCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div
          style={{
            borderTop: '1px solid var(--border)',
            paddingTop: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: '100%', justifyContent: 'space-between' }}
            onClick={onGoLanding}
          >
            <span>Saytga o‘tish</span>
            <ArrowRightIcon size={15} />
          </button>

          <button
            type="button"
            className="btn btn-danger"
            style={{ width: '100%' }}
            onClick={onLogout}
          >
            <LogOutIcon size={16} />
            Chiqish
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="icon-btn mobile-only"
              onClick={() => setSidebarOpen(true)}
              aria-label="Menyu"
            >
              <MenuIcon size={19} />
            </button>
            <div>
              <h1 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>{currentTitle}</h1>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="badge badge-success">Salom (Admin)</span>
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Yorug‘ rejim' : 'Tungi rejim'}
              aria-label="Mavzu"
            >
              {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>
          </div>
        </header>

        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}
