import { useState } from 'react';
import { useApp } from '../../context/useApp';
import { CloseIcon, EditIcon, PlusIcon, SearchIcon, TrashIcon } from '../../components/Icons';

const emptyGroup = {
  name: '',
  courseId: '',
  courseName: '',
  mentor: '',
  schedule: 'Du-Chor-Ju • 18:30',
  room: '301-xona',
  studentsCount: 10,
  capacity: 16,
  status: 'Qabul ochiq',
};

export function AdminGroups() {
  const { groups, setGroups, courses, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Barchasi');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyGroup);

  const filtered = groups.filter((g) => {
    const matchStatus = statusFilter === 'Barchasi' || g.status === statusFilter;
    const matchSearch =
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.courseName.toLowerCase().includes(search.toLowerCase()) ||
      g.mentor.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const openAdd = () => {
    const firstCourse = courses[0];
    setEditingId(null);
    setForm({
      ...emptyGroup,
      courseId: firstCourse?.id || '',
      courseName: firstCourse?.title || '',
      mentor: firstCourse?.mentor || '',
    });
    setModalOpen(true);
  };

  const openEdit = (g) => {
    setEditingId(g.id);
    setForm({ ...g });
    setModalOpen(true);
  };

  const handleCourseChange = (courseId) => {
    const c = courses.find((item) => item.id === courseId);
    setForm((prev) => ({
      ...prev,
      courseId,
      courseName: c ? c.title : prev.courseName,
      mentor: c ? c.mentor : prev.mentor,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      studentsCount: Number(form.studentsCount) || 0,
      capacity: Number(form.capacity) || 15,
    };
    if (editingId) {
      setGroups((prev) =>
        prev.map((g) => (g.id === editingId ? { ...payload, id: editingId } : g))
      );
      showToast('Guruh ma’lumotlari yangilandi.', 'success');
    } else {
      setGroups((prev) => [{ ...payload, id: `g_${Date.now()}` }, ...prev]);
      showToast('Yangi guruh yaratildi.', 'success');
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    setGroups((prev) => prev.filter((g) => g.id !== id));
    showToast('Guruh o‘chirildi.', 'warning');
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
              placeholder="Guruh, kurs yoki mentor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {['Barchasi', 'Faol', 'Qabul ochiq', 'Yakunlangan'].map((st) => (
            <button
              key={st}
              type="button"
              className={`btn btn-sm ${statusFilter === st ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setStatusFilter(st)}
            >
              {st}
            </button>
          ))}
        </div>

        <button type="button" className="btn btn-primary" onClick={openAdd}>
          <PlusIcon size={17} />
          Yangi guruh
        </button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Guruh</th>
                <th>Kurs</th>
                <th>Mentor</th>
                <th>Jadval &amp; Xona</th>
                <th>O‘quvchilar</th>
                <th>Holat</th>
                <th>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((g) => {
                const ratio = Math.min(100, Math.round((g.studentsCount / g.capacity) * 100));
                return (
                  <tr key={g.id}>
                    <td>
                      <strong style={{ fontSize: 15 }}>{g.name}</strong>
                    </td>
                    <td>{g.courseName}</td>
                    <td>{g.mentor}</td>
                    <td>
                      <div>{g.schedule}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{g.room}</div>
                    </td>
                    <td style={{ minWidth: 140 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                        {g.studentsCount} / {g.capacity}
                      </div>
                      <div
                        style={{
                          height: 6,
                          borderRadius: 99,
                          background: 'var(--bg-subtle)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${ratio}%`,
                            height: '100%',
                            background: 'var(--primary)',
                          }}
                        />
                      </div>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          g.status === 'Faol'
                            ? 'badge-success'
                            : g.status === 'Qabul ochiq'
                              ? 'badge-accent'
                              : 'badge-neutral'
                        }`}
                      >
                        {g.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => openEdit(g)}
                          title="Tahrirlash"
                        >
                          <EditIcon size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => handleDelete(g.id)}
                          title="O‘chirish"
                          style={{ color: 'var(--danger)' }}
                        >
                          <TrashIcon size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {editingId ? 'Guruhni tahrirlash' : 'Yangi guruh ochish'}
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
              <div className="grid grid-2" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Guruh nomi</label>
                  <input
                    className="input"
                    required
                    placeholder="Masalan: FE-15"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Holat</label>
                  <select
                    className="select"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    <option value="Qabul ochiq">Qabul ochiq</option>
                    <option value="Faol">Faol</option>
                    <option value="Yakunlangan">Yakunlangan</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Kurs</label>
                <select
                  className="select"
                  value={form.courseId}
                  onChange={(e) => handleCourseChange(e.target.value)}
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-2" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Mentor</label>
                  <input
                    className="input"
                    required
                    value={form.mentor}
                    onChange={(e) => setForm({ ...form, mentor: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Xona</label>
                  <input
                    className="input"
                    required
                    value={form.room}
                    onChange={(e) => setForm({ ...form, room: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-3" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Jadval</label>
                  <input
                    className="input"
                    required
                    value={form.schedule}
                    onChange={(e) => setForm({ ...form, schedule: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">O‘quvchi soni</label>
                  <input
                    className="input"
                    type="number"
                    value={form.studentsCount}
                    onChange={(e) => setForm({ ...form, studentsCount: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Sig‘im</label>
                  <input
                    className="input"
                    type="number"
                    value={form.capacity}
                    onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                  />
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
