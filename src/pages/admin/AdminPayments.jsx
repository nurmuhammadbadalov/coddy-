import { useState } from 'react';
import { useApp } from '../../context/useApp';
import { formatUZS } from '../../data/initialData';
import { CloseIcon, PlusIcon, SearchIcon, TagIcon, TrashIcon } from '../../components/Icons';

export function AdminPayments() {
  const {
    payments,
    setPayments,
    students,
    groups,
    validatePromoCode,
    incrementPromoUsage,
    showToast,
  } = useApp();

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const [studentName, setStudentName] = useState('');
  const [groupName, setGroupName] = useState(groups[0]?.name || 'FE-14');
  const [amount, setAmount] = useState(1200000);
  const [method, setMethod] = useState('Payme');
  const [status, setStatus] = useState('Tasdiqlangan');
  const [promoInput, setPromoInput] = useState('');
  const [promoCheck, setPromoCheck] = useState(null);

  const filtered = payments.filter(
    (p) =>
      p.studentName.toLowerCase().includes(search.toLowerCase()) ||
      (p.promoCode || '').toLowerCase().includes(search.toLowerCase()) ||
      p.groupName.toLowerCase().includes(search.toLowerCase())
  );

  const totalConfirmed = payments
    .filter((p) => p.status === 'Tasdiqlangan')
    .reduce((sum, p) => sum + p.finalAmount, 0);

  const totalDiscounts = payments.reduce((sum, p) => sum + (p.discount || 0), 0);

  const openModal = () => {
    setStudentName(students[0]?.name || '');
    setGroupName(groups[0]?.name || 'FE-14');
    setAmount(1200000);
    setPromoInput('');
    setPromoCheck(null);
    setModalOpen(true);
  };

  const handleCheckPromo = () => {
    const res = validatePromoCode(promoInput, 'Kurslar', Number(amount) || 0);
    setPromoCheck(res);
  };

  const handleAddPayment = (e) => {
    e.preventDefault();
    const numericAmount = Number(amount) || 0;
    let discount = 0;
    let appliedPromo = '';

    if (promoInput.trim()) {
      const check = validatePromoCode(promoInput, 'Kurslar', numericAmount);
      if (check.valid) {
        discount = check.discountAmount;
        appliedPromo = check.promo.code;
        incrementPromoUsage(appliedPromo);
      }
    }

    const finalAmount = Math.max(0, numericAmount - discount);

    const newPayment = {
      id: `pay_${Date.now()}`,
      studentName: studentName.trim(),
      groupName,
      amount: numericAmount,
      promoCode: appliedPromo,
      discount,
      finalAmount,
      method,
      date: new Date().toISOString().slice(0, 10),
      status,
    };

    setPayments((prev) => [newPayment, ...prev]);
    showToast('To‘lov muvaffaqiyatli qo‘shildi!', 'success');
    setModalOpen(false);
  };

  const toggleStatus = (id) => {
    setPayments((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === 'Tasdiqlangan' ? 'Kutilmoqda' : 'Tasdiqlangan' }
          : p
      )
    );
  };

  const deletePayment = (id) => {
    setPayments((prev) => prev.filter((p) => p.id !== id));
    showToast('To‘lov o‘chirildi.', 'warning');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Summary */}
      <div className="grid grid-3">
        <div className="card" style={{ padding: 18 }}>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Tasdiqlangan tushum</div>
          <div style={{ fontSize: 22, fontWeight: 800, marginTop: 6, color: 'var(--success)' }}>
            {formatUZS(totalConfirmed)}
          </div>
        </div>
        <div className="card" style={{ padding: 18 }}>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
            Promo kodlar orqali chegirma
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, marginTop: 6, color: 'var(--primary)' }}>
            {formatUZS(totalDiscounts)}
          </div>
        </div>
        <div className="card" style={{ padding: 18 }}>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Jami operatsiyalar</div>
          <div style={{ fontSize: 22, fontWeight: 800, marginTop: 6 }}>{payments.length} ta</div>
        </div>
      </div>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ position: 'relative', minWidth: 250, flex: '0 1 320px' }}>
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
            placeholder="O‘quvchi, guruh yoki promo kod..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button type="button" className="btn btn-primary" onClick={openModal}>
          <PlusIcon size={17} />
          To‘lov qo‘shish
        </button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>O‘quvchi</th>
                <th>Guruh</th>
                <th>Asl summa</th>
                <th>Promo kod</th>
                <th>Chegirma</th>
                <th>Yakuniy summa</th>
                <th>Usul / Sana</th>
                <th>Holat</th>
                <th>Amal</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <strong>{p.studentName}</strong>
                  </td>
                  <td>
                    <span className="badge badge-neutral">{p.groupName}</span>
                  </td>
                  <td>{formatUZS(p.amount)}</td>
                  <td>
                    {p.promoCode ? (
                      <span className="code-chip">{p.promoCode}</span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>—</span>
                    )}
                  </td>
                  <td style={{ color: p.discount > 0 ? 'var(--success)' : 'var(--text-muted)' }}>
                    {p.discount > 0 ? `-${formatUZS(p.discount)}` : '0'}
                  </td>
                  <td>
                    <strong>{formatUZS(p.finalAmount)}</strong>
                  </td>
                  <td>
                    <div>{p.method}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.date}</div>
                  </td>
                  <td>
                    <button
                      type="button"
                      className={`badge ${
                        p.status === 'Tasdiqlangan' ? 'badge-success' : 'badge-warning'
                      }`}
                      style={{ border: 'none', cursor: 'pointer' }}
                      onClick={() => toggleStatus(p.id)}
                    >
                      {p.status}
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ color: 'var(--danger)' }}
                      onClick={() => deletePayment(p.id)}
                      title="O‘chirish"
                    >
                      <TrashIcon size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Yangi to‘lov qabul qilish</h3>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setModalOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>

            <form
              onSubmit={handleAddPayment}
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <div className="form-group">
                <label className="form-label">O‘quvchi F.I.Sh</label>
                <input
                  className="input"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  list="students-datalist"
                />
                <datalist id="students-datalist">
                  {students.map((s) => (
                    <option key={s.id} value={s.name} />
                  ))}
                </datalist>
              </div>

              <div className="grid grid-2" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Guruh</label>
                  <select
                    className="select"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                  >
                    {groups.map((g) => (
                      <option key={g.id} value={g.name}>
                        {g.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Summa (so‘m)</label>
                  <input
                    className="input"
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => {
                      setAmount(e.target.value);
                      setPromoCheck(null);
                    }}
                  />
                </div>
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
                  <button type="button" className="btn btn-secondary" onClick={handleCheckPromo}>
                    <TagIcon size={15} />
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

              <div className="grid grid-2" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">To‘lov usuli</label>
                  <select
                    className="select"
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                  >
                    <option value="Payme">Payme</option>
                    <option value="Click">Click</option>
                    <option value="Karta">Karta</option>
                    <option value="Naqd">Naqd</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Holat</label>
                  <select
                    className="select"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="Tasdiqlangan">Tasdiqlangan</option>
                    <option value="Kutilmoqda">Kutilmoqda</option>
                  </select>
                </div>
              </div>

              <div
                className="card"
                style={{
                  padding: 12,
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 700,
                }}
              >
                <span>Yakuniy to‘lov:</span>
                <span style={{ color: 'var(--primary)' }}>
                  {formatUZS(promoCheck?.valid ? promoCheck.finalAmount : Number(amount) || 0)}
                </span>
              </div>

              <button type="submit" className="btn btn-primary btn-lg">
                To‘lovni saqlash
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
