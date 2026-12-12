import { useState } from 'react';
import { useApp } from '../../context/useApp';
import { formatUZS, getCourseImage } from '../../data/initialData';
import {
  BookIcon,
  CloseIcon,
  CoinIcon,
  ReactAtomIcon,
  SearchIcon,
  SparklesIcon,
  TagIcon,
} from '../../components/Icons';

export function CoursesPage() {
  const { courses, promoCodes, validatePromoCode, enrollInCourse } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Barchasi');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [promoCheck, setPromoCheck] = useState(null);

  const activeCourses = courses.filter((c) => c.active);
  const categories = ['Barchasi', ...new Set(activeCourses.map((c) => c.category))];

  const filtered = activeCourses.filter((c) => {
    const matchCat = category === 'Barchasi' || c.category === category;
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.mentor.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const activeCoursePromos = promoCodes.filter(
    (p) => p.active && (p.target === 'Barchasi' || p.target === 'Kurslar')
  );

  const openEnroll = (course) => {
    setSelectedCourse(course);
    setPromoInput('');
    setPromoCheck(null);
  };

  const handleApplyPromo = () => {
    if (!selectedCourse) return;
    const res = validatePromoCode(promoInput, 'Kurslar', selectedCourse.price);
    setPromoCheck(res);
  };

  const handleSubmitEnroll = (e) => {
    e.preventDefault();
    if (!selectedCourse) return;
    enrollInCourse({
      studentName: studentName.trim(),
      phone: phone.trim(),
      course: selectedCourse,
      promoCode: promoCheck?.valid ? promoCheck.promo.code : '',
    });
    setSelectedCourse(null);
    setStudentName('');
    setPhone('');
    setPromoInput('');
    setPromoCheck(null);
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 28,
        }}
      >
        <div>
          <span className="badge badge-primary" style={{ marginBottom: 8 }}>
            <BookIcon size={13} /> O‘quv dasturlari
          </span>
          <h1 style={{ margin: 0, fontSize: 34, fontWeight: 800 }}>Kurslar sahifasi</h1>
          <p style={{ margin: '6px 0 0', color: 'var(--text-muted)' }}>
            Yo‘nalishni tanlang va promo kod yordamida chegirma bilan ro‘yxatdan o‘ting.
          </p>
        </div>

        <div style={{ position: 'relative', minWidth: 260, flex: '0 1 320px' }}>
          <span
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
              display: 'flex',
            }}
          >
            <SearchIcon size={16} />
          </span>
          <input
            className="input"
            style={{ paddingLeft: 36 }}
            placeholder="Kurs yoki mentor qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Active Promo Banner */}
      {activeCoursePromos.length > 0 && (
        <div
          className="card"
          style={{
            padding: '14px 18px',
            marginBottom: 22,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            background: 'var(--primary-soft)',
            borderColor: 'var(--primary)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <TagIcon size={18} />
            <span style={{ fontSize: 14, fontWeight: 600 }}>
              Kursga yozilishda promo kod ishlating:
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {activeCoursePromos.map((p) => (
              <span key={p.id} className="code-chip">
                {p.code} (
                {p.type === 'percent'
                  ? `-${p.value}%`
                  : p.type === 'fixed'
                    ? `-${formatUZS(p.value)}`
                    : `+${p.value} Coin`}
                )
              </span>
            ))}
          </div>
        </div>
      )}

      {/* React Visual Banner */}
      <div
        className="card"
        style={{
          padding: 22,
          marginBottom: 24,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 22,
          alignItems: 'center',
          background:
            'linear-gradient(135deg, rgba(56,189,248,0.12), rgba(99,102,241,0.12))',
        }}
      >
        <div>
          <span className="badge badge-accent" style={{ marginBottom: 10 }}>
            <ReactAtomIcon size={14} className="react-spin" /> React &amp; Zamonaviy Stack
          </span>
          <h2 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 800 }}>
            Har bir dars — real React va IT loyihalar asosida
          </h2>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--text-secondary)' }}>
            Amaliy komponent arxitekturasi, State Management, Backend API integratsiyasi va
            deploy jarayonlarini bosqichma-bosqich o‘rganing.
          </p>
        </div>
        <div className="media-frame" style={{ height: 175 }}>
          <img src="/images/course-react.jpg" alt="React kurslar" />
        </div>
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-3">
        {filtered.map((course) => (
          <div
            key={course.id}
            className="card card-hover"
            style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            <div className="course-cover">
              <img src={getCourseImage(course)} alt={course.title} />
              <div className="course-cover-overlay">
                <span className="badge badge-primary">{course.category}</span>
                <span className="badge badge-accent">{course.badge || course.level}</span>
              </div>
            </div>

            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: 19, fontWeight: 700 }}>{course.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-muted)' }}>
                {course.description}
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                fontSize: 12.5,
                color: 'var(--text-secondary)',
              }}
            >
              <span className="badge badge-neutral">Davomiyligi: {course.duration}</span>
              <span className="badge badge-neutral">{course.lessons} ta dars</span>
              <span className="badge badge-coin">
                <CoinIcon size={12} /> +{course.coinReward} Coin
              </span>
            </div>

            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Mentor: <strong style={{ color: 'var(--text)' }}>{course.mentor}</strong>
            </div>

            <div
              style={{
                marginTop: 'auto',
                paddingTop: 14,
                borderTop: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <div>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)', display: 'block' }}>
                  Oylik to‘lov
                </span>
                <strong style={{ fontSize: 17 }}>{formatUZS(course.price)}</strong>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => openEnroll(course)}
              >
                <SparklesIcon size={15} />
                Kursga yozilish
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="card" style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>
          So‘rovingiz bo‘yicha kurs topilmadi.
        </div>
      )}

      {/* Enroll Modal with Promo Code */}
      {selectedCourse && (
        <div className="modal-backdrop" onClick={() => setSelectedCourse(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 className="modal-title">Kursga yozilish</h3>
                <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  {selectedCourse.title}
                </span>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedCourse(null)}
                aria-label="Yopish"
              >
                <CloseIcon />
              </button>
            </div>

            <form
              onSubmit={handleSubmitEnroll}
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <div className="form-group">
                <label className="form-label">Ism va familiyangiz</label>
                <input
                  className="input"
                  required
                  placeholder="Masalan: Azizbek Karimov"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Telefon raqamingiz</label>
                <input
                  className="input"
                  required
                  placeholder="+998 90 123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Promo kod (ixtiyoriy)</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    className="input"
                    placeholder="Masalan: CODDY20"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value.toUpperCase());
                      setPromoCheck(null);
                    }}
                  />
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleApplyPromo}
                  >
                    Qo‘llash
                  </button>
                </div>
                {promoCheck && (
                  <span
                    style={{
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: promoCheck.valid ? 'var(--success)' : 'var(--danger)',
                    }}
                  >
                    {promoCheck.message}
                  </span>
                )}
              </div>

              <div
                className="card"
                style={{
                  padding: 14,
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  fontSize: 14,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Asl narx:</span>
                  <span>{formatUZS(selectedCourse.price)}</span>
                </div>
                {promoCheck?.valid && promoCheck.discountAmount > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      color: 'var(--success)',
                    }}
                  >
                    <span>Promo chegirma ({promoCheck.promo.code}):</span>
                    <span>-{formatUZS(promoCheck.discountAmount)}</span>
                  </div>
                )}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 800,
                    fontSize: 16,
                    paddingTop: 6,
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <span>Yakuniy to‘lov:</span>
                  <span style={{ color: 'var(--primary)' }}>
                    {formatUZS(
                      promoCheck?.valid ? promoCheck.finalAmount : selectedCourse.price
                    )}
                  </span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-lg">
                Ro‘yxatdan o‘tishni tasdiqlash
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
