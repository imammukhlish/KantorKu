/**
 * Konfigurasi terpusat Landing Page Kantorku.
 * Cukup ubah link Mayar.id, link unduhan, WhatsApp, & email di bagian ini.
 */
const KANTORKU_SITE_CONFIG = {
  releaseVersion: '0.1.0',
  // Tempel link produk/checkout Mayar.id Anda di sini (contoh: 'https://kantorku.myr.id/p/kantorku-pro')
  mayarCheckoutUrl: 'https://kalonta.myr.id/app/kantorku-pro-lifetime-traktir-kopi',
  // Link halaman rilis/unduhan installer gratis (GitHub Releases / Google Drive / dll.)
  downloadUrl: 'https://github.com/imammukhlish/KantorKu/releases/latest',
  // Nomor WhatsApp format internasional tanpa + atau spasi (contoh: '6281234567890')
  whatsappNumber: '6287750007001',
  supportEmail: 'kantorku@mukhlish.my.id',
  priceLabel: 'Rp 15.000',
};

const LEGAL_CONTENT = {
  terms: {
    title: 'Syarat & Ketentuan Layanan',
    html: `
      <p>Dengan mengunduh Kantorku atau mengaktifkan lisensi apresiasi <strong>Kantorku PRO (Traktir Kopi Rp 15.000)</strong>, Anda menyetujui ketentuan berikut:</p>
      <ul>
        <li><strong>Hak Penggunaan:</strong> 1 License Key Kantorku PRO berlaku seumur hidup untuk versi rilis 0.x pada perangkat Anda (maksimal 1 PC Windows + 1 HP Android sesuai pengikatan lisensi).</li>
        <li><strong>Layanan AI Pihak Ketiga:</strong> Kantorku hanyalah antarmuka produktivitas lokal. Anda menggunakan akun web atau API Key AI pihak ketiga (ChatGPT, Gemini, Claude, DeepSeek, Muse AI, dll.) secara mandiri dan tunduk pada ketentuan masing-masing penyedia AI.</li>
        <li><strong>Larangan Redistribusi:</strong> Dilarang memperjualbelikan ulang kode lisensi, membobol verifikasi lisensi, atau mengklaim ulang aplikasi Kantorku tanpa izin tertulis.</li>
      </ul>
    `,
  },
  privacy: {
    title: 'Kebijakan Privasi',
    html: `
      <p>Kantorku dirancang dengan prinsip <strong>100% lokal dan aman di perangkat Anda</strong>:</p>
      <ul>
        <li><strong>Data Akun &amp; Percakapan:</strong> Seluruh cookie sesi login web AI, API Key (terenkripsi AES-256-GCM), dokumen Knowledge Base, dan notulen rapat disimpan hanya di perangkat Anda, tidak pernah dikirim ke server kami.</li>
        <li><strong>Data Dukungan / Aktivasi PRO:</strong> Saat melakukan traktir kopi via Mayar.id, nama, email, serta ID Perangkat (bila disertakan) hanya digunakan untuk menerbitkan License Key resmi dan bantuan aktivasi.</li>
        <li><strong>Sinkronisasi PC ↔ HP:</strong> Fitur sinkronisasi berjalan lokal melalui jaringan Wi-Fi/Hotspot Anda dengan PIN 6 digit sementara.</li>
      </ul>
    `,
  },
  refund: {
    title: 'Kebijakan Pengembalian Dana (Refund Policy)',
    html: `
      <p>Karena Kantorku PRO adalah <strong>kode lisensi digital</strong> dengan kontribusi semi beramal Rp 15.000:</p>
      <ul>
        <li>Anda sangat disarankan mengunduh dan mencoba <strong>Versi Gratis (Free)</strong> terlebih dahulu untuk memastikan aplikasi berjalan lancar di perangkat Anda sebelum mentraktir kopi.</li>
        <li>Pengembalian dana (refund) berlaku <strong>100%</strong> dalam 7 hari apabila License Key gagal diaktifkan karena kendala sistem kami dan tim dukungan tidak berhasil menyelesaikannya, atau terjadi transaksi ganda.</li>
        <li>Permintaan refund atau bantuan aktivasi dapat diajukan melalui email dukungan atau WhatsApp dengan melampirkan bukti transaksi Mayar.id.</li>
      </ul>
    `,
  },
};

