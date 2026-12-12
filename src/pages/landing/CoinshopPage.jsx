import { useState } from 'react';
import { useApp } from '../../context/useApp';
import { coinShopProducts } from '../../data/initialData';
import { CoinIcon, GiftIcon, SparklesIcon, TagIcon } from '../../components/Icons';

export function CoinshopPage({ onOpenLogin }) {
  const {
    isAuthenticated,
    userCoins,
    claimCoinPromo,
    purchaseCoinProduct,
    coinOrders,
    promoCodes,
  } = useApp();

  const [category, setCategory] = useState('Barchasi');
  const [promoCode, setPromoCode] = useState('');
  const [promoFeedback, setPromoFeedback] = useState(null);

  const categories = ['Barchasi', ...new Set(coinShopProducts.map((p) => p.category))];
  const filtered =
    category === 'Barchasi'
      ? coinShopProducts
      : coinShopProducts.filter((p) => p.category === category);

  const coinPromos = promoCodes.filter(
    (p) => p.active && p.type === 'coin' && (p.target === 'Coinshop' || p.target === 'Barchasi')
  );

  const handleClaimPromo = (e) => {
    e.preventDefault();
    const res = claimCoinPromo(promoCode);
    setPromoFeedback(res);
    if (res.ok) setPromoCode('');
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      {/* Top Hero / Balance Bar */}
      <div
        className="card"
        style={{
          padding: 24,
          marginBottom: 28,
          background:
            'linear-gradient(135deg, rgba(245, 158, 11, 0.14), rgba(79, 70, 229, 0.12))',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <div>
          <span className="badge badge-coin" style={{ marginBottom: 8 }}>
            <GiftIcon size={13} /> CoddyCamp Do‘koni
          </span>
          <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800 }}>Coinshop</h1>
          <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', fontSize: 14.5 }}>
            Darslarda topgan Coinlaringizni real IT gadjetlar, kiyimlar va vaucherlarga
            almashtiring.
          </p>
        </div>

        <div className="media-frame" style={{ height: 155 }}>
          <img src="/images/coinshop-react.jpg" alt="CoddyCamp Coinshop" />
        </div>

        <div
          className="card"
          style={{
            padding: '16px 22px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            minWidth: 230,
          }}
        >
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 13,
              background: 'var(--coin-soft)',
              color: 'var(--coin)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <CoinIcon size={24} />
          </div>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Sizning balansingiz</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--coin)' }}>
              {userCoins.toLocaleString('uz-UZ')} Coin
            </div>
            {!isAuthenticated && (
              <button
                type="button"
                onClick={onOpenLogin}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: 'var(--primary)',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Kabinetga kirish (salom / 0000) →
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Promo Code for Bonus Coins */}
      <div
        className="card"
        style={{
          padding: 20,
          marginBottom: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
            <TagIcon size={17} />
            Bonus Coin promo kodingiz bormi?
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
            {coinPromos.length > 0 ? (
              <>
                Faol Coin promo kod:{' '}
                <span
                  className="code-chip"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setPromoCode(coinPromos[0].code)}
                >
                  {coinPromos[0].code}
                </span>{' '}
                (+{coinPromos[0].value} Coin)
              </>
            ) : (
              'Admin paneldan yaratilgan Coin promo kodlarini bu yerda faollashtiring.'
            )}
          </div>
        </div>

        <form
          onSubmit={handleClaimPromo}
          style={{ display: 'flex', gap: 8, flex: '1 1 280px', maxWidth: 400 }}
        >
          <input
            className="input"
            placeholder="Promo kod (masalan: COIN100)"
            value={promoCode}
            onChange={(e) => {
              setPromoCode(e.target.value.toUpperCase());
              setPromoFeedback(null);
            }}
          />
          <button type="submit" className="btn btn-coin">
            <SparklesIcon size={16} />
            Faollashtirish
          </button>
        </form>

        {promoFeedback && (
          <div
            style={{
              width: '100%',
              fontSize: 13,
              fontWeight: 600,
              color: promoFeedback.ok ? 'var(--success)' : 'var(--danger)',
            }}
          >
            {promoFeedback.message}
          </div>
        )}
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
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

      {/* Products Grid */}
      <div className="grid grid-4" style={{ marginBottom: 36 }}>
        {filtered.map((product, idx) => {
          const canBuy = userCoins >= product.coins;
          const cardGradients = [
            'linear-gradient(135deg, rgba(99,102,241,0.28), rgba(56,189,248,0.18))',
            'linear-gradient(135deg, rgba(16,185,129,0.28), rgba(6,182,212,0.18))',
            'linear-gradient(135deg, rgba(245,158,11,0.28), rgba(239,68,68,0.16))',
            'linear-gradient(135deg, rgba(168,85,247,0.28), rgba(236,72,153,0.18))',
            'linear-gradient(135deg, rgba(14,165,233,0.28), rgba(79,70,229,0.18))',
            'linear-gradient(135deg, rgba(236,72,153,0.26), rgba(245,158,11,0.18))',
            'linear-gradient(135deg, rgba(59,130,246,0.28), rgba(16,185,129,0.18))',
            'linear-gradient(135deg, rgba(251,191,36,0.28), rgba(139,92,246,0.18))',
          ];
          return (
            <div
              key={product.id}
              className="card card-hover"
              style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <div
                style={{
                  height: 124,
                  borderRadius: 12,
                  background: cardGradients[idx % cardGradients.length],
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 52,
                  position: 'relative',
                }}
              >
                <span>{product.emoji}</span>
                <span
                  className="badge badge-primary"
                  style={{ position: 'absolute', top: 10, left: 10 }}
                >
                  {product.category}
                </span>
                <span
                  className="badge badge-neutral"
                  style={{ position: 'absolute', top: 10, right: 10 }}
                >
                  {product.stock} dona
                </span>
              </div>

              <div>
                <h3 style={{ margin: '0 0 5px', fontSize: 16, fontWeight: 700 }}>
                  {product.title}
                </h3>
                <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-muted)' }}>
                  {product.description}
                </p>
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: 12,
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <span style={{ fontWeight: 800, color: 'var(--coin)', fontSize: 15.5 }}>
                  {product.coins} Coin
                </span>
                <button
                  type="button"
                  className={`btn btn-sm ${canBuy ? 'btn-coin' : 'btn-secondary'}`}
                  disabled={!canBuy}
                  onClick={() => purchaseCoinProduct(product)}
                >
                  {canBuy ? 'Sotib olish' : 'Coin yetarli emas'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Order History */}
      {coinOrders.length > 0 && (
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ margin: '0 0 14px', fontSize: 18 }}>Xaridlar tarixi</h3>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Mahsulot</th>
                  <th>Sarflangan Coin</th>
                  <th>Sana</th>
                  <th>Holat</th>
                </tr>
              </thead>
              <tbody>
                {coinOrders.map((ord) => (
                  <tr key={ord.id}>
                    <td>
                      <span style={{ marginRight: 8 }}>{ord.emoji}</span>
                      <strong>{ord.productTitle}</strong>
                    </td>
                    <td style={{ color: 'var(--coin)', fontWeight: 700 }}>
                      -{ord.coinsSpent} Coin
                    </td>
                    <td>{ord.date}</td>
                    <td>
                      <span className="badge badge-success">{ord.status}</span>
                    </td>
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
