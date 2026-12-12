import { useState } from 'react';
import { useApp } from '../../context/useApp';
import {
  CloseIcon,
  CoinIcon,
  EditIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from '../../components/Icons';

const emptyStudent = {
  name: '',
  phone: '+998 ',
  groupName: '',
  courseName: '',
  coins: 100,
  paymentStatus: 'To‘langan',
};

export function AdminStudents() {
  const { students, setStudents, groups, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState('Barchasi');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyStudent);

  const filtered = students.filter((s) => {
    const matchGroup = groupFilter === 'Barchasi' || s.groupName === groupFilter;
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.phone.toLowerCase().includes(search.toLowerCase());
    return matchGroup && matchSearch;
  });

  const openAdd = () => {
    const firstG = groups[0];
    setEditingId(null);
    setForm({
      ...emptyStudent,
      groupName: firstG?.name || 'FE-14',
      courseName: firstG?.courseName || 'Frontend React & Next.js',
    });
    setModalOpen(true);
  };

  const openEdit = (st) => {
    setEditingId(st.id);
    setForm({ ...st });
    setModalOpen(true);
  };

  const handleGroupChange = (gName) => {
    const g = groups.find((item) => item.name === gName);
    setForm((prev) => ({
      ...prev,
      groupName: gName,
      courseName: g ? g.courseName : prev.courseName,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      coins: Number(form.coins) || 0,
      joinedAt: form.joinedAt || new Date().toISOString().slice(0, 10),
    };
    if (editingId) {
      setStudents((prev) =>
        prev.map((s) => (s.id === editingId ? { ...payload, id: editingId } : s))
      );
      showToast('O‘quvchi ma’lumotlari yangilandi.', 'success');
    } else {
      setStudents((prev) => [{ ...payload, id: `s_${Date.now()}` }, ...prev]);
      showToast('Yangi o‘quvchi qo‘shildi.', 'success');
    }
    setModalOpen(false);
  };

  const adjustCoins = (id, delta) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, coins: Math.max(0, s.coins + delta) } : s))
    );
    showToast(`Coin balansi ${delta > 0 ? `+${delta}` : delta} o‘zgartirildi.`, 'success');
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    showToast('O‘quvchi ro‘yxatdan o‘chirildi.', 'warning');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <div style={{ position: 'relative', minWidth: 240 }}>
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
              placeholder="Ism yoki telefon..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="select"
            style={{ width: 'auto' }}
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
          >
            <option value="Barchasi">Barcha guruhlar</option>
            {groups.map((g) => (
              <option key={g.id} value={g.name}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        <button type="button" className="btn btn-primary" onClick={openAdd}>
          <PlusIcon size={17} />
          O‘quvchi qo‘shish
        </button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>F.I.Sh</th>
                <th>Telefon</th>
                <th>Guruh</th>
                <th>Coin balansi</th>
                <th>To‘lov holati</th>
                <th>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((st) => (
                <tr key={st.id}>
                  <td>
                    <strong>{st.name}</strong>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      {st.courseName}
                    </div>
                  </td>
                  <td>{st.phone}</td>
                  <td>
                    <span className="badge badge-primary">{st.groupName}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="badge badge-coin">
                        <CoinIcon size={12} /> {st.coins}
                      </span>
                      <button
                        type="button"
                        className="btn btn-sm btn-secondary"
                        style={{ padding: '3px 8px', fontSize: 12 }}
                        onClick={() => adjustCoins(st.id, 50)}
                        title="Coin qo‘shish"
                      >
                        +50
                      </button>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        st.paymentStatus === 'To‘langan'
                          ? 'badge-success'
                          : st.paymentStatus === 'Qisman'
                            ? 'badge-warning'
                            : 'badge-danger'
                      }`}
                    >
                      {st.paymentStatus}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => openEdit(st)}
                        title="Tahrirlash"
                      >
                        <EditIcon size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => handleDelete(st.id)}
                        title="O‘chirish"
                        style={{ color: 'var(--danger)' }}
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
                {editingId ? 'O‘quvchini tahrirlash' : 'Yangi o‘quvchi qo‘shish'}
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
                <label className="form-label">F.I.Sh</label>
                <input
                  className="input"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="grid grid-2" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Telefon</label>
                  <input
                    className="input"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Guruh</label>
                  <select
                    className="select"
                    value={form.groupName}
                    onChange={(e) => handleGroupChange(e.target.value)}
                  >
                    {groups.map((g) => (
                      <option key={g.id} value={g.name}>
                        {g.name} — {g.courseName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-2" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Coin balansi</label>
                  <input
                    className="input"
                    type="number"
                    value={form.coins}
                    onChange={(e) => setForm({ ...form, coins: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">To‘lov holati</label>
                  <select
                    className="select"
                    value={form.paymentStatus}
                    onChange={(e) => setForm({ ...form, paymentStatus: e.target.value })}
                  >
                    <option value="To‘langan">To‘langan</option>
                    <option value="Qisman">Qisman</option>
                    <option value="Kutilmoqda">Kutilmoqda</option>
                  </select>
                </div>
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
