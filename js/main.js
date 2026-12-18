document.addEventListener('DOMContentLoaded', () => {
  const API_ENDPOINT = 'api/crud.php';
  const LOCAL_DB_KEY = 'titipglobal_full_db_v2';

  const DEFAULT_DATA = {
    beranda: [
      {
        id: 1,
        judul: 'Tokyo & Osaka Shopping Run',
        subjudul: 'Skincare Jepang, sneakers terbatas, matcha Uji & elektronik ringan',
        negara_rute: 'Jepang (Tokyo & Osaka)',
        jadwal_trip: '18 – 24 Des 2026',
        estimasi_tiba: '26 Desember 2026',
        status_badge: 'LIVE TRIP',
        deskripsi: 'Pembelian langsung di Shibuya, Ginza, Don Quijote, dan Akihabara lengkap dengan struk asli.'
      },
      {
        id: 2,
        judul: 'Seoul K-Beauty & Fashion Drop',
        subjudul: 'Olive Young bestseller, fashion Hongdae & merchandise resmi',
        negara_rute: 'Korea Selatan (Seoul)',
        jadwal_trip: '22 – 28 Des 2026',
        estimasi_tiba: '2 Januari 2027',
        status_badge: 'OPEN PO',
        deskripsi: 'Titip produk perawatan kulit Korea, pakaian kasual, dan rilisan terbatas dengan dokumentasi real-time.'
      }
    ],
    tentang: [
      { id: 1, kategori: 'keunggulan', urutan: 1, judul: 'Transparansi Kurs & Fee', deskripsi: 'Rincian harga store, kurs acuan, dan biaya jasa titip diinformasikan jelas sebelum pembayaran.' },
      { id: 2, kategori: 'keunggulan', urutan: 2, judul: 'Bukti Struk & Foto Store', deskripsi: 'Setiap barang difoto langsung di rak gerai resmi beserta struk transaksi sebelum dikemas.' },
      { id: 3, kategori: 'keunggulan', urutan: 3, judul: 'Pengemasan Aman Lintas Negara', deskripsi: 'Menggunakan bubble wrap berlapis dan pelindung sudut untuk barang pecah belah atau koleksi.' },
      { id: 4, kategori: 'alur_kerja', urutan: 1, judul: 'Kirim Detail Barang', deskripsi: 'Kirim nama produk, link resmi, atau foto item yang ingin dititip beserta negara asal.' },
      { id: 5, kategori: 'alur_kerja', urutan: 2, judul: 'Konfirmasi Estimasi Biaya', deskripsi: 'Terima rincian total estimasi termasuk fee jastip dan ongkos kirim domestik.' },
      { id: 6, kategori: 'alur_kerja', urutan: 3, judul: 'Pembelian & Konsolidasi', deskripsi: 'Shopper membelanjakan pesanan di negara tujuan dan memproses pengiriman ke hub Indonesia.' },
      { id: 7, kategori: 'alur_kerja', urutan: 4, judul: 'Pengiriman ke Alamat Anda', deskripsi: 'Barang lolos pengecekan hub dan dikirim ke alamat tujuan atau diambil langsung.' }
    ],
    layanan: [
      {
        id: 1,
        negara: 'Jepang',
        filter_key: 'jepang',
        judul_layanan: 'Jastip Skincare, Sneakers & Koleksi Jepang',
        deskripsi: 'Meliputi produk Shiseido, Anessa, Onitsuka Tiger, UNIQLO Japan Exclusive, hingga camilan khas Tokyo.',
        estimasi_fee: 'Mulai 10% – 15%',
        jadwal_po: '22 Desember 2026',
        status_po: 'Open PO'
      },
      {
        id: 2,
        negara: 'Korea Selatan',
        filter_key: 'korea',
        judul_layanan: 'Jastip Olive Young, Fashion & K-Merch',
        deskripsi: 'Belanja langsung di Myeongdong & Hongdae untuk skincare Korea, Marithe, Gentle Monster, dan rilisan resmi.',
        estimasi_fee: 'Mulai Rp35.000 / item',
        jadwal_po: '28 Desember 2026',
        status_po: 'Open PO'
      },
      {
        id: 3,
        negara: 'Singapura',
        filter_key: 'singapura',
        judul_layanan: 'Jastip Kilat Singapura (3 Hari Tiba)',
        deskripsi: 'Cocok untuk kebutuhan cepat seperti alas kaki, parfum gerai resmi, dan camilan khas Singapura.',
        estimasi_fee: 'Mulai 10% harga struk',
        jadwal_po: 'Setiap Jumat',
        status_po: 'Fast Trip'
      },
      {
        id: 4,
        negara: 'Eropa',
        filter_key: 'eropa',
        judul_layanan: 'Jastip Luxury Goods & Parfum Eropa',
        deskripsi: 'Pembelian langsung di butik resmi Paris dan Milan lengkap dengan kelengkapan asli dan bukti transaksi.',
        estimasi_fee: 'Flat / Per item',
        jadwal_po: '10 Januari 2027',
        status_po: 'Jadwal Berikutnya'
      },
      {
        id: 5,
        negara: 'Thailand',
        filter_key: 'eropa',
        judul_layanan: 'Jastip Fashion Bangkok & Camilan Viral',
        deskripsi: 'Titip produk fesyen lokal Bangkok, perawatan tubuh, serta aneka snack khas Thailand.',
        estimasi_fee: 'Mulai Rp20.000 / item',
        jadwal_po: '25 Desember 2026',
        status_po: 'Open PO'
      }
    ],
    lokasi: [
      {
        id: 1,
        tipe_lokasi: 'HUB UTAMA',
        nama_lokasi: 'Surabaya Hub (Jawa Timur)',
        alamat: 'Jl. Raya Darmo Permai Selatan No. 48, Dukuh Pakis, Surabaya 60226',
        jam_operasional: 'Senin – Sabtu, 09.00 – 18.00 WIB',
        catatan_layanan: 'Self-pickup, QC barang, & pengiriman nasional',
        koordinat: '-7.2850, 112.7000'
      },
      {
        id: 2,
        tipe_lokasi: 'DROP POINT',
        nama_lokasi: 'Jakarta Selatan Drop Point',
        alamat: 'Jl. Senopati No. 72, Kebayoran Baru, Jakarta Selatan 12190',
        jam_operasional: 'Senin – Jumat, 10.00 – 17.00 WIB',
        catatan_layanan: 'Konsolidasi kargo udara & kurir instan Jabodetabek',
        koordinat: '-6.2382, 106.8087'
      }
    ],
    berita: [
      {
        id: 1,
        kategori: 'Info Trip',
        judul: 'Jadwal Open PO Akhir Tahun Jepang & Korea Resmi Dibuka',
        ringkasan: 'Kuota bagasi tambahan dibuka untuk periode akhir tahun dengan update status pembelian berkala.',
        tanggal_terbit: '2026-12-10',
        penulis: 'Tim Redaksi TitipGlobal'
      },
      {
        id: 2,
        kategori: 'Panduan',
        judul: 'Tips Memilih Produk Cairan & Parfum Agar Aman di Penerbangan',
        ringkasan: 'Panduan ukuran kemasan, pengamanan tutup botol, dan packing berlapis untuk produk cair.',
        tanggal_terbit: '2026-12-03',
        penulis: 'Tim Operasional Hub'
      },
      {
        id: 3,
        kategori: 'Promo Store',
        judul: 'Rekomendasi Produk Favorit Musim Dingin di Seoul & Tokyo',
        ringkasan: 'Ringkasan item populer yang sering dicari penitip pada periode liburan akhir tahun.',
        tanggal_terbit: '2026-11-25',
        penulis: 'Tim Shopper Luar Negeri'
      }
    ],
    buku_tamu: [
      {
        id: 1,
        nama: 'Nadya Kusuma',
        email: 'nadya.kusuma@example.com',
        no_telp: '081288901122',
        catatan: 'Tertarik ikut PO skincare Jepang Batch #18.'
      },
      {
        id: 2,
        nama: 'Dimas Pratama',
        email: 'dimas.pratama@example.com',
        no_telp: '085733419087',
        catatan: 'Mau tanya estimasi fee sepatu dari Singapura.'
      },
      {
        id: 3,
        nama: 'Aulia Rahma',
        email: 'aulia.rahma@example.com',
        no_telp: '082177654321',
        catatan: 'Berkunjung untuk cek jadwal trip Korea Selatan.'
      }
    ]
  };

  const SCHEMA_CONFIG = {
    beranda: {
      label: 'Beranda',
      columns: ['id', 'judul', 'negara_rute', 'jadwal_trip', 'status_badge'],
      fields: [
        { name: 'judul', label: 'Judul Trip / Highlight', type: 'text', required: true },
        { name: 'subjudul', label: 'Subjudul Ringkas', type: 'text', required: true },
        { name: 'negara_rute', label: 'Negara & Rute', type: 'text', required: true },
        { name: 'jadwal_trip', label: 'Jadwal Trip', type: 'text', required: true },
        { name: 'estimasi_tiba', label: 'Estimasi Tiba', type: 'text', required: true },
        { name: 'status_badge', label: 'Badge Status', type: 'text', required: true },
        { name: 'deskripsi', label: 'Deskripsi', type: 'textarea', required: true }
      ]
    },
    tentang: {
      label: 'Tentang Kami',
      columns: ['id', 'kategori', 'urutan', 'judul'],
      fields: [
        { name: 'kategori', label: 'Kategori', type: 'select', options: ['keunggulan', 'alur_kerja'], required: true },
        { name: 'urutan', label: 'Urutan Tampil', type: 'number', required: true },
        { name: 'judul', label: 'Judul Poin', type: 'text', required: true },
        { name: 'deskripsi', label: 'Deskripsi', type: 'textarea', required: true }
      ]
    },
    layanan: {
      label: 'Layanan',
      columns: ['id', 'negara', 'judul_layanan', 'estimasi_fee', 'status_po'],
      fields: [
        { name: 'negara', label: 'Negara Tujuan', type: 'text', required: true },
        { name: 'filter_key', label: 'Key Filter (jepang/korea/singapura/eropa)', type: 'text', required: false },
        { name: 'judul_layanan', label: 'Judul Layanan', type: 'text', required: true },
        { name: 'estimasi_fee', label: 'Estimasi Fee', type: 'text', required: true },
        { name: 'jadwal_po', label: 'Jadwal Tutup PO', type: 'text', required: true },
        { name: 'status_po', label: 'Status PO', type: 'text', required: true },
        { name: 'deskripsi', label: 'Deskripsi Layanan', type: 'textarea', required: true }
      ]
    },
    lokasi: {
      label: 'Lokasi',
      columns: ['id', 'tipe_lokasi', 'nama_lokasi', 'jam_operasional'],
      fields: [
        { name: 'tipe_lokasi', label: 'Tipe Lokasi', type: 'text', required: true },
        { name: 'nama_lokasi', label: 'Nama Hub / Cabang', type: 'text', required: true },
        { name: 'alamat', label: 'Alamat Lengkap', type: 'textarea', required: true },
        { name: 'jam_operasional', label: 'Jam Operasional', type: 'text', required: true },
        { name: 'catatan_layanan', label: 'Catatan Layanan', type: 'text', required: false },
        { name: 'koordinat', label: 'Koordinat (lat, lng)', type: 'text', required: false }
      ]
    },
    berita: {
      label: 'Berita',
      columns: ['id', 'kategori', 'judul', 'tanggal_terbit'],
      fields: [
        { name: 'kategori', label: 'Kategori Berita', type: 'text', required: true },
        { name: 'judul', label: 'Judul Berita', type: 'text', required: true },
        { name: 'tanggal_terbit', label: 'Tanggal Terbit', type: 'date', required: true },
        { name: 'penulis', label: 'Penulis', type: 'text', required: false },
        { name: 'ringkasan', label: 'Ringkasan Berita', type: 'textarea', required: true }
      ]
    },
    buku_tamu: {
      label: 'Buku Tamu',
      columns: ['id', 'nama', 'email', 'no_telp', 'catatan'],
      fields: [
        { name: 'nama', label: 'Nama Lengkap *', type: 'text', required: true },
        { name: 'email', label: 'Alamat Email *', type: 'email', required: true },
        { name: 'no_telp', label: 'Nomor Telepon *', type: 'tel', required: true },
        { name: 'catatan', label: 'Catatan', type: 'textarea', required: false }
      ]
    }
  };

  let useBackendApi = false;
  let activeResource = 'beranda';
  let editingId = null;
  let activeCountryFilter = 'all';
  let stateData = loadLocalDb();

  function cloneDefaultData() {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function loadLocalDb() {
    try {
      const raw = localStorage.getItem(LOCAL_DB_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...cloneDefaultData(), ...parsed };
      }
    } catch (err) {
      console.warn('LocalStorage error:', err);
    }
    return cloneDefaultData();
  }

  function saveLocalDb() {
    try {
      localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(stateData));
    } catch (err) {
      console.warn('Gagal menyimpan LocalStorage:', err);
    }
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function showAlert(el, type, message) {
    if (!el) return;
    el.className = `form-alert ${type}`;
    el.textContent = message;
  }

  function clearAlert(el) {
    if (!el) return;
    el.className = 'form-alert';
    el.textContent = '';
  }

  async function apiRequest(resource, method = 'GET', body = null, id = null) {
    const query = id ? `?resource=${encodeURIComponent(resource)}&id=${encodeURIComponent(id)}` : `?resource=${encodeURIComponent(resource)}`;
    const opts = {
      method,
      headers: { 'Content-Type': 'application/json' }
    };
    if (body !== null && method !== 'GET') {
      opts.body = JSON.stringify(body);
    }
    const res = await fetch(`${API_ENDPOINT}${query}`, opts);
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || `HTTP ${res.status}`);
    }
    return res.json();
  }

  async function syncAllFromServer() {
    const keys = Object.keys(DEFAULT_DATA);
    try {
      const probe = await apiRequest('beranda', 'GET');
      if (!probe || !Array.isArray(probe.data)) {
        throw new Error('Response API tidak sesuai');
      }
      useBackendApi = true;
      const results = await Promise.all(keys.map((k) => apiRequest(k, 'GET')));
      keys.forEach((key, idx) => {
        stateData[key] = Array.isArray(results[idx].data) ? results[idx].data : [];
      });
      document.getElementById('storageModeNote').textContent = 'Terhubung ke database MySQL (PHP PDO).';
      document.getElementById('guestSourceBadge').textContent = 'Database MySQL';
    } catch (_err) {
      useBackendApi = false;
      document.getElementById('storageModeNote').textContent = 'Mode penyimpanan browser aktif (otomatis sinkron ke MySQL saat di-deploy ke server PHP/MySQL).';
      document.getElementById('guestSourceBadge').textContent = 'Penyimpanan Browser';
    }
    renderAllSections();
    renderCrudTable();
  }

  // RENDER SECTIONS
  function renderBeranda() {
    const wrap = document.getElementById('heroDynamicWrap');
    const items = stateData.beranda || [];
    if (!items.length) {
      wrap.innerHTML = '<div class="hero-card main-card"><p>Belum ada data trip beranda.</p></div>';
      return;
    }
    const main = items[0];
    const secondary = items[1] || null;

    wrap.innerHTML = `
      <div class="hero-card main-card">
        <div class="card-header">
          <span class="badge-live">${escapeHTML(main.status_badge || 'OPEN PO')}</span>
          <span class="trip-date">${escapeHTML(main.jadwal_trip)}</span>
        </div>
        <h3>${escapeHTML(main.judul)}</h3>
        <p>${escapeHTML(main.deskripsi)}</p>
        <div class="route-tags">
          <span>${escapeHTML(main.negara_rute)}</span>
          <span>${escapeHTML(main.subjudul)}</span>
        </div>
        <div class="card-footer">
          <div>
            <small>Estimasi Tiba di Indonesia</small>
            <strong>${escapeHTML(main.estimasi_tiba)}</strong>
          </div>
          <a href="#hubungi" class="btn-sm">Request Item &rarr;</a>
        </div>
      </div>
      ${secondary ? `
        <div class="hero-secondary-card">
          <strong>${escapeHTML(secondary.judul)} (${escapeHTML(secondary.jadwal_trip)})</strong>
          <p>${escapeHTML(secondary.subjudul)} • Est. tiba ${escapeHTML(secondary.estimasi_tiba)}</p>
        </div>
      ` : ''}
    `;
  }

  function renderTentang() {
    const listEl = document.getElementById('aboutHighlightsList');
    const stepsEl = document.getElementById('aboutStepsGrid');
    const items = stateData.tentang || [];

    const keunggulan = items.filter((i) => i.kategori === 'keunggulan');
    const alur = items.filter((i) => i.kategori === 'alur_kerja');

    listEl.innerHTML = keunggulan.map((item) => `
      <li><strong>${escapeHTML(item.judul)}:</strong> ${escapeHTML(item.deskripsi)}</li>
    `).join('');

    stepsEl.innerHTML = alur.map((step, idx) => `
      <div class="step-card card">
        <span class="step-num">${String(step.urutan || idx + 1).padStart(2, '0')}</span>
        <h4>${escapeHTML(step.judul)}</h4>
        <p>${escapeHTML(step.deskripsi)}</p>
      </div>
    `).join('');
  }

  function renderLayanan() {
    const grid = document.getElementById('servicesGrid');
    const items = (stateData.layanan || []).filter((item) => {
      if (activeCountryFilter === 'all') return true;
      const key = (item.filter_key || item.negara || '').toLowerCase();
      if (activeCountryFilter === 'eropa') {
        return key.includes('eropa') || key.includes('thailand') || key.includes('bangkok') || key.includes('paris');
      }
      return key.includes(activeCountryFilter);
    });

    if (!items.length) {
      grid.innerHTML = '<div class="card"><p>Tidak ada layanan untuk filter ini.</p></div>';
      return;
    }

    grid.innerHTML = items.map((srv) => `
      <article class="service-card card">
        <div>
          <div class="service-top">
            <span class="country-badge">${escapeHTML(srv.negara)}</span>
            <span class="status-pill">${escapeHTML(srv.status_po || 'Open PO')}</span>
          </div>
          <h3>${escapeHTML(srv.judul_layanan)}</h3>
          <p>${escapeHTML(srv.deskripsi)}</p>
          <ul class="service-meta">
            <li><strong>Fee Jastip:</strong> ${escapeHTML(srv.estimasi_fee)}</li>
            <li><strong>Jadwal Tutup PO:</strong> ${escapeHTML(srv.jadwal_po)}</li>
          </ul>
        </div>
        <a href="#hubungi" class="btn btn-outline btn-full">Titip Sekarang</a>
      </article>
    `).join('');
  }

  function renderLokasi() {
    const container = document.getElementById('locationCards');
    const items = stateData.lokasi || [];

    container.innerHTML = items.map((loc) => `
      <div class="card loc-card">
        <span class="loc-tag">${escapeHTML(loc.tipe_lokasi || 'HUB')}</span>
        <h3>${escapeHTML(loc.nama_lokasi)}</h3>
        <p>${escapeHTML(loc.alamat)}</p>
        <div class="loc-detail">
          <span><strong>Jam Operasional:</strong> ${escapeHTML(loc.jam_operasional)}</span>
          <span><strong>Layanan:</strong> ${escapeHTML(loc.catatan_layanan || '-')}</span>
        </div>
      </div>
    `).join('');

    if (items[0] && items[0].koordinat) {
      const parts = String(items[0].koordinat).split(',').map((s) => parseFloat(s.trim()));
      if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
        const [lat, lng] = parts;
        const delta = 0.015;
        const iframe = document.getElementById('mapIframe');
        const label = document.getElementById('mapCoordLabel');
        const extLink = document.getElementById('mapExternalLink');
        iframe.src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - delta}%2C${lat - delta}%2C${lng + delta}%2C${lat + delta}&layer=mapnik&marker=${lat}%2C${lng}`;
        label.textContent = `Koordinat ${items[0].nama_lokasi}: ${lat}, ${lng}`;
        extLink.href = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=15/${lat}/${lng}`;
      }
    }
  }

  function renderBerita() {
    const grid = document.getElementById('newsGrid');
    const items = stateData.berita || [];

    grid.innerHTML = items.map((news) => `
      <article class="news-card card">
        <div>
          <div class="news-meta">
            <span class="news-cat">${escapeHTML(news.kategori || 'Info Trip')}</span>
            <time datetime="${escapeHTML(news.tanggal_terbit)}">${escapeHTML(news.tanggal_terbit)}</time>
          </div>
          <h3>${escapeHTML(news.judul)}</h3>
          <p>${escapeHTML(news.ringkasan)}</p>
        </div>
        <span class="news-author">${escapeHTML(news.penulis || 'Tim Redaksi TitipGlobal')}</span>
      </article>
    `).join('');
  }

  function renderBukuTamu() {
    const listEl = document.getElementById('guestList');
    const countEl = document.getElementById('guestCount');
    const guests = stateData.buku_tamu || [];
    countEl.textContent = guests.length;

    if (!guests.length) {
      listEl.innerHTML = '<li class="guest-item"><p class="guest-item-meta">Belum ada data buku tamu.</p></li>';
      return;
    }

    listEl.innerHTML = guests.map((g) => `
      <li class="guest-item">
        <div class="guest-item-top">
          <strong>${escapeHTML(g.nama)}</strong>
          <span>${escapeHTML(g.no_telp)}</span>
        </div>
        <div class="guest-item-meta">${escapeHTML(g.email)}</div>
        ${g.catatan ? `<p class="guest-item-note">${escapeHTML(g.catatan)}</p>` : ''}
      </li>
    `).join('');
  }

  function renderAllSections() {
    renderBeranda();
    renderTentang();
    renderLayanan();
    renderLokasi();
    renderBerita();
    renderBukuTamu();
  }

  // BUKU TAMU FORM (CREATE)
  const guestbookForm = document.getElementById('guestbookForm');
  const guestName = document.getElementById('guestName');
  const guestEmail = document.getElementById('guestEmail');
  const guestPhone = document.getElementById('guestPhone');
  const guestNote = document.getElementById('guestNote');
  const errorName = document.getElementById('errorName');
  const errorEmail = document.getElementById('errorEmail');
  const errorPhone = document.getElementById('errorPhone');
  const formAlert = document.getElementById('formAlert');

  function validateGuestInputs(namaVal, emailVal, phoneVal) {
    let ok = true;
    errorName.textContent = '';
    errorEmail.textContent = '';
    errorPhone.textContent = '';

    if (namaVal.length < 2) {
      errorName.textContent = 'Nama wajib diisi minimal 2 karakter.';
      ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      errorEmail.textContent = 'Masukkan alamat email yang valid.';
      ok = false;
    }
    const digits = phoneVal.replace(/[^0-9]/g, '');
    if (digits.length < 9 || digits.length > 15) {
      errorPhone.textContent = 'Nomor telepon wajib berisi 9–15 digit angka.';
      ok = false;
    }
    return ok;
  }

  guestbookForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAlert(formAlert);

    const nama = guestName.value.trim();
    const email = guestEmail.value.trim();
    const noTelp = guestPhone.value.trim();
    const catatan = guestNote.value.trim();

    if (!validateGuestInputs(nama, email, noTelp)) {
      showAlert(formAlert, 'error', 'Periksa kembali input Nama, Email, dan Nomor Telepon.');
      return;
    }

    const payload = { nama, email, no_telp: noTelp, catatan };

    try {
      if (useBackendApi) {
        await apiRequest('buku_tamu', 'POST', payload);
        await syncAllFromServer();
      } else {
        const nextId = stateData.buku_tamu.reduce((m, r) => Math.max(m, Number(r.id) || 0), 0) + 1;
        stateData.buku_tamu.unshift({ id: nextId, ...payload });
        saveLocalDb();
        renderBukuTamu();
        renderCrudTable();
      }
      guestbookForm.reset();
      showAlert(formAlert, 'success', `Terima kasih, ${nama}! Data buku tamu berhasil disimpan.`);
    } catch (err) {
      showAlert(formAlert, 'error', `Gagal menyimpan buku tamu: ${err.message}`);
    }
  });

  // FILTER LAYANAN
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCountryFilter = btn.getAttribute('data-filter');
      renderLayanan();
    });
  });

  // CRUD PANEL (CREATE, READ, UPDATE, DELETE SEMUA TABEL)
  const crudForm = document.getElementById('crudForm');
  const crudDynamicFields = document.getElementById('crudDynamicFields');
  const crudFormTitle = document.getElementById('crudFormTitle');
  const crudTableTitle = document.getElementById('crudTableTitle');
  const crudTableHead = document.getElementById('crudTableHead');
  const crudTableBody = document.getElementById('crudTableBody');
  const crudSubmitBtn = document.getElementById('crudSubmitBtn');
  const crudCancelEditBtn = document.getElementById('crudCancelEditBtn');
  const crudRefreshBtn = document.getElementById('crudRefreshBtn');
  const crudAlert = document.getElementById('crudAlert');

  function buildCrudFormFields(record = null) {
    const schema = SCHEMA_CONFIG[activeResource];
    crudFormTitle.textContent = record
      ? `Edit Data ${schema.label} #${record.id}`
      : `Tambah Data ${schema.label}`;
    crudSubmitBtn.textContent = record ? 'Perbarui Data' : 'Simpan Data';
    crudCancelEditBtn.style.display = record ? 'inline-block' : 'none';

    crudDynamicFields.innerHTML = schema.fields.map((f) => {
      const val = record && record[f.name] != null ? record[f.name] : (f.type === 'date' ? '2026-12-16' : '');
      const reqStar = f.required ? '<span class="req">*</span>' : '';

      if (f.type === 'textarea') {
        return `
          <div class="form-group">
            <label for="crud_${f.name}">${escapeHTML(f.label)} ${reqStar}</label>
            <textarea id="crud_${f.name}" name="${f.name}" rows="2">${escapeHTML(val)}</textarea>
          </div>
        `;
      }
      if (f.type === 'select') {
        const opts = (f.options || []).map((opt) =>
          `<option value="${escapeHTML(opt)}" ${String(val) === String(opt) ? 'selected' : ''}>${escapeHTML(opt)}</option>`
        ).join('');
        return `
          <div class="form-group">
            <label for="crud_${f.name}">${escapeHTML(f.label)} ${reqStar}</label>
            <select id="crud_${f.name}" name="${f.name}">${opts}</select>
          </div>
        `;
      }
      return `
        <div class="form-group">
          <label for="crud_${f.name}">${escapeHTML(f.label)} ${reqStar}</label>
          <input type="${f.type}" id="crud_${f.name}" name="${f.name}" value="${escapeHTML(val)}" />
        </div>
      `;
    }).join('');
  }

  function renderCrudTable() {
    const schema = SCHEMA_CONFIG[activeResource];
    const rows = stateData[activeResource] || [];
    crudTableTitle.textContent = `Daftar Data ${schema.label} (${rows.length})`;

    crudTableHead.innerHTML = `
      <tr>
        ${schema.columns.map((col) => `<th>${escapeHTML(col)}</th>`).join('')}
        <th>Aksi</th>
      </tr>
    `;

    if (!rows.length) {
      crudTableBody.innerHTML = `<tr><td colspan="${schema.columns.length + 1}">Belum ada data pada tabel ini.</td></tr>`;
      return;
    }

    crudTableBody.innerHTML = rows.map((row) => `
      <tr>
        ${schema.columns.map((col) => `<td>${escapeHTML(row[col])}</td>`).join('')}
        <td class="action-cell">
          <button type="button" class="btn-action btn-edit" data-edit-id="${escapeHTML(row.id)}">Edit</button>
          <button type="button" class="btn-action btn-delete" data-delete-id="${escapeHTML(row.id)}">Hapus</button>
        </td>
      </tr>
    `).join('');
  }

  function collectCrudFormValues() {
    const schema = SCHEMA_CONFIG[activeResource];
    const values = {};
    for (const f of schema.fields) {
      const el = document.getElementById(`crud_${f.name}`);
      const raw = el ? el.value.trim() : '';
      if (f.required && raw === '') {
        throw new Error(`Kolom "${f.label}" wajib diisi.`);
      }
      values[f.name] = f.type === 'number' ? Number(raw || 1) : raw;
    }
    if (activeResource === 'buku_tamu') {
      if (values.nama.length < 2) throw new Error('Nama minimal 2 karakter.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) throw new Error('Format email tidak valid.');
      const digits = values.no_telp.replace(/[^0-9]/g, '');
      if (digits.length < 9 || digits.length > 15) throw new Error('Nomor telepon wajib 9–15 digit angka.');
    }
    return values;
  }

  crudForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAlert(crudAlert);

    try {
      const payload = collectCrudFormValues();
      if (useBackendApi) {
        if (editingId !== null) {
          await apiRequest(activeResource, 'PUT', payload, editingId);
        } else {
          await apiRequest(activeResource, 'POST', payload);
        }
        await syncAllFromServer();
      } else {
        const list = stateData[activeResource] || [];
        if (editingId !== null) {
          const idx = list.findIndex((r) => Number(r.id) === Number(editingId));
          if (idx !== -1) {
            list[idx] = { ...list[idx], ...payload };
          }
        } else {
          const nextId = list.reduce((m, r) => Math.max(m, Number(r.id) || 0), 0) + 1;
          list.unshift({ id: nextId, ...payload });
        }
        saveLocalDb();
        renderAllSections();
        renderCrudTable();
      }

      const wasEdit = editingId !== null;
      editingId = null;
      buildCrudFormFields(null);
      showAlert(crudAlert, 'success', wasEdit ? 'Data berhasil diperbarui.' : 'Data baru berhasil ditambahkan.');
    } catch (err) {
      showAlert(crudAlert, 'error', err.message);
    }
  });

  crudCancelEditBtn.addEventListener('click', () => {
    editingId = null;
    clearAlert(crudAlert);
    buildCrudFormFields(null);
  });

  crudTableBody.addEventListener('click', async (e) => {
    const editBtn = e.target.closest('[data-edit-id]');
    const delBtn = e.target.closest('[data-delete-id]');

    if (editBtn) {
      const id = Number(editBtn.getAttribute('data-edit-id'));
      const found = (stateData[activeResource] || []).find((r) => Number(r.id) === id);
      if (found) {
        editingId = id;
        clearAlert(crudAlert);
        buildCrudFormFields(found);
      }
      return;
    }

    if (delBtn) {
      const id = Number(delBtn.getAttribute('data-delete-id'));
      clearAlert(crudAlert);
      try {
        if (useBackendApi) {
          await apiRequest(activeResource, 'DELETE', null, id);
          await syncAllFromServer();
        } else {
          stateData[activeResource] = (stateData[activeResource] || []).filter((r) => Number(r.id) !== id);
          saveLocalDb();
          renderAllSections();
          renderCrudTable();
        }
        if (Number(editingId) === id) {
          editingId = null;
          buildCrudFormFields(null);
        }
        showAlert(crudAlert, 'success', `Data #${id} berhasil dihapus.`);
      } catch (err) {
        showAlert(crudAlert, 'error', `Gagal menghapus data: ${err.message}`);
      }
    }
  });

  document.querySelectorAll('.crud-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.crud-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeResource = tab.getAttribute('data-resource');
      editingId = null;
      clearAlert(crudAlert);
      buildCrudFormFields(null);
      renderCrudTable();
    });
  });

  crudRefreshBtn.addEventListener('click', async () => {
    clearAlert(crudAlert);
    await syncAllFromServer();
    showAlert(crudAlert, 'success', 'Data berhasil dimuat ulang.');
  });

  // MOBILE MENU
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  hamburgerBtn.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', String(open));
  });
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // INITIALIZE
  buildCrudFormFields(null);
  renderAllSections();
  renderCrudTable();
  syncAllFromServer();
});
