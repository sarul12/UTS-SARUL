/* =============================================
   GoYuks Travel Agency — script.js
   Fitur: Validasi Form + Destinasi Dinamis
   ============================================= */

/* ---- 1. MOBILE NAV TOGGLE ---- */
const navToggle  = document.getElementById('navToggle');
const navMobile  = document.getElementById('navMobile');

navToggle.addEventListener('click', () => {
  navMobile.classList.toggle('open');
});

// Tutup menu saat link diklik
document.querySelectorAll('.nav-mobile-link').forEach(link => {
  link.addEventListener('click', () => navMobile.classList.remove('open'));
});


/* ---- 2. NAVBAR SCROLL OPACITY ---- */
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 60) {
    navbar.style.background = 'rgba(13,13,13,0.95)';
  } else {
    navbar.style.background = 'rgba(13,13,13,0.72)';
  }
});


/* ============================================
   3. VALIDASI FORM PEMESANAN
   ============================================ */

const form       = document.getElementById('bookingForm');
const successMsg = document.getElementById('successMsg');
const submitBtn  = document.getElementById('submitBtn');

/**
 * Tampilkan pesan error di bawah field
 * @param {string} fieldId - ID elemen error span
 * @param {string} msg     - Pesan error (kosong = hapus error)
 */
function setError(fieldId, msg) {
  const el = document.getElementById('err-' + fieldId);
  if (!el) return;
  el.textContent = msg;
}

/**
 * Tambahkan/hapus class invalid pada input
 */
function setInvalid(inputEl, isInvalid) {
  if (!inputEl) return;
  if (isInvalid) {
    inputEl.classList.add('invalid');
  } else {
    inputEl.classList.remove('invalid');
  }
}

/**
 * Validasi email dengan regex
 */
function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

/**
 * Validasi semua field form
 * @returns {boolean} true jika semua valid
 */
function validateForm() {
  let valid = true;

  // Bersihkan semua error dulu
  ['nama','email','telepon','paket','tanggal','peserta','akomodasi','add'].forEach(id => setError(id, ''));

  // --- Nama ---
  const nama = document.getElementById('nama');
  if (!nama.value.trim()) {
    setError('nama', 'Nama lengkap wajib diisi.');
    setInvalid(nama, true);
    valid = false;
  } else if (nama.value.trim().length < 3) {
    setError('nama', 'Nama minimal 3 karakter.');
    setInvalid(nama, true);
    valid = false;
  } else {
    setInvalid(nama, false);
  }

  // --- Email ---
  const email = document.getElementById('email');
  if (!email.value.trim()) {
    setError('email', 'Email wajib diisi.');
    setInvalid(email, true);
    valid = false;
  } else if (!isValidEmail(email.value.trim())) {
    setError('email', 'Format email tidak valid.');
    setInvalid(email, true);
    valid = false;
  } else {
    setInvalid(email, false);
  }

  // --- Telepon (angka positif) ---
  const telepon = document.getElementById('telepon');
  if (!telepon.value) {
    setError('telepon', 'Nomor telepon wajib diisi.');
    setInvalid(telepon, true);
    valid = false;
  } else if (Number(telepon.value) <= 0) {
    setError('telepon', 'Nomor telepon harus bernilai positif.');
    setInvalid(telepon, true);
    valid = false;
  } else {
    setInvalid(telepon, false);
  }

  // --- Paket ---
  const paket = document.getElementById('paket');
  if (!paket.value) {
    setError('paket', 'Silakan pilih paket wisata.');
    setInvalid(paket, true);
    valid = false;
  } else {
    setInvalid(paket, false);
  }

  // --- Tanggal ---
  const tanggal = document.getElementById('tanggal');
  if (!tanggal.value) {
    setError('tanggal', 'Tanggal keberangkatan wajib dipilih.');
    setInvalid(tanggal, true);
    valid = false;
  } else {
    const tgl = new Date(tanggal.value);
    const today = new Date();
    today.setHours(0,0,0,0);
    if (tgl < today) {
      setError('tanggal', 'Tanggal tidak boleh di masa lampau.');
      setInvalid(tanggal, true);
      valid = false;
    } else {
      setInvalid(tanggal, false);
    }
  }

  // --- Peserta (angka positif) ---
  const peserta = document.getElementById('peserta');
  if (!peserta.value) {
    setError('peserta', 'Jumlah peserta wajib diisi.');
    setInvalid(peserta, true);
    valid = false;
  } else if (Number(peserta.value) < 1) {
    setError('peserta', 'Jumlah peserta minimal 1 orang.');
    setInvalid(peserta, true);
    valid = false;
  } else {
    setInvalid(peserta, false);
  }

  // --- Akomodasi (radio) ---
  const akomodasi = document.querySelector('input[name="akomodasi"]:checked');
  if (!akomodasi) {
    setError('akomodasi', 'Silakan pilih preferensi akomodasi.');
    valid = false;
  }

  return valid;
}

