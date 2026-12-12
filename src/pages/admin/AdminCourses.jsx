import { useState } from 'react';
import { useApp } from '../../context/useApp';
import { formatUZS } from '../../data/initialData';
import {
  CloseIcon,
  CoinIcon,
  EditIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from '../../components/Icons';

const emptyCourse = {
  title: '',
  category: 'Dasturlash',
  level: 'Boshlang‘ich',
  duration: '6 oy',
  lessons: 72,
  price: 1200000,
  coinReward: 250,
  mentor: '',
  description: '',
  badge: 'Yangi',
  active: true,
};

export function AdminCourses() {
  const { courses, setCourses, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyCourse);

  const filtered = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.mentor.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyCourse);
    setModalOpen(true);
  };

  const openEdit = (course) => {
    setEditingId(course.id);
    setForm({ ...course });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price) || 0,
      lessons: Number(form.lessons) || 0,
      coinReward: Number(form.coinReward) || 0,
    };

    if (editingId) {
      setCourses((prev) =>
        prev.map((c) => (c.id === editingId ? { ...payload, id: editingId } : c))
      );
      showToast('Kurs ma’lumotlari yangilandi.', 'success');
    } else {
      setCourses((prev) => [{ ...payload, id: `c_${Date.now()}` }, ...prev]);
      showToast('Yangi kurs qo‘shildi.', 'success');
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
    showToast('Kurs o‘chirildi.', 'warning');
  };

  const toggleActive = (id) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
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
            placeholder="Kurs nomi yoki mentor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button type="button" className="btn btn-primary" onClick={openAdd}>
          <PlusIcon size={17} />
          Yangi kurs qo‘shish
        </button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Kurs nomi</th>
                <th>Yo‘nalish</th>
                <th>Mentor</th>
                <th>Davomiyligi</th>
                <th>Narxi</th>
                <th>Coin bonus</th>
                <th>Holat</th>
                <th>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((course) => (
                <tr key={course.id}>
                  <td>
                    <strong>{course.title}</strong>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      {course.lessons} ta dars
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-primary">{course.category}</span>
                  </td>
                  <td>{course.mentor}</td>
                  <td>{course.duration}</td>
                  <td>
                    <strong>{formatUZS(course.price)}</strong>
                  </td>
                  <td>
                    <span className="badge badge-coin">
                      <CoinIcon size={12} /> +{course.coinReward}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className={`badge ${course.active ? 'badge-success' : 'badge-neutral'}`}
                      style={{ border: 'none', cursor: 'pointer' }}
                      onClick={() => toggleActive(course.id)}
                    >
                      {course.active ? 'Faol' : 'Nofaol'}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => openEdit(course)}
                        title="Tahrirlash"
                      >
                        <EditIcon size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => handleDelete(course.id)}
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
                {editingId ? 'Kursni tahrirlash' : 'Yangi kurs qo‘shish'}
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
                <label className="form-label">Kurs nomi</label>
                <input
                  className="input"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              <div className="grid grid-2" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Yo‘nalish</label>
                  <select
                    className="select"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="Dasturlash">Dasturlash</option>
                    <option value="Dizayn">Dizayn</option>
                    <option value="Mobil">Mobil</option>
                    <option value="AI & Data">AI &amp; Data</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Mentor</label>
                  <input
                    className="input"
                    required
                    value={form.mentor}
                    onChange={(e) => setForm({ ...form, mentor: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-3" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Davomiyligi</label>
                  <input
                    className="input"
                    required
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Narxi (so‘m)</label>
                  <input
                    className="input"
                    type="number"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Coin bonus</label>
                  <input
                    className="input"
                    type="number"
                    required
                    value={form.coinReward}
                    onChange={(e) => setForm({ ...form, coinReward: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Tavsif</label>
                <textarea
                  className="textarea"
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