function initKantorkuLanding() {
  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  document.querySelectorAll('.js-version').forEach((el) => {
    el.textContent = KANTORKU_SITE_CONFIG.releaseVersion;
  });

  // Update download & contact links
  document.querySelectorAll('.js-download-link').forEach((el) => {
    el.setAttribute('href', KANTORKU_SITE_CONFIG.downloadUrl);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  const waMessage = encodeURIComponent(
    'Halo Admin Kantorku, saya mau traktir kopi Rp 15.000 untuk mengaktifkan Kantorku PRO.'
  );
  const waHref = `https://wa.me/${KANTORKU_SITE_CONFIG.whatsappNumber}?text=${waMessage}`;
  document.querySelectorAll('.js-wa-link').forEach((el) => {
    el.setAttribute('href', waHref);
  });

  document.querySelectorAll('.js-email-link').forEach((el) => {
    el.setAttribute('href', `mailto:${KANTORKU_SITE_CONFIG.supportEmail}`);
    el.textContent = KANTORKU_SITE_CONFIG.supportEmail;
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const nextHidden = !mobileMenu.hidden;
      mobileMenu.hidden = nextHidden;
      menuToggle.setAttribute('aria-expanded', String(!nextHidden));
    });
    mobileMenu.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => {
        mobileMenu.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Checkout modal / Mayar.id redirect
  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutBody = document.getElementById('checkoutModalBody');
  const closeCheckout = document.getElementById('closeCheckoutModal');

  const openCheckoutFlow = () => {
    const url = (KANTORKU_SITE_CONFIG.mayarCheckoutUrl || '').trim();
    if (url && /^https?:\/\//i.test(url)) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    if (checkoutBody && checkoutModal) {
      checkoutBody.innerHTML = `
        <p>
          Terima kasih! Dengan <strong>mentraktir 1 kopi Rp 15.000</strong>, Anda turut mendukung pengembangan Kantorku sekaligus mendapatkan kode lisensi <strong>PRO Lifetime</strong> untuk Windows Desktop &amp; Android.
        </p>
        <p>
          Link traktir kopi <strong>Mayar.id</strong> sedang disambungkan. Sementara waktu, Anda bisa langsung konfirmasi lewat WhatsApp untuk mendapatkan QRIS &amp; kode lisensi PRO:
        </p>
        <div style="display:grid; gap:10px; margin-top:14px;">
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-block">
            ☕ Traktir Kopi Rp 15.000 via WhatsApp
          </a>
          <a href="${KANTORKU_SITE_CONFIG.downloadUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-block">
            Unduh &amp; Pakai Versi Gratis Dulu
          </a>
        </div>
      `;
      checkoutModal.hidden = false;
    }
  };

  document.querySelectorAll('.js-buy-pro').forEach((btn) => {
    btn.addEventListener('click', openCheckoutFlow);
  });

  if (closeCheckout && checkoutModal) {
    closeCheckout.addEventListener('click', () => {
      checkoutModal.hidden = true;
    });
    checkoutModal.addEventListener('click', (e) => {
      if (e.target === checkoutModal) checkoutModal.hidden = true;
    });
  }

  // Legal modal
  const legalModal = document.getElementById('legalModal');
  const legalTitle = document.getElementById('legalTitle');
  const legalBody = document.getElementById('legalModalBody');
  const closeLegal = document.getElementById('closeLegalModal');

  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-legal');
      const doc = LEGAL_CONTENT[key];
      if (!doc || !legalModal || !legalTitle || !legalBody) return;
      legalTitle.textContent = doc.title;
      legalBody.innerHTML = doc.html;
      legalModal.hidden = false;
    });
  });

  if (closeLegal && legalModal) {
    closeLegal.addEventListener('click', () => {
      legalModal.hidden = true;
    });
    legalModal.addEventListener('click', (e) => {
      if (e.target === legalModal) legalModal.hidden = true;
    });
  }
}

document.addEventListener('DOMContentLoaded', initKantorkuLanding);
