import { useState } from 'react';
import { useApp } from '../../context/useApp';
import { formatUZS } from '../../data/initialData';
import {
  CloseIcon,
  CopyIcon,
  EditIcon,
  PlusIcon,
  SearchIcon,
  SparklesIcon,
  TagIcon,
  TrashIcon,
} from '../../components/Icons';

const emptyPromo = {
  code: '',
  type: 'percent',
  value: 15,
  target: 'Barchasi',
  maxUses: 50,
  expiresAt: '2027-06-01',
  description: '',
  active: true,
};

export function AdminPromoCodes() {
  const { promoCodes, setPromoCodes, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyPromo);

  const filtered = promoCodes.filter(
    (p) =>
      p.code.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
  );

  const generateCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 4; i++) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
    setForm((prev) => ({ ...prev, code: `CODDY-${suffix}` }));
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyPromo);
    setModalOpen(true);
  };

  const openEdit = (promo) => {
    setEditingId(promo.id);
    setForm({ ...promo });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const cleanCode = form.code.trim().toUpperCase();
    if (!cleanCode) return;

    const payload = {
      ...form,
      code: cleanCode,
      value: Number(form.value) || 0,
      maxUses: Number(form.maxUses) || 1,
    };

    if (editingId) {
      setPromoCodes((prev) =>
        prev.map((p) => (p.id === editingId ? { ...p, ...payload } : p))
      );
      showToast(`Promo kod "${cleanCode}" yangilandi.`, 'success');
    } else {
      if (promoCodes.some((p) => p.code.toUpperCase() === cleanCode)) {
        showToast('Bu promo kod allaqachon mavjud!', 'error');
        return;
      }
      setPromoCodes((prev) => [
        { ...payload, id: `pr_${Date.now()}`, usedCount: 0 },
        ...prev,
      ]);
      showToast(`Yangi promo kod "${cleanCode}" yaratildi!`, 'success');
    }
    setModalOpen(false);
  };

  const toggleActive = (id) => {
    setPromoCodes((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  const copyCode = (code) => {
    navigator.clipboard?.writeText(code);
    showToast(`"${code}" nusxalandi!`, 'success');
  };

  const deletePromo = (id) => {
    setPromoCodes((prev) => prev.filter((p) => p.id !== id));
    showToast('Promo kod o‘chirildi.', 'warning');
  };

  const formatBenefit = (p) => {
    if (p.type === 'percent') return `${p.value}% chegirma`;
    if (p.type === 'fixed') return `${formatUZS(p.value)} chegirma`;
    return `+${p.value} Coin`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Info Banner */}
      <div
        className="card"
        style={{
          padding: 18,
          background:
            'linear-gradient(135deg, rgba(79,70,229,0.12), rgba(14,165,233,0.08))',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 11,
              background: 'var(--primary-soft)',
              color: 'var(--primary)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <TagIcon size={20} />
          </div>
          <div>
            <strong style={{ fontSize: 15.5 }}>Promo kodlar boshqaruvi</strong>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Bu yerda yaratilgan promo kodlar darhol Landing Page (Kurslar, Coinshop) va
              To‘lovlar bo‘limida ishlaydi.
            </div>
          </div>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAdd}>
          <PlusIcon size={17} />
          Promo kod yaratish
        </button>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', maxWidth: 340 }}>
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
          placeholder="Promo kod qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Kod</th>
                <th>Chegirma / Bonus</th>
                <th>Yo‘nalish</th>
                <th>Ishlatilishi</th>
                <th>Amal qilish muddati</th>
                <th>Holat</th>
                <th>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="code-chip">{p.code}</span>
                      <button
                        type="button"
                        className="icon-btn"
                        style={{ width: 28, height: 28 }}
                        onClick={() => copyCode(p.code)}
                        title="Nusxalash"
                      >
                        <CopyIcon size={13} />
                      </button>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                      {p.description}
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        p.type === 'coin' ? 'badge-coin' : 'badge-primary'
                      }`}
                    >
                      {formatBenefit(p)}
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-accent">{p.target}</span>
                  </td>
                  <td>
                    <strong>
                      {p.usedCount} / {p.maxUses}
                    </strong>
                  </td>
                  <td>{p.expiresAt || 'Cheksiz'}</td>
                  <td>
                    <button
                      type="button"
                      className={`badge ${p.active ? 'badge-success' : 'badge-neutral'}`}
                      style={{ border: 'none', cursor: 'pointer' }}
                      onClick={() => toggleActive(p.id)}
                    >
                      {p.active ? 'Faol' : 'To‘xtatilgan'}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => openEdit(p)}
                        title="Tahrirlash"
                      >
                        <EditIcon size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        style={{ color: 'var(--danger)' }}
                        onClick={() => deletePromo(p.id)}
                        title="O‘chirish"
                      >
                        <TrashIcon size={15} />
                      </button>
                    </div>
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
              <h3 className="modal-title">
                {editingId ? 'Promo kodni tahrirlash' : 'Yangi promo kod yaratish'}
              </h3>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setModalOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Promo kod</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    className="input"
                    required
                    placeholder="Masalan: CODDY25"
                    value={form.code}
                    onChange={(e) =>
                      setForm({ ...form, code: e.target.value.toUpperCase() })
                    }
                  />
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={generateCode}
                  >
                    <SparklesIcon size={15} />
                    Generatsiya
                  </button>
                </div>
              </div>

              <div className="grid grid-3" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Turi</label>
                  <select
                    className="select"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                  >
                    <option value="percent">Foiz (%)</option>
                    <option value="fixed">Summa (so‘m)</option>
                    <option value="coin">Coin bonus</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Qiymati</label>
                  <input
                    className="input"
                    type="number"
                    required
                    min={1}
                    value={form.value}
                    onChange={(e) => setForm({ ...form, value: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Qo‘llanish sohasi</label>
                  <select
                    className="select"
                    value={form.target}
                    onChange={(e) => setForm({ ...form, target: e.target.value })}
                  >
                    <option value="Barchasi">Barchasi</option>
                    <option value="Kurslar">Kurslar</option>
                    <option value="Coinshop">Coinshop</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-2" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Maksimal limit (soni)</label>
                  <input
                    className="input"
                    type="number"
                    min={1}
                    required
                    value={form.maxUses}
                    onChange={(e) => setForm({ ...form, maxUses: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Tugash sanasi</label>
                  <input
                    className="input"
                    type="date"
                    value={form.expiresAt}
                    onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Izoh</label>
                <input
                  className="input"
                  placeholder="Masalan: Yozgi qabul uchun 15% chegirma"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: 4 }}>
                Saqlash
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
