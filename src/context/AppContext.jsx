import { useEffect, useState } from 'react';
import { AppContext } from './useApp';
import {
  getCourseImage,
  initialCourses,
  initialGroups,
  initialPayments,
  initialPromoCodes,
  initialStudents,
} from '../data/initialData';

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => loadState('coddy_theme', 'dark'));
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    loadState('coddy_auth', false)
  );
  const [userCoins, setUserCoins] = useState(() => loadState('coddy_user_coins', 1250));

  const [courses, setCourses] = useState(() =>
    loadState('coddy_courses', initialCourses).map((c) => ({
      ...c,
      image: getCourseImage(c),
    }))
  );
  const [groups, setGroups] = useState(() => loadState('coddy_groups', initialGroups));
  const [students, setStudents] = useState(() => loadState('coddy_students', initialStudents));
  const [payments, setPayments] = useState(() => loadState('coddy_payments', initialPayments));
  const [promoCodes, setPromoCodes] = useState(() =>
    loadState('coddy_promos', initialPromoCodes)
  );
  const [coinOrders, setCoinOrders] = useState(() => loadState('coddy_coin_orders', []));
  const [inquiries, setInquiries] = useState(() => loadState('coddy_inquiries', []));
  const [usedCoinPromos, setUsedCoinPromos] = useState(() =>
    loadState('coddy_used_coin_promos', [])
  );

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('coddy_theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('coddy_auth', JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('coddy_user_coins', JSON.stringify(userCoins));
  }, [userCoins]);

  useEffect(() => {
    localStorage.setItem('coddy_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('coddy_groups', JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    localStorage.setItem('coddy_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('coddy_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('coddy_promos', JSON.stringify(promoCodes));
  }, [promoCodes]);

  useEffect(() => {
    localStorage.setItem('coddy_coin_orders', JSON.stringify(coinOrders));
  }, [coinOrders]);

  useEffect(() => {
    localStorage.setItem('coddy_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('coddy_used_coin_promos', JSON.stringify(usedCoinPromos));
  }, [usedCoinPromos]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (message, type = 'success') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const login = (username, password) => {
    const cleanUser = username.trim().toLowerCase();
    const cleanPass = password.trim();
    if (cleanUser === 'salom' && cleanPass === '0000') {
      setIsAuthenticated(true);
      showToast('Xush kelibsiz! Tizimga muvaffaqiyatli kirdingiz.', 'success');
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Login yoki parol noto‘g‘ri! (Login: salom, Parol: 0000)',
    };
  };

  const logout = () => {
    setIsAuthenticated(false);
    showToast('Tizimdan chiqildi.', 'warning');
  };

  const validatePromoCode = (rawCode, target = 'Barchasi', baseAmount = 0) => {
    const normalized = (rawCode || '').trim().toUpperCase();
    if (!normalized) {
      return { valid: false, message: 'Promo kodni kiriting.' };
    }

    const promo = promoCodes.find((p) => p.code.toUpperCase() === normalized);
    if (!promo) {
      return { valid: false, message: `"${normalized}" promo kodi topilmadi.` };
    }
    if (!promo.active) {
      return { valid: false, message: 'Bu promo kod hozircha faol emas.' };
    }
    if (promo.usedCount >= promo.maxUses) {
      return { valid: false, message: 'Promo kod limiti tugagan.' };
    }
    const today = new Date().toISOString().slice(0, 10);
    if (promo.expiresAt && promo.expiresAt < today) {
      return { valid: false, message: 'Promo kod muddati tugagan.' };
    }
    if (promo.target !== 'Barchasi' && target !== 'Barchasi' && promo.target !== target) {
      return {
        valid: false,
        message: `Bu promo kod faqat "${promo.target}" bo‘limi uchun amal qiladi.`,
      };
    }

    let discountAmount = 0;
    let coinBonus = 0;

    if (promo.type === 'percent') {
      discountAmount = Math.round((baseAmount * promo.value) / 100);
    } else if (promo.type === 'fixed') {
      discountAmount = Math.min(baseAmount, promo.value);
    } else if (promo.type === 'coin') {
      coinBonus = promo.value;
    }

    const finalAmount = Math.max(0, baseAmount - discountAmount);

    return {
      valid: true,
      promo,
      discountAmount,
      finalAmount,
      coinBonus,
      message:
        promo.type === 'coin'
          ? `+${promo.value} Coin bonus faollashtirildi!`
          : promo.type === 'percent'
            ? `${promo.value}% chegirma qo‘llanildi!`
            : `${promo.value.toLocaleString('uz-UZ')} so‘m chegirma qo‘llanildi!`,
    };
  };

  const incrementPromoUsage = (rawCode) => {
    const normalized = (rawCode || '').trim().toUpperCase();
    if (!normalized) return;
    setPromoCodes((prev) =>
      prev.map((p) =>
        p.code.toUpperCase() === normalized ? { ...p, usedCount: p.usedCount + 1 } : p
      )
    );
  };

  const claimCoinPromo = (rawCode) => {
    const normalized = (rawCode || '').trim().toUpperCase();
    if (usedCoinPromos.includes(normalized)) {
      return { ok: false, message: 'Bu promo koddan allaqachon foydalangansiz.' };
    }
    const check = validatePromoCode(normalized, 'Coinshop', 0);
    if (!check.valid) {
      return { ok: false, message: check.message };
    }
    if (check.promo.type !== 'coin') {
      return {
        ok: false,
        message: 'Bu promo kod kurs to‘lovlari uchun. Coinshop uchun COIN100 kodini sinab ko‘ring.',
      };
    }
    setUserCoins((c) => c + check.coinBonus);
    setUsedCoinPromos((prev) => [...prev, normalized]);
    incrementPromoUsage(normalized);
    showToast(`+${check.coinBonus} Coin hisobingizga qo‘shildi!`, 'success');
    return { ok: true, message: `+${check.coinBonus} Coin qo‘shildi!` };
  };

  const purchaseCoinProduct = (product) => {
    if (userCoins < product.coins) {
      showToast('Coin balansingiz yetarli emas!', 'error');
      return false;
    }
    setUserCoins((c) => c - product.coins);
    const order = {
      id: `ord_${Date.now()}`,
      productTitle: product.title,
      emoji: product.emoji,
      coinsSpent: product.coins,
      date: new Date().toISOString().slice(0, 10),
      status: 'Buyurtma qabul qilindi',
    };
    setCoinOrders((prev) => [order, ...prev]);
    showToast(`"${product.title}" muvaffaqiyatli xarid qilindi!`, 'success');
    return true;
  };

  const enrollInCourse = ({ studentName, phone, course, promoCode }) => {
    let discount = 0;
    let appliedCode = '';
    let bonusCoins = course.coinReward || 0;

    if (promoCode && promoCode.trim()) {
      const check = validatePromoCode(promoCode, 'Kurslar', course.price);
      if (check.valid) {
        discount = check.discountAmount;
        appliedCode = check.promo.code;
        bonusCoins += check.coinBonus;
        incrementPromoUsage(appliedCode);
      }
    }

    const finalAmount = Math.max(0, course.price - discount);
    const matchingGroup = groups.find((g) => g.courseId === course.id);
    const groupName = matchingGroup ? matchingGroup.name : 'Yangi guruh';

    const newStudent = {
      id: `s_${Date.now()}`,
      name: studentName,
      phone,
      groupName,
      courseName: course.title,
      coins: bonusCoins,
      paymentStatus: 'To‘langan',
      joinedAt: new Date().toISOString().slice(0, 10),
    };

    const newPayment = {
      id: `pay_${Date.now()}`,
      studentName,
      groupName,
      amount: course.price,
      promoCode: appliedCode,
      discount,
      finalAmount,
      method: 'Online',
      date: new Date().toISOString().slice(0, 10),
      status: 'Tasdiqlangan',
    };

    setStudents((prev) => [newStudent, ...prev]);
    setPayments((prev) => [newPayment, ...prev]);
    setUserCoins((c) => c + (course.coinReward || 100));
    showToast(
      `Tabriklaymiz! "${course.title}" kursiga yozildingiz (+${course.coinReward} Coin).`,
      'success'
    );
  };

  const addInquiry = (inquiry) => {
    const newItem = {
      id: `inq_${Date.now()}`,
      ...inquiry,
      date: new Date().toISOString().slice(0, 10),
    };
    setInquiries((prev) => [newItem, ...prev]);
    showToast('Murojaatingiz yuborildi! Tez orada bog‘lanamiz.', 'success');
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        isAuthenticated,
        login,
        logout,
        userCoins,
        setUserCoins,
        courses,
        setCourses,
        groups,
        setGroups,
        students,
        setStudents,
        payments,
        setPayments,
        promoCodes,
        setPromoCodes,
        coinOrders,
        inquiries,
        toasts,
        showToast,
        dismissToast,
        validatePromoCode,
        incrementPromoUsage,
        claimCoinPromo,
        purchaseCoinProduct,
        enrollInCourse,
        addInquiry,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
