import { useState } from 'react';
import { useApp } from '../../context/useApp';
import { formatUZS, getCourseImage } from '../../data/initialData';
import {
  ArrowRightIcon,
  BookIcon,
  CheckIcon,
  CoinIcon,
  CopyIcon,
  GiftIcon,
  ReactAtomIcon,
  TagIcon,
  UsersIcon,
} from '../../components/Icons';

export function HomePage({ onNavigate }) {
  const { courses, promoCodes, validatePromoCode, showToast } = useApp();
  const [promoInput, setPromoInput] = useState('');
  const [promoResult, setPromoResult] = useState(null);

  const activePromos = promoCodes.filter((p) => p.active);
  const topCourses = courses.filter((c) => c.active).slice(0, 3);

  const handleCheckPromo = (e) => {
    e.preventDefault();
    const res = validatePromoCode(promoInput, 'Barchasi', 1200000);
    setPromoResult(res);
  };

  const copyCode = (code) => {
    navigator.clipboard?.writeText(code);
    setPromoInput(code);
    showToast(`"${code}" nusxalandi!`, 'success');
  };

  return (
    <div>
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <div>
            <span className="badge badge-accent">
              <ReactAtomIcon size={15} className="react-spin" />
              React.js &amp; Modern IT Akademiya • 2026
            </span>
            <h1 className="hero-title">
              React va zamonaviy IT kasbini <span className="gradient-text">CoddyCamp</span> bilan
              egallang
            </h1>
            <p
              style={{
                fontSize: 16.5,
                color: 'var(--text-secondary)',
                maxWidth: 560,
                marginBottom: 28,
              }}
            >
              Frontend, Backend, Fullstack, UI/UX Dizayn va AI yo‘nalishlarida real
              loyihalar yarating. Darslarda faol qatnashing, <strong>Coin</strong> yig‘ing va
              Coinshop’dan qimmatbaho sovg‘alarga ega bo‘ling!
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 32 }}>
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => onNavigate('courses')}
              >
                <BookIcon size={18} />
                Kurslarni ko‘rish
                <ArrowRightIcon size={17} />
              </button>
              <button
                type="button"
                className="btn btn-coin btn-lg"
                onClick={() => onNavigate('coinshop')}
              >
                <CoinIcon size={18} />
                Coinshop
              </button>
              <button
                type="button"
                className="btn btn-outline btn-lg"
                onClick={() => onNavigate('contact')}
              >
                Bepul konsultatsiya
              </button>
            </div>

            <div className="grid grid-3" style={{ gap: 14, maxWidth: 520 }}>
              <div className="card" style={{ padding: '14px 16px' }}>
                <div style={{ fontSize: 22, fontWeight: 800 }}>1,850+</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Bitiruvchilar</div>
              </div>
              <div className="card" style={{ padding: '14px 16px' }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--success)' }}>87%</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Ishga joylashish</div>
              </div>
              <div className="card" style={{ padding: '14px 16px' }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--coin)' }}>24/7</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Coworking &amp; Mentor</div>
              </div>
            </div>
          </div>

          {/* Right Visual React Artwork + Promo Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="media-frame" style={{ height: 240, boxShadow: 'var(--shadow-lg)' }}>
              <img
                src="/images/hero-react.jpg"
                alt="React.js va zamonaviy JSX dasturlash muhiti"
              />
              <div
                style={{
                  position: 'absolute',
                  left: 14,
                  bottom: 14,
                  right: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '9px 13px',
                  borderRadius: 12,
                  background: 'rgba(11, 15, 25, 0.78)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  color: '#f8fafc',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <ReactAtomIcon size={20} className="react-spin" />
                  <span style={{ fontSize: 13, fontWeight: 700 }}>
                    React 19 • TypeScript • Next.js
                  </span>
                </div>
                <span className="badge badge-accent">Live Lab</span>
              </div>
            </div>

            <div className="card" style={{ padding: 20, boxShadow: 'var(--shadow-md)' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <TagIcon size={18} />
                <strong style={{ fontSize: 15.5 }}>Faol Promo Kodlar</strong>
              </div>
              <span className="badge badge-success">Chegirmalar</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
              {activePromos.slice(0, 3).map((promo) => (
                <div
                  key={promo.id}
                  style={{
                    padding: '11px 14px',
                    borderRadius: 12,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="code-chip">{promo.code}</span>
                      <span className="badge badge-accent">{promo.target}</span>
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
                      {promo.description}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => copyCode(promo.code)}
                    title="Nusxalash"
                  >
                    <CopyIcon size={15} />
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={handleCheckPromo} style={{ display: 'flex', gap: 8 }}>
              <input
                className="input"
                type="text"
                placeholder="Promo kodni tekshirish (masalan: CODDY20)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
              />
              <button type="submit" className="btn btn-primary">
                Tekshirish
              </button>
            </form>

            {promoResult && (
              <div
                style={{
                  marginTop: 12,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: promoResult.valid ? 'var(--success-soft)' : 'var(--danger-soft)',
                  color: promoResult.valid ? 'var(--success)' : 'var(--danger)',
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {promoResult.message}
              </div>
            )}
          </div>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="container" style={{ padding: '24px 20px 56px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 24,
          }}
        >
          <div>
            <span className="badge badge-accent" style={{ marginBottom: 8 }}>
              Yo‘nalishlar
            </span>
            <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Mashhur IT Kurslarimiz</h2>
          </div>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => onNavigate('courses')}
          >
            Barcha kurslar
            <ArrowRightIcon size={16} />
          </button>
        </div>

        <div className="grid grid-3">
          {topCourses.map((course) => (
            <div
              key={course.id}
              className="card card-hover"
              style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <div className="course-cover">
                <img src={getCourseImage(course)} alt={course.title} />
                <div className="course-cover-overlay">
                  <span className="badge badge-primary">{course.category}</span>
                  <span className="badge badge-coin">
                    <CoinIcon size={13} /> +{course.coinReward} Coin
                  </span>
                </div>
              </div>
              <div>
                <h3 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 700 }}>
                  {course.title}
                </h3>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-muted)' }}>
                  {course.description}
                </p>
              </div>
              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: 14,
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {course.duration} • {course.lessons} dars
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 16 }}>
                    {formatUZS(course.price)}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => onNavigate('courses')}
                >
                  Yozilish
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Coinshop & Features Banner */}
      <section className="container" style={{ paddingBottom: 24 }}>
        <div
          className="card"
          style={{
            padding: 32,
            background:
              'linear-gradient(135deg, rgba(79,70,229,0.14), rgba(14,165,233,0.12), rgba(245,158,11,0.12))',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 28,
            alignItems: 'center',
          }}
        >
          <div>
            <span className="badge badge-coin" style={{ marginBottom: 10 }}>
              <GiftIcon size={14} /> Gamifikatsiya tizimi
            </span>
            <h2 style={{ margin: '0 0 10px', fontSize: 26, fontWeight: 800 }}>
              O‘qing, Coin yig‘ing va Sovg‘alar yutib oling!
            </h2>
            <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)', fontSize: 14.5 }}>
              Har bir topshirilgan uy vazifasi, imtihon va faollik uchun CoddyCoin olasiz.
              Coinshop’da klaviatura, hoodie, termos yoki chegirma vaucherlariga almashtiring.
            </p>
            <button
              type="button"
              className="btn btn-coin"
              onClick={() => onNavigate('coinshop')}
            >
              Coinshop’ga kirish
              <ArrowRightIcon size={16} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="media-frame" style={{ height: 190 }}>
              <img
                src="/images/coinshop-react.jpg"
                alt="CoddyCamp Coinshop sovg'alari"
              />
            </div>
            <div className="grid grid-2" style={{ gap: 12 }}>
              <div className="card" style={{ padding: 14 }}>
                <CheckIcon size={18} />
                <div style={{ fontWeight: 700, marginTop: 6, fontSize: 14 }}>Amaliy Portfolio</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  Kurs yakunida 4+ real loyiha GitHub’da
                </div>
              </div>
              <div className="card" style={{ padding: 14 }}>
                <UsersIcon size={18} />
                <div style={{ fontWeight: 700, marginTop: 6, fontSize: 14 }}>Kuchli Mentorlar</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  Senior dasturchilardan jonli code-review
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