/* Submit form */
form.addEventListener('submit', function(e) {
  e.preventDefault();

  // Animasi tombol submit
  submitBtn.style.transform = 'scale(0.96)';
  setTimeout(() => { submitBtn.style.transform = 'scale(1)'; }, 200);

  if (validateForm()) {
    // Tampilkan pesan sukses
    successMsg.classList.add('visible');
    form.reset();

    // Scroll ke pesan sukses
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Sembunyikan setelah 5 detik
    setTimeout(() => successMsg.classList.remove('visible'), 5000);
  } else {
    // Scroll ke error pertama
    const firstError = form.querySelector('.invalid');
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstError.focus();
    }
  }
});

// Hapus error saat user mengetik
form.querySelectorAll('input, select').forEach(el => {
  el.addEventListener('input', function() {
    setInvalid(this, false);
    const fieldId = this.id || this.name;
    if (document.getElementById('err-' + fieldId)) {
      setError(fieldId, '');
    }
  });
});


/* ============================================
   4. DAFTAR DESTINASI DINAMIS (DOM)
   ============================================ */

// Data awal — array of object (min. 4 item)
let destinasiList = [
  { id: 1, nama: 'Raja Ampat',    lokasi: 'Papua, Indonesia', harga: 'Rp 12.500.000' },
  { id: 2, nama: 'Santorini',     lokasi: 'Yunani',           harga: 'Rp 28.000.000' },
  { id: 3, nama: 'Maldives',      lokasi: 'Kepulauan Maldives', harga: 'Rp 22.000.000' },
  { id: 4, nama: 'Labuan Bajo',   lokasi: 'Flores, Indonesia', harga: 'Rp 9.800.000'  },
];

let nextId = 5;

/**
 * Render ulang daftar destinasi ke DOM
 */
function renderDestinasiList() {
  const container = document.getElementById('destList');
  container.innerHTML = '';

  if (destinasiList.length === 0) {
    container.innerHTML = `
      <p style="color:var(--gray-400);font-size:0.9rem;font-weight:300;text-align:center;width:100%;padding:24px 0;">
        Belum ada destinasi. Tambahkan destinasi baru di atas.
      </p>`;
    return;
  }

  destinasiList.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'dest-card';
    card.setAttribute('data-id', item.id);
    card.innerHTML = `
      <span class="dest-card-lokasi">${escapeHtml(item.lokasi)}</span>
      <p class="dest-card-name">${escapeHtml(item.nama)}</p>
      <p class="dest-card-harga">${escapeHtml(item.harga)}</p>
      <button class="dest-card-hapus" data-id="${item.id}">Hapus</button>
    `;
    container.appendChild(card);
  });

  // Pasang event hapus pada tiap tombol
  container.querySelectorAll('.dest-card-hapus').forEach(btn => {
    btn.addEventListener('click', function() {
      // Animasi klik
      this.style.transform = 'scale(0.95)';
      setTimeout(() => { this.style.transform = 'scale(1)'; }, 180);

      const id = Number(this.getAttribute('data-id'));
      hapusDestinasi(id);
    });
  });
}

/**
 * Hapus item dari array berdasarkan ID lalu render ulang
 */
function hapusDestinasi(id) {
  const card = document.querySelector(`.dest-card[data-id="${id}"]`);
  if (card) {
    card.style.transition = 'opacity 0.3s, transform 0.3s';
    card.style.opacity = '0';
    card.style.transform = 'scale(0.95)';
    setTimeout(() => {
      destinasiList = destinasiList.filter(item => item.id !== id);
      renderDestinasiList();
    }, 280);
  }
}

/**
 * Tambah destinasi baru
 */
document.getElementById('btnTambah').addEventListener('click', function() {
  // Animasi tombol
  this.style.transform = 'scale(0.96)';
  setTimeout(() => { this.style.transform = 'scale(1)'; }, 180);

  const inputNama    = document.getElementById('inputNama');
  const inputLokasi  = document.getElementById('inputLokasi');
  const inputHarga   = document.getElementById('inputHarga');
  const errAdd       = document.getElementById('err-add');

  const nama   = inputNama.value.trim();
  const lokasi = inputLokasi.value.trim();
  const harga  = inputHarga.value.trim();

  // Validasi input tambah
  if (!nama || !lokasi || !harga) {
    errAdd.textContent = 'Semua field destinasi wajib diisi.';
    return;
  }
  errAdd.textContent = '';

  // Tambah ke array
  destinasiList.push({ id: nextId++, nama, lokasi, harga });

  // Reset input
  inputNama.value = '';
  inputLokasi.value = '';
  inputHarga.value = '';

  renderDestinasiList();
});

// Hapus error saat user mengetik
['inputNama','inputLokasi','inputHarga'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    document.getElementById('err-add').textContent = '';
  });
});

/**
 * Escape HTML untuk mencegah XSS
 */
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ---- Render awal ---- */
renderDestinasiList();