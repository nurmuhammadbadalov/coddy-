import { useApp } from '../../context/useApp';
import { formatUZS } from '../../data/initialData';
import {
  ArrowRightIcon,
  CreditCardIcon,
  LayersIcon,
  TagIcon,
  UsersIcon,
} from '../../components/Icons';

export function AdminDashboard({ onSelectTab }) {
  const { courses, groups, students, payments, promoCodes, inquiries } = useApp();

  const totalRevenue = payments
    .filter((p) => p.status === 'Tasdiqlangan')
    .reduce((acc, p) => acc + p.finalAmount, 0);

  const activePromos = promoCodes.filter((p) => p.active);

  const monthlyChart = [
    { label: 'Iyl', val: 42 },
    { label: 'Avg', val: 58 },
    { label: 'Sen', val: 76 },
    { label: 'Okt', val: 69 },
    { label: 'Noy', val: 88 },
    { label: 'Dek', val: 96 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* KPI Cards */}
      <div className="grid grid-4">
        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>
              Jami o‘quvchilar
            </span>
            <span className="badge badge-primary">
              <UsersIcon size={14} />
            </span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>{students.length}</div>
          <div style={{ fontSize: 12.5, color: 'var(--success)', marginTop: 4 }}>
            {courses.length} ta kurs bo‘yicha
          </div>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>
              Faol guruhlar
            </span>
            <span className="badge badge-accent">
              <LayersIcon size={14} />
            </span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>{groups.length}</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
            {groups.filter((g) => g.status === 'Qabul ochiq').length} ta guruhga qabul ochiq
          </div>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>
              Tasdiqlangan tushum
            </span>
            <span className="badge badge-success">
              <CreditCardIcon size={14} />
            </span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, marginTop: 8 }}>
            {formatUZS(totalRevenue)}
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
            {payments.length} ta to‘lov operatsiyasi
          </div>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>
              Faol promo kodlar
            </span>
            <span className="badge badge-coin">
              <TagIcon size={14} />
            </span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>
            {activePromos.length}
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
            Jami {promoCodes.reduce((a, b) => a + b.usedCount, 0)} marta ishlatilgan
          </div>
        </div>
      </div>

      {/* Chart & Quick Actions */}
      <div className="grid grid-2" style={{ gap: 20 }}>
        <div className="card" style={{ padding: 22 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: 16.5 }}>Oylik o‘sish dinamikasi</h3>
              <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                So‘nggi 6 oydagi ro‘yxatdan o‘tishlar (%)
              </span>
            </div>
            <span className="badge badge-success">+24%</span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              gap: 12,
              alignItems: 'end',
              height: 170,
              paddingTop: 12,
            }}
          >
            {monthlyChart.map((m) => (
              <div
                key={m.label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                  height: '100%',
                  justifyContent: 'flex-end',
                }}
              >
                <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)' }}>
                  {m.val}%
                </span>
                <div
                  style={{
                    width: '100%',
                    maxWidth: 42,
                    height: `${m.val}%`,
                    borderRadius: '10px 10px 4px 4px',
                    background: 'linear-gradient(180deg, var(--primary), var(--accent))',
                  }}
                />
                <span style={{ fontSize: 12, fontWeight: 600 }}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 22 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
            }}
          >
            <h3 style={{ margin: 0, fontSize: 16.5 }}>Faol Promo Kodlar</h3>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => onSelectTab('promos')}
            >
              Boshqarish <ArrowRightIcon size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {promoCodes.slice(0, 4).map((p) => (
              <div
                key={p.id}
                style={{
                  padding: '10px 14px',
                  borderRadius: 11,
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="code-chip">{p.code}</span>
                    <span className={`badge ${p.active ? 'badge-success' : 'badge-neutral'}`}>
                      {p.active ? 'Faol' : 'Nofaol'}
                    </span>
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
                    {p.description}
                  </div>
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 700 }}>
                  {p.usedCount}/{p.maxUses}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Payments */}
      <div className="card" style={{ padding: 22 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
          }}
        >
          <h3 style={{ margin: 0, fontSize: 16.5 }}>Oxirgi to‘lovlar</h3>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => onSelectTab('payments')}
          >
            Barchasi
          </button>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>O‘quvchi</th>
                <th>Guruh</th>
                <th>Promo kod</th>
                <th>Yakuniy summa</th>
                <th>Holat</th>
              </tr>
            </thead>
            <tbody>
              {payments.slice(0, 5).map((pay) => (
                <tr key={pay.id}>
                  <td>
                    <strong>{pay.studentName}</strong>
                  </td>
                  <td>
                    <span className="badge badge-neutral">{pay.groupName}</span>
                  </td>
                  <td>
                    {pay.promoCode ? (
                      <span className="code-chip">{pay.promoCode}</span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>—</span>
                    )}
                  </td>
                  <td>
                    <strong>{formatUZS(pay.finalAmount)}</strong>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        pay.status === 'Tasdiqlangan' ? 'badge-success' : 'badge-warning'
                      }`}
                    >
                      {pay.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inquiries from Landing Contact Page */}
      {inquiries.length > 0 && (
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ margin: '0 0 14px', fontSize: 16.5 }}>Saytdan kelgan arizalar</h3>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Ism</th>
                  <th>Telefon</th>
                  <th>Kurs</th>
                  <th>Promo kod</th>
                  <th>Sana</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inq) => (
                  <tr key={inq.id}>
                    <td>
                      <strong>{inq.name}</strong>
                    </td>
                    <td>{inq.phone}</td>
                    <td>{inq.courseTitle}</td>
                    <td>
                      {inq.promoCode ? (
                        <span className="code-chip">{inq.promoCode}</span>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td>{inq.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
