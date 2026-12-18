/* ==========================================================================
   Jastiz — Interactive Scripts & Guestbook Handler
   ========================================================================== */

(function () {
  'use strict';

  // 1. Mobile Hamburger Navigation
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');

  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 2. Services Page: Filter Jadwal Open PO & Simulasi Biaya
  const filterButtons = document.querySelectorAll('[data-po-filter]');
  const poRows = document.querySelectorAll('[data-po-region]');

  if (filterButtons.length && poRows.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-po-filter');
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        poRows.forEach((row) => {
          const region = row.getAttribute('data-po-region');
          row.style.display = target === 'all' || region === target ? '' : 'none';
        });
      });
    });
  }

  const calcForm = document.getElementById('costSimForm');
  if (calcForm) {
    const priceInput = document.getElementById('simPrice');
    const feeRateInput = document.getElementById('simFeeRate');
    const shippingInput = document.getElementById('simShipping');
    const totalOut = document.getElementById('simTotalOut');
    const breakdownOut = document.getElementById('simBreakdownOut');

    const formatIDR = (num) =>
      'Rp ' + Math.round(num).toLocaleString('id-ID');

    const updateSim = () => {
      const price = Math.max(0, Number(priceInput.value) || 0);
      const feeRate = Math.max(0, Number(feeRateInput.value) || 0);
      const shipping = Math.max(0, Number(shippingInput.value) || 0);
      const fee = Math.max(price > 0 ? 35000 : 0, (price * feeRate) / 100);
      const total = price + fee + shipping;

      totalOut.textContent = formatIDR(total);
      breakdownOut.textContent =
        `Barang ${formatIDR(price)} + Fee Jastip ${formatIDR(fee)} + Ongkir ${formatIDR(shipping)}`;
    };

    [priceInput, feeRateInput, shippingInput].forEach((el) => {
      if (el) el.addEventListener('input', updateSim);
    });
    updateSim();
  }

  // 3. News Page: Article Detail Modal
  const newsModal = document.getElementById('newsModal');
  const closeModalBtn = document.getElementById('closeNewsModal');
  const modalBadge = document.getElementById('modalNewsBadge');
  const modalTitle = document.getElementById('modalNewsTitle');
  const modalMeta = document.getElementById('modalNewsMeta');
  const modalBody = document.getElementById('modalNewsBody');

  const articlesData = {
    'po-jepang': {
      badge: 'INFO TRIP JEPANG',
      title: 'Jadwal Open PO Jepang Musim Dingin & Rekomendasi Oleh-Oleh Populer',
      meta: '12 Desember 2026 • Tim Redaksi Jastiz',
      body:
        '<p>Memasuki puncak musim dingin di Tokyo dan Osaka, tim shopper Jastiz membuka rute Open PO Batch #18 hingga 24 Desember 2026. Fokus belanja meliputi gerai resmi Uniqlo Ginza, Don Quijote, Shibuya Sky Store, dan Pokémon Center Mega Tokyo.</p>' +
        '<p>Item yang paling banyak dititipkan bulan ini antara lain jaket Heattech Ultra Warm, snack Tokyo Banana edisi musim dingin, matcha Uji Kyoto kemasan kaleng, serta suvenir eksklusif karakter Sanrio dan Studio Ghibli.</p>' +
        '<p>Seluruh titipan dilengkapi foto struk pembelian asli dan video kondisi barang di store sebelum masuk ke koper bagasi berproteksi bubble wrap tebal.</p>'
    },
    'tips-skincare': {
      badge: 'PANDUAN AMAN',
      title: 'Tips Menitip Produk Skincare & Elektronik agar Aman di Pengiriman',
      meta: '08 Desember 2026 • Divisi Quality Control',
      body:
        '<p>Produk skincare berbahan cair/botol kaca serta perangkat elektronik kecil membutuhkan penanganan khusus saat transit udara. Di Jastiz, setiap botol serum atau toner dilapisi segel anti-bocor dan 3 lapis bubble wrap sebelum masuk kotak hard-case.</p>' +
        '<p>Untuk gadget atau aksesori elektronik dari Singapura dan Amerika Serikat, pastikan Anda meminta opsi asuransi bagasi dan foto nomor seri (serial number) di kasir gerai resmi.</p>' +
        '<p>Setelah tiba di hub Jakarta/Surabaya, barang kembali dicek ulang sebelum dikirim melalui ekspedisi berasuransi ke alamat Anda.</p>'
    },
    'promo-akhir-tahun': {
      badge: 'PROMO FEE JASTIP',
      title: 'Promo Diskon Fee Jastip Akhir Tahun untuk Kategori Fesyen',
      meta: '02 Desember 2026 • Promo & Komunitas',
      body:
        '<p>Rayakan belanja akhir tahun lebih hemat! Khusus pemesanan kategori fesyen, tas, dan sneakers dari rute Seoul, Singapura, dan Bangkok selama Desember 2026, nikmati potongan fee jastip hingga 20% untuk minimal 2 item titipan.</p>' +
        '<p>Promo berlaku otomatis saat Anda melakukan konfirmasi DP melalui WhatsApp resmi atau mencatat minat titipan pada menu Buku Tamu di halaman Hubungi Kami.</p>'
    },
    'rute-eropa-us': {
      badge: 'UPDATE RUTE',
      title: 'Pembukaan Rute Ekspres Eropa & Amerika Serikat untuk Kolektor Hobi',
      meta: '25 November 2026 • Tim Operasional Global',
      body:
        '<p>Mulai kuartal ini, Jastiz menambah frekuensi keberangkatan ke Paris, London, dan New York menjadi 2 kali per bulan untuk memenuhi tingginya permintaan parfum niche, buku impor, vinyl musik, dan sneakers edisi terbatas.</p>' +
        '<p>Estimasi waktu tiba di Indonesia berkisar 10–14 hari kerja setelah tanggal tutup PO dengan pelacakan status berkala via grup update pelanggan.</p>'
    }
  };

  if (newsModal) {
    document.querySelectorAll('[data-article-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-article-id');
        const item = articlesData[id];
        if (!item) return;

        modalBadge.textContent = item.badge;
        modalTitle.textContent = item.title;
        modalMeta.textContent = item.meta;
        modalBody.innerHTML = item.body;
        newsModal.classList.add('open');
        newsModal.setAttribute('aria-hidden', 'false');
      });
    });

    const closeModal = () => {
      newsModal.classList.remove('open');
      newsModal.setAttribute('aria-hidden', 'true');
    };

    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    newsModal.addEventListener('click', (e) => {
      if (e.target === newsModal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && newsModal.classList.contains('open')) closeModal();
    });
  }

  // 4. Contact & Guestbook Page (Validation + Online API / LocalStorage Fallback)
  const guestForm = document.getElementById('guestbookForm');
  const guestListEl = document.getElementById('guestbookList');
  const guestAlertEl = document.getElementById('guestbookAlert');
  const guestCountEl = document.getElementById('guestbookCount');
  const STORAGE_KEY = 'jastiz_guestbook_v1';
  const API_URL = 'api/crud.php?resource=buku_tamu';

  const defaultGuests = [
    {
      nama: 'Nadia Kusuma',
      email: 'nadia.kusuma@example.com',
      no_telp: '081234567890',
      catatan: 'Tertarik ikut PO Jepang untuk skincare & Uniqlo.',
      created_at: '2026-12-14 10:15'
    },
    {
      nama: 'Rizky Pratama',
      email: 'rizky.pratama@example.com',
      no_telp: '085678901234',
      catatan: 'Mohon info jadwal Open PO Sneakers Korea Selatan.',
      created_at: '2026-12-15 16:40'
    }
  ];

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const getLocalGuests = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultGuests));
        return defaultGuests;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : defaultGuests;
    } catch (_) {
      return defaultGuests;
    }
  };

  const saveLocalGuest = (entry) => {
    const list = getLocalGuests();
    list.unshift(entry);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (_) {
      // Abaikan jika storage dibatasi
    }
    return list;
  };

  const renderGuests = (entries) => {
    if (!guestListEl) return;
    if (guestCountEl) {
      guestCountEl.textContent = `${entries.length} Tamu`;
    }
    if (!entries.length) {
      guestListEl.innerHTML =
        '<p class="text-muted">Belum ada catatan tamu. Jadilah yang pertama mengisi Buku Tamu!</p>';
      return;
    }

    guestListEl.innerHTML = entries
      .map(
        (item) => `
      <article class="feed-item" style="align-items:flex-start; flex-direction:column; gap:0.35rem;">
        <div style="display:flex; width:100%; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <strong style="font-size:0.98rem;">${escapeHtml(item.nama)}</strong>
          <span class="feed-badge bg-mint text-ink">${escapeHtml(item.created_at || 'Baru saja')}</span>
        </div>
        <div class="feed-item-sub">
          ${escapeHtml(item.email)} &bull; ${escapeHtml(item.no_telp)}
        </div>
        ${
          item.catatan
            ? `<p style="margin:0.25rem 0 0; font-size:0.88rem; color:rgba(255,255,255,0.88);">${escapeHtml(item.catatan)}</p>`
            : ''
        }
      </article>`
      )
      .join('');
  };

  const loadGuests = async () => {
    if (!guestListEl) return;
    try {
      const res = await fetch(API_URL, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const json = await res.json();
        if (json && json.success && Array.isArray(json.data)) {
          renderGuests(json.data);
          return;
        }
      }
    } catch (_) {
      // Fallback otomatis ke localStorage pada static hosting
    }
    renderGuests(getLocalGuests());
  };

  const showAlert = (type, message) => {
    if (!guestAlertEl) return;
    guestAlertEl.className = `alert-box show ${type === 'success' ? 'alert-success' : 'alert-error'}`;
    guestAlertEl.textContent = message;
  };

  const setFieldError = (inputEl, errorEl, msg) => {
    if (!inputEl || !errorEl) return;
    if (msg) {
      inputEl.classList.add('is-invalid');
      errorEl.textContent = msg;
    } else {
      inputEl.classList.remove('is-invalid');
      errorEl.textContent = '';
    }
  };

  if (guestForm) {
    loadGuests();

    guestForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const namaEl = document.getElementById('guestName');
      const emailEl = document.getElementById('guestEmail');
      const phoneEl = document.getElementById('guestPhone');
      const noteEl = document.getElementById('guestNote');
      const submitBtn = document.getElementById('guestSubmitBtn');

      const errNama = document.getElementById('errName');
      const errEmail = document.getElementById('errEmail');
      const errPhone = document.getElementById('errPhone');

      const nama = namaEl.value.trim();
      const email = emailEl.value.trim();
      const noTelp = phoneEl.value.trim();
      const catatan = noteEl ? noteEl.value.trim() : '';

      let valid = true;

      if (nama.length < 3) {
        setFieldError(namaEl, errNama, 'Nama lengkap wajib diisi (minimal 3 karakter).');
        valid = false;
      } else {
        setFieldError(namaEl, errNama, '');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(email)) {
        setFieldError(emailEl, errEmail, 'Masukkan alamat email yang valid (contoh: nama@domain.com).');
        valid = false;
      } else {
        setFieldError(emailEl, errEmail, '');
      }

      const digitsOnly = noTelp.replace(/[\s\-()]/g, '');
      const phoneRegex = /^(\+62|62|0)[0-9]{7,13}$/;
      if (!phoneRegex.test(digitsOnly)) {
        setFieldError(phoneEl, errPhone, 'Nomor telepon wajib valid (8–15 digit, diawali 08 / +62).');
        valid = false;
      } else {
        setFieldError(phoneEl, errPhone, '');
      }

      if (!valid) {
        showAlert('error', 'Mohon periksa kembali kolom wajib pada formulir Buku Tamu.');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Mengirim...';

      const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
      const payload = {
        nama,
        email,
        no_telp: noTelp,
        catatan,
        created_at: nowStr
      };

      let savedToServer = false;
      try {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const json = await res.json();
          if (json && json.success) {
            savedToServer = true;
          }
        }
      } catch (_) {
        savedToServer = false;
      }

      if (!savedToServer) {
        saveLocalGuest(payload);
      }

      await loadGuests();
      guestForm.reset();
      showAlert(
        'success',
        savedToServer
          ? `Terima kasih, ${nama}! Data Buku Tamu Anda telah tersimpan ke database server.`
          : `Terima kasih, ${nama}! Data Buku Tamu Anda berhasil dikirim dan dicatat.`
      );

      submitBtn.disabled = false;
      submitBtn.textContent = 'Kirim Buku Tamu →';
    });
  }
})();
