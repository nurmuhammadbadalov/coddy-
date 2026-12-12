import { mentorsList } from '../../data/initialData';
import { CheckIcon, InfoIcon, ShieldIcon, SparklesIcon, UsersIcon } from '../../components/Icons';

export function AboutPage({ onNavigate }) {
  return (
    <div className="container" style={{ padding: '44px 20px' }}>
      <div className="grid grid-2" style={{ gap: 28, alignItems: 'center', marginBottom: 40 }}>
        <div>
          <span className="badge badge-primary" style={{ marginBottom: 10 }}>
            <InfoIcon size={13} /> Akademiya haqida
          </span>
          <h1 style={{ margin: '0 0 14px', fontSize: 36, fontWeight: 800 }}>
            Biz haqimizda — CoddyCamp IT O‘quv Markazi
          </h1>
          <p style={{ margin: 0, fontSize: 16, color: 'var(--text-secondary)' }}>
            CoddyCamp 2021-yildan buyon O‘zbekistonda zamonaviy dasturlash, dizayn va sun’iy
            intellekt sohalarida xalqaro darajadagi mutaxassislarni tayyorlab kelmoqda. Bizning
            maqsadimiz — nazariya emas, 100% amaliy tajriba orqali bozorda talabgir IT
            mutaxassislar yetishtirish.
          </p>
        </div>
        <div className="media-frame" style={{ height: 260, boxShadow: 'var(--shadow-md)' }}>
          <img
            src="/images/campus-react.jpg"
            alt="CoddyCamp zamonaviy IT coworking kampusi"
          />
        </div>
      </div>

      {/* Key Pillars */}
      <div className="grid grid-4" style={{ marginBottom: 48 }}>
        {[
          {
            title: 'Amaliy ta’lim',
            desc: 'Har bir modul yakunida real loyiha va GitHub portfolio.',
            icon: SparklesIcon,
          },
          {
            title: 'Senior mentorlar',
            desc: 'Yirik IT kompaniyalarda ishlayotgan amaliyotchi ustozlar.',
            icon: UsersIcon,
          },
          {
            title: 'Karyera markazi',
            desc: 'Rezyume, texnik suhbat va ishga joylashishda to‘liq ko‘mak.',
            icon: ShieldIcon,
          },
          {
            title: 'Coinshop motivatsiyasi',
            desc: 'Bilim va harakatlaringizni qimmatbaho sovg‘alarga aylantiring.',
            icon: CheckIcon,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="card" style={{ padding: 20 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 11,
                  background: 'var(--primary-soft)',
                  color: 'var(--primary)',
                  display: 'grid',
                  placeItems: 'center',
                  marginBottom: 12,
                }}
              >
                <Icon size={20} />
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: 16.5, fontWeight: 700 }}>{item.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-muted)' }}>{item.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Mentors Section */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ margin: '0 0 18px', fontSize: 26, fontWeight: 800 }}>
          Tajribali Mentorlar Jamoasi
        </h2>
        <div className="grid grid-4">
          {mentorsList.map((m) => (
            <div key={m.name} className="card card-hover" style={{ padding: 20 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: 'linear-gradient(135deg, #4f46e5, #0ea5e9)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 800,
                  fontSize: 18,
                  marginBottom: 14,
                }}
              >
                {m.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')}
              </div>
              <h3 style={{ margin: '0 0 4px', fontSize: 16.5, fontWeight: 700 }}>{m.name}</h3>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--primary)', marginBottom: 6 }}>
                {m.role}
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 10 }}>
                {m.exp}
              </div>
              <span className="badge badge-neutral">{m.specialty}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="card"
        style={{
          padding: 28,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <h3 style={{ margin: '0 0 6px', fontSize: 20 }}>O‘quv markazimizga tashrif buyuring</h3>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>
            Bepul sinov darsida qatnashing va o‘zingizga mos yo‘nalishni tanlang.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('courses')}
          >
            Kurslarni ko‘rish
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => onNavigate('contact')}
          >
            Bog‘lanish
          </button>
        </div>
      </div>
    </div>
  );
}
