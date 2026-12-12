import { useState } from 'react';
import { useApp } from '../context/useApp';
import { CloseIcon, LogInIcon, ShieldIcon } from './Icons';

export function LoginModal({ isOpen, onClose, onSuccess }) {
  const { login } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(username, password);
    if (res.ok) {
      setError('');
      setUsername('');
      setPassword('');
      onSuccess?.();
      onClose();
    } else {
      setError(res.error);
    }
  };

  const handleQuickFill = () => {
    setUsername('salom');
    setPassword('0000');
    setError('');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        style={{ maxWidth: 420 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: 'var(--primary-soft)',
                color: 'var(--primary)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <ShieldIcon size={20} />
            </div>
            <div>
              <h3 className="modal-title">Tizimga kirish</h3>
              <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                CoddyCamp Admin &amp; O‘quvchi kabineti
              </span>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Yopish">
            <CloseIcon />
          </button>
        </div>

        <div
          style={{
            padding: '10px 12px',
            borderRadius: 10,
            background: 'var(--primary-soft)',
            border: '1px dashed var(--primary)',
            fontSize: 13,
            marginBottom: 16,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <span>
            Hammada login: <strong>salom</strong> • parol: <strong>0000</strong>
          </span>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={handleQuickFill}
          >
            To‘ldirish
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-group">
            <label className="form-label" htmlFor="login-user">
              Login
            </label>
            <input
              id="login-user"
              className="input"
              type="text"
              placeholder="salom"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-pass">
              Parol
            </label>
            <input
              id="login-pass"
              className="input"
              type="password"
              placeholder="0000"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <div
              style={{
                padding: '9px 12px',
                borderRadius: 9,
                background: 'var(--danger-soft)',
                color: 'var(--danger)',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: 4 }}>
            <LogInIcon size={18} />
            Kirish
          </button>
        </form>
      </div>
    </div>
  );
}
