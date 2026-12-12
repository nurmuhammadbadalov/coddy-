import { useState } from 'react';
import { useApp } from '../../context/useApp';
import { CalendarIcon, MapPinIcon, PhoneIcon, TagIcon } from '../../components/Icons';

export function ContactPage() {
  const { courses, addInquiry, validatePromoCode } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [courseTitle, setCourseTitle] = useState(courses[0]?.title || 'Frontend React & Next.js');
  const [promoCode, setPromoCode] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [promoCheck, setPromoCheck] = useState(null);

  const handleCheckPromo = () => {
    if (!promoCode.trim()) return;
    setPromoCheck(validatePromoCode(promoCode, 'Barchasi', 1000000));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addInquiry({
      name: name.trim(),
      phone: phone.trim(),
      courseTitle,
      promoCode: promoCode.trim().toUpperCase(),
      message: message.trim(),
    });
    setSubmitted(true);
    setName('');
    setPhone('');
    setPromoCode('');
    setMessage('');
    setPromoCheck(null);
  };

  return (
    <div className="container" style={{ padding: '44px 20px' }}>
      <div style={{ marginBottom: 30 }}>
        <span className="badge badge-primary" style={{ marginBottom: 8 }}>
          <PhoneIcon size={13} /> Aloqa markazi
        </span>
        <h1 style={{ margin: '0 0 8px', fontSize: 34, fontWeight: 800 }}>Bog‘lanish</h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          Savollaringiz bormi? So‘rov qoldiring — menejerlarimiz 15 daqiqa ichida aloqaga
          chiqadi.
        </p>
      </div>

      <div className="grid grid-2" style={{ gap: 28, alignItems: 'start' }}>
        <div className="card" style={{ padding: 26 }}>
          <h3 style={{ margin: '0 0 18px', fontSize: 19 }}>Bepul konsultatsiyaga yozilish</h3>

          {submitted && (
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 11,
                background: 'var(--success-soft)',
                color: 'var(--success)',
                fontWeight: 600,
                fontSize: 13.5,
                marginBottom: 16,
              }}
            >
              Arizangiz muvaffaqiyatli qabul qilindi! Admin panelda ham qayd etildi.
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            <div className="form-group">
              <label className="form-label">Ismingiz</label>
              <input
                className="input"
                required
                placeholder="Ismingizni kiriting"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Telefon raqamingiz</label>
              <input
                className="input"
                required
                placeholder="+998 90 000 00 00"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Qiziqtirgan kurs</label>
              <select
                className="select"
                value={courseTitle}
                onChange={(e) => setCourseTitle(e.target.value)}
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Promo kod (agar bo‘lsa)</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  className="input"
                  placeholder="Masalan: CODDY20"
                  value={promoCode}
                  onChange={(e) => {
                    setPromoCode(e.target.value.toUpperCase());
                    setPromoCheck(null);
                  }}
                />
                <button type="button" className="btn btn-secondary" onClick={handleCheckPromo}>
                  <TagIcon size={15} />
                  Tekshirish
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

            <div className="form-group">
              <label className="form-label">Xabar</label>
              <textarea
                className="textarea"
                placeholder="O‘zingizga qulay vaqt yoki savolingizni yozing..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg">
              Ariza yuborish
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 18 }}>Manzil va ish vaqti</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 14 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <MapPinIcon size={20} />
                <div>
                  <strong>Asosiy filial</strong>
                  <div style={{ color: 'var(--text-muted)' }}>
                    Toshkent sh., Chilonzor tumani, Bunyodkor ko‘chasi 42-uy (Novza metrosi)
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <PhoneIcon size={20} />
                <div>
                  <strong>Telefon raqamlar</strong>
                  <div style={{ color: 'var(--text-muted)' }}>
                    +998 (71) 200-45-00 • +998 (90) 999-45-00
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <CalendarIcon size={20} />
                <div>
                  <strong>Ish tartibi</strong>
                  <div style={{ color: 'var(--text-muted)' }}>
                    Dushanba – Shanba: 09:00 dan 21:00 gacha
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="card"
            style={{
              padding: 24,
              background:
                'linear-gradient(135deg, rgba(79,70,229,0.12), rgba(14,165,233,0.1))',
            }}
          >
            <h4 style={{ margin: '0 0 8px', fontSize: 16 }}>Telegram &amp; Ijtimoiy tarmoqlar</h4>
            <p style={{ margin: '0 0 14px', fontSize: 13.5, color: 'var(--text-secondary)' }}>
              Yangiliklar, bepul master-klasslar va maxsus promo kodlarni kanalimizda kuzatib
              boring.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <span className="badge badge-primary">@coddycamp_uz</span>
              <span className="badge badge-accent">Instagram: coddycamp.uz</span>
              <span className="badge badge-success">YouTube: CoddyCamp</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
