/* ==========================================================================
   Dongflix APK — Interactive Material You Logic
   ========================================================================== */

(() => {
  "use strict";

  const REPO = "zahrulmo01-gif/dongflixapk";
  const DEFAULT_APK_URL = `https://github.com/${REPO}/releases/download/v2.2.2/dongflix-v2.2.2.apk`;

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    lang: localStorage.getItem("df_lang") === "en" ? "en" : "id",
    theme: localStorage.getItem("df_theme") === "light" ? "light" : "dark",
    activeFeature: 0,
    activeVersion: 0,
    faqQuery: "",
    activeFaqTopic: "all",
    openFaqId: "install",
    releases: [
      {
        version: "2.2.2",
        dateId: "25 Des 2026",
        dateEn: "Dec 25, 2026",
        size: "16.1 MB",
        latest: true,
        url: `https://github.com/${REPO}/releases/download/v2.2.2/dongflix-v2.2.2.apk`,
        changesId: [
          { type: "fix", text: "Perbaikan bug dan peningkatan stabilitas aplikasi secara menyeluruh." },
          { type: "add", text: "Optimasi performa agar navigasi dan pemutaran video terasa lebih ringan." },
          { type: "add", text: "Paket APK tetap ringkas di ukuran 16.1 MB untuk berbagai perangkat Android." }
        ],
        changesEn: [
          { type: "fix", text: "Bug fixes and overall application stability improvements." },
          { type: "add", text: "Performance optimizations for smoother navigation and video playback." },
          { type: "add", text: "Compact 16.1 MB APK build tuned for a wide range of Android devices." }
        ]
      },
      {
        version: "2.2.1",
        dateId: "23 Des 2026",
        dateEn: "Dec 23, 2026",
        size: "15.4 MB",
        latest: false,
        url: `https://github.com/${REPO}/releases/download/v2.2.1/dongflix-v2.2.1.apk`,
        changesId: [
          { type: "add", text: "Penambahan halaman Rekap Tahunan untuk melihat ringkasan aktivitas menontonmu." },
          { type: "add", text: "Stiker picker dirombak jadi lebih rapi dan kini mendukung upload stiker sendiri." },
          { type: "add", text: "Fitur pesan baru — kamu sekarang bisa mengirim pesan langsung ke sesama pengguna." },
          { type: "fix", text: "Perbaikan bug minor dan optimasi performa aplikasi." }
        ],
        changesEn: [
          { type: "add", text: "Added Annual Recap page to review your watching highlights across the year." },
          { type: "add", text: "Redesigned sticker picker with support for uploading your own custom stickers." },
          { type: "add", text: "Added direct messaging so you can chat with other Dongflix users." },
          { type: "fix", text: "Minor bug fixes and general optimizations." }
        ]
      },
      {
        version: "2.2.0",
        dateId: "20 Des 2026",
        dateEn: "Dec 20, 2026",
        size: "14.8 MB",
        latest: false,
        url: `https://github.com/${REPO}/releases/download/v2.2.0/dongflix-v2.2.0.apk`,
        changesId: [
          { type: "add", text: "Tampilan beranda dirubah total menjadi lebih segar, bersih, dan modern." },
          { type: "add", text: "Optimasi tata letak agar pencarian konten terasa lebih cepat." },
          { type: "fix", text: "Perbaikan beberapa bug dari versi sebelumnya." }
        ],
        changesEn: [
          { type: "add", text: "Completely redesigned home screen for a fresher, cleaner browsing experience." },
          { type: "add", text: "Layout optimizations for faster content discovery." },
          { type: "fix", text: "Fixed several bugs reported in previous releases." }
        ]
      },
      {
        version: "2.0.1",
        dateId: "20 Des 2026",
        dateEn: "Dec 20, 2026",
        size: "14.4 MB",
        latest: false,
        url: `https://github.com/${REPO}/releases/download/v2.0.1/dongflix-v2.0.1.apk`,
        changesId: [
          { type: "fix", text: "Perbaikan bug lanjutan setelah pembaruan besar Dongflix v2.0.0." },
          { type: "add", text: "Peningkatan stabilitas saat scroll video di Fliix dan berpindah halaman." }
        ],
        changesEn: [
          { type: "fix", text: "Follow-up bug fixes after the major Dongflix v2.0.0 update." },
          { type: "add", text: "Improved stability when scrolling videos in Fliix and switching screens." }
        ]
      },
      {
        version: "2.0.0",
        dateId: "18 Des 2026",
        dateEn: "Dec 18, 2026",
        size: "14.4 MB",
        latest: false,
        url: `https://github.com/${REPO}/releases/download/v2.0.0/dongflix-v2.0.0.apk`,
        changesId: [
          { type: "add", text: "Tampilan menonton dirubah total agar lebih nyaman, fokus, dan responsif." },
          { type: "add", text: "Hadirnya Fliix — fitur baru untuk menemani kamu scroll video pendek." },
          { type: "fix", text: "Perbaikan bug dan berbagai pengoptimalan internal." }
        ],
        changesEn: [
          { type: "add", text: "Overhauled watch screen for a cleaner, more responsive viewing experience." },
          { type: "add", text: "Introducing Fliix — a dedicated vertical video scrolling feed." },
          { type: "fix", text: "Bug fixes and several under-the-hood optimizations." }
        ]
      },
      {
        version: "1.1.5",
        dateId: "16 Des 2026",
        dateEn: "Dec 16, 2026",
        size: "12.2 MB",
        latest: false,
        url: `https://github.com/${REPO}/releases/download/v1.1.5/dongflix-v1.1.5.apk`,
        changesId: [
          { type: "add", text: "Penambahan beberapa fitur pendukung baru." },
          { type: "fix", text: "Perbaikan bug untuk meningkatkan kenyamanan penggunaan." }
        ],
        changesEn: [
          { type: "add", text: "Added several new supporting features." },
          { type: "fix", text: "Bug fixes to improve everyday usability." }
        ]
      }
    ]
  };

  /* ------------------------------------------------------------------------
     i18n Strings
     ------------------------------------------------------------------------ */
  const i18n = {
    id: {
      skip: "Lewati ke konten",
      "nav.home": "Beranda",
      "nav.features": "Fitur",
      "nav.help": "Bantuan",
      "nav.updates": "Pembaruan",
      "nav.download": "Unduh",
      "nav.getApk": "Unduh APK",
      "hero.osTag": "Android 7+",
      "hero.title": "Nonton seru<br />tanpa ribet",
      "hero.subtitle": "Beranda baru, scroll video di Fliix, rekap tahunan, stiker kustom, dan pesan antar pengguna. Ringan & gratis.",
      "hero.guide": "Panduan & FAQ",
      "hero.download": "Unduh APK",
      "features.heading": "Semua yang bikin<br />nonton makin asik",
      "features.cta": "Lihat riwayat fitur",
      "faq.heading": "Panduan & Bantuan",
      "faq.subtitle": "Jawaban cepat seputar instalasi APK, pembaruan versi, Fliix, stiker kustom, dan penggunaan Dongflix di Android.",
      "faq.placeholder": "Cari pertanyaan, misal: cara install APK...",
      "faq.open": "Cari",
      "faq.empty": "Tidak ditemukan jawaban untuk pencarian tersebut. Coba kata kunci lain.",
      "updates.heading": "Riwayat<br />pembaruan",
      "updates.all": "Semua versi di GitHub",
      "updates.latest": "Versi terbaru",
      "updates.prev": "Versi sebelumnya",
      "updates.dlBtn": "Unduh versi ini",
      "download.heading": "Unduh Dongflix APK",
      "download.directTitle": "Unduh langsung APK",
      "download.githubTitle": "Repositori GitHub",
      "download.githubSub": "Arsip semua versi & informasi rilis resmi",
      "download.note": "Cek sumber aplikasi sebelum menginstal. File APK diambil langsung dari rilis resmi GitHub zahrulmo01-gif/dongflixapk.",
      "footer.desc": "Aplikasi Android dengan pengalaman menonton yang cepat, ringan, dan modern bergaya Material You.",
      "footer.product": "Produk",
      "footer.helpCol": "Panduan",
      "footer.howInstall": "Cara instal APK",
      "footer.howUpdate": "Cara update",
      "footer.aboutFliix": "Tentang Fliix",
      "footer.stickers": "Stiker kustom",
      "footer.links": "Sumber",
      "footer.badge": "Desain Material You Expressive",
      "footer.dlLink": "Unduhan Resmi"
    },
    en: {
      skip: "Skip to content",
      "nav.home": "Home",
      "nav.features": "Features",
      "nav.help": "Help",
      "nav.updates": "Updates",
      "nav.download": "Download",
      "nav.getApk": "Download APK",
      "hero.osTag": "Android 7+",
      "hero.title": "Watch smarter<br />feel smoother",
      "hero.subtitle": "Redesigned home screen, Fliix video scroll, annual recap, custom stickers, and user messaging. Lightweight & free.",
      "hero.guide": "Guide & FAQ",
      "hero.download": "Download APK",
      "features.heading": "Everything built for<br />effortless watching",
      "features.cta": "See update history",
      "faq.heading": "Guide & Help",
      "faq.subtitle": "Quick answers about APK installation, updates, Fliix, custom stickers, and running Dongflix on Android.",
      "faq.placeholder": "Search questions, e.g. how to install APK...",
      "faq.open": "Search",
      "faq.empty": "No matching answers found. Try a different keyword.",
      "updates.heading": "Update<br />history",
      "updates.all": "All versions on GitHub",
      "updates.latest": "Latest version",
      "updates.prev": "Previous version",
      "updates.dlBtn": "Download this version",
      "download.heading": "Download Dongflix APK",
      "download.directTitle": "Direct APK download",
      "download.githubTitle": "GitHub repository",
      "download.githubSub": "Archive of all versions & official release notes",
      "download.note": "Verify app sources before installing. APK files are served directly from official GitHub releases at zahrulmo01-gif/dongflixapk.",
      "footer.desc": "An Android app built for a fast, lightweight, and modern Material You watching experience.",
      "footer.product": "Product",
      "footer.helpCol": "Guide",
      "footer.howInstall": "How to install APK",
      "footer.howUpdate": "How to update",
      "footer.aboutFliix": "About Fliix",
      "footer.stickers": "Custom stickers",
      "footer.links": "Resources",
      "footer.badge": "Material You Expressive Design",
      "footer.dlLink": "Official Download"
    }
  };

  /* ------------------------------------------------------------------------
     Features Data + Inline Phone Screen Mockups
     ------------------------------------------------------------------------ */
  const features = [
    {
      id: "home",
      chipId: "Beranda baru",
      chipEn: "New home",
      titleId: "Beranda baru yang segar",
      titleEn: "Fresh redesigned home",
      descId: "Tampilan beranda dirombak total di v2.2.0 agar lebih bersih, rapi, dan cepat saat mencari tontonan favoritmu.",
      descEn: "Completely redesigned in v2.2.0 so browsing feels cleaner, calmer, and faster whenever you open the app.",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"></path><path d="M5 9.5V20h14V9.5"></path></svg>`,
      screen: `
        <div class="ph-row">
          <span class="ph-title">Dongflix</span>
          <span class="ph-pill">v2.2.2</span>
        </div>
        <div class="ph-banner">
          <strong>Sorotan Hari Ini</strong>
          <span>Tata letak beranda baru · Material You</span>
        </div>
        <div class="ph-grid">
          <div class="ph-card"><div class="ph-thumb"></div><div class="ph-line"></div><div class="ph-line short"></div></div>
          <div class="ph-card"><div class="ph-thumb"></div><div class="ph-line"></div><div class="ph-line short"></div></div>
          <div class="ph-card"><div class="ph-thumb"></div><div class="ph-line"></div><div class="ph-line short"></div></div>
          <div class="ph-card"><div class="ph-thumb"></div><div class="ph-line"></div><div class="ph-line short"></div></div>
        </div>
        <div class="ph-nav-dots"><span class="ph-dot on"></span><span class="ph-dot"></span><span class="ph-dot"></span><span class="ph-dot"></span></div>
      `
    },
    {
      id: "fliix",
      chipId: "Fliix scroll",
      chipEn: "Fliix scroll",
      titleId: "Scroll video di Fliix",
      titleEn: "Scroll videos in Fliix",
      descId: "Hadir sejak v2.0.0 untuk menemani kamu scroll video pendek dengan geseran halus dan responsif langsung di aplikasi.",
      descEn: "Introduced in v2.0.0 to let you swipe through short videos smoothly right inside Dongflix.",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="12" height="18" rx="3"></rect><path d="M10 9.5l4.5 2.5L10 14.5v-5z" fill="currentColor"></path></svg>`,
      screen: `
        <div class="ph-row">
          <span class="ph-title">Fliix</span>
          <span class="ph-pill soft">Feed</span>
        </div>
        <div class="ph-video-card">
          <div class="ph-row"><span class="ph-pill">Untuk Kamu</span><span class="ph-pill soft">HD</span></div>
          <div class="ph-play-circle">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5.5v13l10-6.5z"/></svg>
          </div>
          <div>
            <div class="ph-title" style="margin-bottom:6px">Geser ke atas untuk berikutnya</div>
            <div class="ph-bar"><span></span></div>
          </div>
        </div>
        <div class="ph-nav-dots"><span class="ph-dot"></span><span class="ph-dot on"></span><span class="ph-dot"></span><span class="ph-dot"></span></div>
      `
    },
    {
      id: "player",
      chipId: "Tampilan nonton",
      chipEn: "Watch player",
      titleId: "Tampilan menonton modern",
      titleEn: "Modern watch screen",
      descId: "Layar pemutar video yang dirombak total supaya fokus pada tontonan, kontrol mudah dijangkau, dan stabil.",
      descEn: "An overhauled playback view designed to keep your video front and center with effortless controls.",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M10 8.5l6 3.5-6 3.5v-7z" fill="currentColor"></path></svg>`,
      screen: `
        <div class="ph-row">
          <span class="ph-title">Sedang diputar</span>
          <span class="ph-pill soft">1.0×</span>
        </div>
        <div class="ph-banner" style="height:126px">
          <div class="ph-play-circle" style="width:38px;height:38px">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5.5v13l10-6.5z"/></svg>
          </div>
          <div class="ph-bar"><span style="width:48%"></span></div>
        </div>
        <div class="ph-card">
          <div class="ph-row"><span class="ph-title">Episode 12</span><span class="ph-pill">Lanjut</span></div>
          <div class="ph-line"></div>
          <div class="ph-line short"></div>
        </div>
        <div class="ph-grid">
          <div class="ph-card"><div class="ph-line"></div><div class="ph-line short"></div></div>
          <div class="ph-card"><div class="ph-line"></div><div class="ph-line short"></div></div>
        </div>
      `
    },
    {
      id: "recap",
      chipId: "Rekap tahunan",
      chipEn: "Annual recap",
      titleId: "Halaman rekap tahunan",
      titleEn: "Your annual recap",
      descId: "Lihat rangkuman perjalanan menontonmu sepanjang tahun dalam satu halaman ringkas yang enak dilihat.",
      descEn: "See a clean visual summary of your watching activity and favorite moments from the entire year.",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path></svg>`,
      screen: `
        <div class="ph-row">
          <span class="ph-title">Rekap 2026</span>
          <span class="ph-pill">Baru</span>
        </div>
        <div class="ph-stat-box">
          <div class="ph-stat-num">365</div>
          <div class="ph-stat-lbl">Hari menemani waktu santaimu</div>
        </div>
        <div class="ph-grid">
          <div class="ph-stat-box"><div class="ph-stat-num" style="font-size:20px">Fliix</div><div class="ph-stat-lbl">Mode favorit</div></div>
          <div class="ph-stat-box"><div class="ph-stat-num" style="font-size:20px">v2.2</div><div class="ph-stat-lbl">Edisi terbaru</div></div>
        </div>
        <div class="ph-card"><div class="ph-title" style="font-size:11px">Kilas balik tontonan</div><div class="ph-bar"><span style="width:82%"></span></div></div>
      `
    },
    {
      id: "stickers",
      chipId: "Stiker kustom",
      chipEn: "Custom stickers",
      titleId: "Upload stiker sendiri",
      titleEn: "Upload custom stickers",
      descId: "Stiker picker tampil lebih bagus dan rapi. Sekarang kamu bebas mengunggah stiker buatan sendiri langsung dari perangkat.",
      descEn: "A cleaner, upgraded sticker picker that now lets you upload your very own custom stickers.",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 9 9c0-1.5-.3-2.5-1-3.5L15.5 4c-1-.7-2-1-3.5-1z"></path><path d="M15 3v4a2 2 0 0 0 2 2h4"></path></svg>`,
      screen: `
        <div class="ph-row">
          <span class="ph-title">Stiker Picker</span>
          <span class="ph-pill">+ Upload</span>
        </div>
        <div class="ph-sticker-grid">
          <div class="ph-sticker">✨</div>
          <div class="ph-sticker">🔥</div>
          <div class="ph-sticker">🎬</div>
          <div class="ph-sticker">🍿</div>
          <div class="ph-sticker">💜</div>
          <div class="ph-sticker">😎</div>
        </div>
        <div class="ph-card">
          <div class="ph-title" style="font-size:11px">Stiker kustom kamu</div>
          <div class="ph-line"></div>
          <div class="ph-line short"></div>
        </div>
      `
    },
    {
      id: "messages",
      chipId: "Pesan user",
      chipEn: "Direct chat",
      titleId: "Pesan antar pengguna",
      titleEn: "User-to-user chat",
      descId: "Kirim pesan dan sapa sesama pengguna Dongflix langsung di dalam aplikasi tanpa perlu berpindah platform.",
      descEn: "Send messages and chat directly with other Dongflix users without leaving the app.",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
      screen: `
        <div class="ph-row">
          <span class="ph-title">Pesan</span>
          <span class="ph-pill">Online</span>
        </div>
        <div class="ph-chat-bubble">Udah coba tampilan beranda baru di v2.2.2?</div>
        <div class="ph-chat-bubble me">Udah! Smooth banget, Fliix juga makin ringan.</div>
        <div class="ph-chat-bubble">Aku juga barusan upload stiker sendiri 🎉</div>
        <div class="ph-card" style="margin-top:auto;padding:8px 12px;border-radius:999px">
          <div class="ph-line short"></div>
        </div>
      `
    },
    {
      id: "lightweight",
      chipId: "Ringan & cepat",
      chipEn: "Lightweight",
      titleId: "Optimasi rutin & ringan",
      titleEn: "Optimized & lightweight",
      descId: "Dengan ukuran sekitar 16.1 MB dan pembaruan berkala, Dongflix dirancang ringan dan stabil di berbagai perangkat Android.",
      descEn: "At roughly 16.1 MB with regular bug-fix releases, Dongflix stays fast and light across Android phones.",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"></path></svg>`,
      screen: `
        <div class="ph-row">
          <span class="ph-title">Info Aplikasi</span>
          <span class="ph-pill">Optimal</span>
        </div>
        <div class="ph-stat-box">
          <div class="ph-stat-num">16.1 MB</div>
          <div class="ph-stat-lbl">Ukuran paket APK v2.2.2</div>
        </div>
        <div class="ph-card">
          <div class="ph-row"><span class="ph-title" style="font-size:11px">Stabilitas rilis</span><span class="ph-pill soft">99%</span></div>
          <div class="ph-bar"><span style="width:94%"></span></div>
        </div>
        <div class="ph-card">
          <div class="ph-title" style="font-size:11px">Perbaikan bug & performa</div>
          <div class="ph-line short"></div>
        </div>
      `
    }
  ];

  /* ------------------------------------------------------------------------
     FAQ Data
     ------------------------------------------------------------------------ */
  const faqData = [
    {
      id: "install",
      chipId: "Cara instal APK",
      chipEn: "How to install",
      qId: "Bagaimana cara menginstal Dongflix APK di Android?",
      qEn: "How do I install Dongflix APK on Android?",
      aId: "Unduh file APK terbaru dari tombol Unduh APK di halaman ini. Setelah selesai, buka file .apk dari notifikasi atau Pengelola File. Jika muncul izin, aktifkan \"Instal dari sumber tidak dikenal\" untuk browser/file manager kamu, lalu tekan Instal.",
      aEn: "Download the latest APK using the button on this page. Open the .apk file from your notifications or File Manager, allow \"Install unknown apps\" for your browser or file manager if prompted, then tap Install."
    },
    {
      id: "update",
      chipId: "Cara update",
      chipEn: "How to update",
      qId: "Apakah perlu uninstall versi lama saat update ke v2.2.2?",
      qEn: "Do I need to uninstall the old version before updating?",
      aId: "Umumnya tidak perlu. Cukup unduh APK versi terbaru dan instal langsung menimpa versi sebelumnya. Jika terjadi konflik tanda tangan atau error instalasi, hapus versi lama lalu instal ulang APK terbaru.",
      aEn: "Usually no. Simply download the latest APK and install it over the existing version. If you hit a signature conflict or install error, uninstall the older build and install the latest one fresh."
    },
    {
      id: "fliix",
      chipId: "Apa itu Fliix?",
      chipEn: "What is Fliix?",
      qId: "Apa itu fitur Fliix di Dongflix?",
      qEn: "What is the Fliix feature inside Dongflix?",
      aId: "Fliix adalah fitur feed scroll video vertikal yang hadir sejak v2.0.0 untuk menemani kamu menjelajahi video pendek secara cepat dan praktis langsung di dalam aplikasi Dongflix.",
      aEn: "Fliix is a vertical video scrolling feed introduced in v2.0.0 so you can browse short videos effortlessly right inside Dongflix."
    },
    {
      id: "sticker",
      chipId: "Stiker kustom",
      chipEn: "Custom stickers",
      qId: "Bagaimana cara memakai atau upload stiker sendiri?",
      qEn: "How do I upload my own custom stickers?",
      aId: "Pastikan kamu sudah memakai Dongflix v2.2.1 atau v2.2.2. Buka stiker picker di fitur chat/komentar, lalu gunakan opsi upload stiker untuk menambahkan gambar stiker pilihanmu sendiri.",
      aEn: "Make sure you're running Dongflix v2.2.1 or v2.2.2. Open the upgraded sticker picker in messaging/comments and use the upload option to add your own sticker images."
    },
    {
      id: "error",
      chipId: "Error instalasi",
      chipEn: "Install errors",
      qId: "Kenapa muncul \"Aplikasi tidak terinstal\"?",
      qEn: "Why do I get \"App not installed\"?",
      aId: "Pastikan ruang penyimpanan Android cukup (minimal beberapa ratus MB kosong), file APK selesai terunduh penuh (~16.1 MB), dan tidak ada sisa instalasi lama yang bentrok. Unduh ulang langsung dari GitHub Releases bila file rusak.",
      aEn: "Make sure you have enough free storage, the APK finished downloading completely (~16.1 MB), and no conflicting old build remains. Re-download directly from GitHub Releases if the file seems corrupted."
    }
  ];

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function formatSize(bytes) {
    if (!bytes || isNaN(bytes)) return "16.1 MB";
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function formatDate(iso, lang) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return lang === "en" ? "Dec 25, 2026" : "25 Des 2026";
    return d.toLocaleDateString(lang === "en" ? "en-US" : "id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  /* ------------------------------------------------------------------------
     Theme Switcher (Dark Default / Light)
     ------------------------------------------------------------------------ */
  function applyTheme(theme, animate = false) {
    state.theme = theme;
    localStorage.setItem("df_theme", theme);
    const commit = () => {
      document.documentElement.setAttribute("data-theme", theme);
      const meta = $("#metaThemeColor");
      if (meta) meta.setAttribute("content", theme === "light" ? "#fdf8fd" : "#121112");
      $$("[data-theme-set]").forEach((btn) => {
        const active = btn.dataset.themeSet === theme;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    };

    if (animate && document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(commit);
    } else {
      commit();
    }
  }

  /* ------------------------------------------------------------------------
     i18n Translation
     ------------------------------------------------------------------------ */
  function applyLang(lang) {
    state.lang = lang;
    localStorage.setItem("df_lang", lang);
    document.documentElement.lang = lang;
    const dict = i18n[lang] || i18n.id;

    $("#langLabel").textContent = lang.toUpperCase();
    $$(".lang-opt").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.lang === lang);
    });

    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    $$("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key]) el.innerHTML = dict[key];
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    syncLatestMetadata();
    renderFeatures();
    renderFaq();
    renderVersions();
    requestAnimationFrame(() => {
      updateNavIndicator();
      updateVersionIndicator();
    });
  }

  /* ------------------------------------------------------------------------
     Latest APK Metadata Sync
     ------------------------------------------------------------------------ */
  function syncLatestMetadata() {
    const latest = state.releases[0];
    if (!latest) return;
    const verLabel = `v${latest.version.replace(/^v/, "")}`;
    const dateLabel = state.lang === "en" ? latest.dateEn : latest.dateId;

    $$(".js-latest-version").forEach((el) => (el.textContent = verLabel));
    $$(".js-latest-size").forEach((el) => (el.textContent = latest.size));
    $$(".js-latest-date").forEach((el) => (el.textContent = dateLabel));
    $$(".js-latest-label").forEach((el) => {
      el.textContent = state.lang === "en" ? `${verLabel} Latest` : `${verLabel} Terbaru`;
    });
    $$(".js-apk-link").forEach((el) => {
      el.setAttribute("href", latest.url || DEFAULT_APK_URL);
    });

    const sub = $("#directDownloadSub");
    if (sub) sub.textContent = `dongflix-${verLabel}.apk · GitHub Releases`;
  }

  async function hydrateFromRepo() {
    try {
      const res = await fetch("update-apk.json", { cache: "no-store" });
      if (res.ok) {
        const arr = await res.json();
        const item = Array.isArray(arr) ? arr[0] : arr;
        if (item && item.version) {
          const cleanVer = String(item.version).replace(/^v/, "");
          const existing = state.releases.find((r) => r.version === cleanVer);
          if (existing) {
            existing.url = item.linkup || existing.url;
          } else {
            state.releases.forEach((r) => (r.latest = false));
            state.releases.unshift({
              version: cleanVer,
              dateId: "Terbaru",
              dateEn: "Latest",
              size: "APK",
              latest: true,
              url: item.linkup || DEFAULT_APK_URL,
              changesId: [{ type: "add", text: item.update || "Perbaikan bug dan optimasi." }],
              changesEn: [{ type: "add", text: item.update || "Bug fixes and optimizations." }]
            });
          }
          syncLatestMetadata();
          renderVersions();
        }
      }
    } catch {
      // Fallback gracefully to bundled release list when opened via file://
    }

    try {
      const ghRes = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=6`);
      if (ghRes.ok) {
        const data = await ghRes.json();
        if (Array.isArray(data) && data.length) {
          data.forEach((rel) => {
            const cleanVer = String(rel.tag_name || "").replace(/^v/, "");
            const match = state.releases.find((r) => r.version === cleanVer);
            const asset = Array.isArray(rel.assets) ? rel.assets.find((a) => a.name.endsWith(".apk")) : null;
            if (match) {
              if (rel.published_at) {
                match.dateId = formatDate(rel.published_at, "id");
                match.dateEn = formatDate(rel.published_at, "en");
              }
              if (asset && asset.size) match.size = formatSize(asset.size);
              if (asset && asset.browser_download_url) match.url = asset.browser_download_url;
            }
          });
          syncLatestMetadata();
          renderVersions();
        }
      }
    } catch {
      // Offline / rate-limited safe fallback
    }
  }

  /* ------------------------------------------------------------------------
     Header Scroll & Sliding Nav Pill Indicator
     ------------------------------------------------------------------------ */
  const siteHeader = $("#siteHeader");
  const navLinksEl = $("#navLinks");
  const navInd = $("#navInd");
  let currentNavEl = $(".nav-link.is-active");

  function moveIndicator(el) {
    if (!navInd || !navLinksEl || !el || window.innerWidth <= 1120) return;
    const parentRect = navLinksEl.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    navInd.style.width = `${elRect.width}px`;
    navInd.style.transform = `translateX(${elRect.left - parentRect.left}px)`;
    navInd.style.opacity = "1";
  }

  function updateNavIndicator() {
    moveIndicator(currentNavEl || $(".nav-link.is-active"));
  }

  function initNav() {
    const onScroll = () => {
      siteHeader.classList.toggle("is-stuck", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    $$(".nav-link").forEach((link) => {
      link.addEventListener("mouseenter", () => moveIndicator(link));
      link.addEventListener("focus", () => moveIndicator(link));
      link.addEventListener("click", () => {
        $$(".nav-link").forEach((l) => l.classList.remove("is-active"));
        link.classList.add("is-active");
        currentNavEl = link;
        moveIndicator(link);
      });
    });

    if (navLinksEl) {
      navLinksEl.addEventListener("mouseleave", () => updateNavIndicator());
    }

    const sections = ["fitur", "bantuan", "pembaruan", "unduh"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const io = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) {
            const target = $(`.nav-link[data-nav="${visible.target.id}"]`);
            if (target) {
              $$(".nav-link").forEach((l) => l.classList.remove("is-active"));
              target.classList.add("is-active");
              currentNavEl = target;
              moveIndicator(target);
            }
          }
        },
        { rootMargin: "-30% 0px -50% 0px", threshold: [0.15, 0.35, 0.6] }
      );
      sections.forEach((s) => io.observe(s));
    }

    window.addEventListener("resize", () => {
      updateNavIndicator();
      updateVersionIndicator();
    });
  }

  /* ------------------------------------------------------------------------
     Features Chips + Phone Screen Slider
     ------------------------------------------------------------------------ */
  function renderFeatures() {
    const chipsWrap = $("#featureChips");
    const viewport = $("#phoneViewport");
    if (!chipsWrap || !viewport) return;

    chipsWrap.innerHTML = features
      .map((f, idx) => {
        const label = state.lang === "en" ? f.chipEn : f.chipId;
        const active = idx === state.activeFeature;
        return `
          <button type="button" role="tab" aria-selected="${active}" class="fchip ${active ? "is-active" : ""}" data-feature-idx="${idx}">
            <span class="fchip-check" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4.5 10.5l3.5 3.5 7.5-8"></path>
              </svg>
            </span>
            <span>${label}</span>
          </button>
        `;
      })
      .join("");

    if (viewport.children.length !== features.length) {
      viewport.innerHTML = features
        .map(
          (f, idx) =>
            `<div class="phone-slide ${idx === state.activeFeature ? "is-active" : ""}" data-slide="${idx}">${f.screen}</div>`
        )
        .join("");
    }

    applyFeatureCopy(state.activeFeature, false);

    $$(".fchip", chipsWrap).forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextIdx = Number(btn.dataset.featureIdx);
        if (nextIdx === state.activeFeature) return;
        const prevIdx = state.activeFeature;
        state.activeFeature = nextIdx;

        $$(".fchip", chipsWrap).forEach((b, i) => {
          const on = i === nextIdx;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", String(on));
        });

        $$(".phone-slide", viewport).forEach((slide, i) => {
          slide.classList.remove("is-active", "is-prev");
          if (i === nextIdx) slide.classList.add("is-active");
          else if (i === prevIdx) slide.classList.add("is-prev");
        });

        applyFeatureCopy(nextIdx, true);
      });
    });

    bindPressables(chipsWrap);
  }

  function applyFeatureCopy(idx, animate) {
    const f = features[idx];
    const copy = $(".feature-copy");
    const iconWell = $("#featureIconWell");
    const titleEl = $("#featureTitle");
    const descEl = $("#featureDesc");
    if (!f || !copy || !titleEl || !descEl || !iconWell) return;

    const update = () => {
      iconWell.innerHTML = f.icon;
      titleEl.textContent = state.lang === "en" ? f.titleEn : f.titleId;
      descEl.textContent = state.lang === "en" ? f.descEn : f.descId;
    };

    if (!animate) {
      update();
      return;
    }

    copy.classList.add("is-swapping");
    setTimeout(() => {
      update();
      copy.classList.remove("is-swapping");
    }, 150);
  }

  /* ------------------------------------------------------------------------
     FAQ Search + Quick Chips + Segmented Accordion
     ------------------------------------------------------------------------ */
  function renderFaq() {
    const chipsEl = $("#faqChips");
    const panelEl = $("#faqPanel");
    if (!chipsEl || !panelEl) return;

    chipsEl.innerHTML = faqData
      .map((item) => {
        const label = state.lang === "en" ? item.chipEn : item.chipId;
        const active = state.activeFaqTopic === item.id;
        return `<button type="button" class="qchip ${active ? "is-active" : ""}" data-faq-topic="${item.id}">${label}</button>`;
      })
      .join("");

    $$(".qchip", chipsEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.faqTopic;
        if (state.activeFaqTopic === id) {
          state.activeFaqTopic = "all";
          state.faqQuery = "";
          const inp = $("#faqInput");
          if (inp) inp.value = "";
        } else {
          state.activeFaqTopic = id;
          state.openFaqId = id;
          state.faqQuery = "";
          const inp = $("#faqInput");
          if (inp) inp.value = "";
        }
        renderFaq();
      });
    });

    const q = state.faqQuery.trim().toLowerCase();
    const filtered = faqData.filter((item) => {
      if (q) {
        const text = `${item.qId} ${item.qEn} ${item.aId} ${item.aEn} ${item.chipId} ${item.chipEn}`.toLowerCase();
        return text.includes(q);
      }
      return true;
    });

    if (!filtered.length) {
      panelEl.innerHTML = `<div class="faq-empty">${i18n[state.lang]["faq.empty"]}</div>`;
      return;
    }

    panelEl.innerHTML = filtered
      .map((item) => {
        const isOpen = q ? true : state.openFaqId === item.id;
        const question = state.lang === "en" ? item.qEn : item.qId;
        const answer = state.lang === "en" ? item.aEn : item.aId;
        return `
          <div class="faq-item ${isOpen ? "is-open" : ""}" data-faq-id="${item.id}">
            <button type="button" class="faq-trigger" aria-expanded="${isOpen}">
              <span>${question}</span>
              <svg class="chev" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5.5 7.75L10 12.25l4.5-4.5"></path>
              </svg>
            </button>
            <div class="faq-body">
              <div class="faq-body-inner"><p>${answer}</p></div>
            </div>
          </div>
        `;
      })
      .join("");

    $$(".faq-trigger", panelEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".faq-item");
        const id = wrap.dataset.faqId;
        state.openFaqId = state.openFaqId === id ? null : id;
        state.activeFaqTopic = state.openFaqId || "all";
        renderFaq();
      });
    });

    bindPressables(chipsEl);
  }

  /* ------------------------------------------------------------------------
     Update History Selector + Sliding Radio Indicator + Mobile Carousel
     ------------------------------------------------------------------------ */
  function updateVersionIndicator() {
    const list = $("#versionList");
    const ind = $("#versionInd");
    if (!list || !ind) return;
    const active = $(`.vrow[data-ver-idx="${state.activeVersion}"]`, list);
    if (!active) return;
    ind.style.height = `${active.offsetHeight}px`;
    ind.style.transform = `translateY(${active.offsetTop}px)`;
  }

  function renderVersions() {
    const list = $("#versionList");
    const carousel = $("#updatesCarousel");
    if (!list || !carousel) return;

    const existingRows = $$(".vrow", list);
    existingRows.forEach((r) => r.remove());

    state.releases.forEach((rel, idx) => {
      const dateStr = state.lang === "en" ? rel.dateEn : rel.dateId;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.dataset.verIdx = String(idx);
      btn.className = `vrow ${idx === state.activeVersion ? "is-active" : ""}`;
      btn.setAttribute("aria-selected", String(idx === state.activeVersion));
      btn.innerHTML = `
        <span class="vrow-main">
          <span class="vradio" aria-hidden="true"></span>
          <span class="vrow-ver">v${rel.version}</span>
        </span>
        <span class="vrow-date">${dateStr}</span>
      `;
      btn.addEventListener("click", () => {
        state.activeVersion = idx;
        $$(".vrow", list).forEach((row, i) => {
          const on = i === idx;
          row.classList.toggle("is-active", on);
          row.setAttribute("aria-selected", String(on));
        });
        updateVersionIndicator();
        renderActiveVersionCard();
      });
      list.appendChild(btn);
    });

    renderActiveVersionCard();
    requestAnimationFrame(updateVersionIndicator);

    // Mobile horizontal carousel
    carousel.innerHTML = state.releases
      .map((rel) => {
        const dateStr = state.lang === "en" ? rel.dateEn : rel.dateId;
        const badge = rel.latest ? i18n[state.lang]["updates.latest"] : i18n[state.lang]["updates.prev"];
        const items = state.lang === "en" ? rel.changesEn : rel.changesId;
        return `
          <article class="ucar-card">
            <div class="ph-row">
              <span class="m-tag ${rel.latest ? "is-primary" : "is-glass"}">${badge}</span>
              <span class="vrow-date">${rel.size}</span>
            </div>
            <div>
              <div class="update-ver" style="font-size:34px">v${rel.version}</div>
              <div class="update-meta">${dateStr}</div>
            </div>
            <div class="changes-list">
              ${items
                .map(
                  (c) => `
                <div class="change-row">
                  <span class="change-ico ${c.type === "fix" ? "fix" : ""}" aria-hidden="true">${changeIcon(c.type)}</span>
                  <span>${c.text}</span>
                </div>`
                )
                .join("")}
            </div>
            <a href="${rel.url}" class="pill-btn primary-sm pressable" style="width:100%">${i18n[state.lang]["updates.dlBtn"]}</a>
          </article>
        `;
      })
      .join("");
  }

  function changeIcon(type) {
    if (type === "fix") {
      return `<svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l1.1-1.1a5 5 0 0 1-6.5 6.5l-6.1 6.1a2 2 0 1 1-2.8-2.8l6.1-6.1a5 5 0 0 1 6.5-6.5z" transform="scale(.78) translate(1,1)"/></svg>`;
    }
    return `<svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M10 4v12M4 10h12"/></svg>`;
  }

  function renderActiveVersionCard() {
    const rel = state.releases[state.activeVersion];
    if (!rel) return;

    const statusTag = $("#updateStatusTag");
    const verEl = $("#updateVer");
    const metaEl = $("#updateMeta");
    const dlBtn = $("#updateDownloadBtn");
    const listEl = $("#changesList");

    const dateStr = state.lang === "en" ? rel.dateEn : rel.dateId;
    statusTag.textContent = rel.latest ? i18n[state.lang]["updates.latest"] : i18n[state.lang]["updates.prev"];
    statusTag.className = `m-tag ${rel.latest ? "is-primary" : "is-glass"}`;
    verEl.textContent = `v${rel.version}`;
    metaEl.textContent = `${dateStr} · ${rel.size}`;
    dlBtn.setAttribute("href", rel.url);

    const items = state.lang === "en" ? rel.changesEn : rel.changesId;
    listEl.innerHTML = items
      .map(
        (c) => `
      <div class="change-row">
        <span class="change-ico ${c.type === "fix" ? "fix" : ""}" aria-hidden="true">${changeIcon(c.type)}</span>
        <span>${c.text}</span>
      </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Micro-interactions: Squishy Press & Magnetic Cursor
     ------------------------------------------------------------------------ */
  function bindPressables(root = document) {
    $$(".pressable, .fchip, .qchip", root).forEach((el) => {
      if (el.dataset.pressBound) return;
      el.dataset.pressBound = "1";
      const down = () => el.classList.add("is-pressed");
      const up = () => el.classList.remove("is-pressed");
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointerleave", up);
      el.addEventListener("pointercancel", up);
    });
  }

  function initMagnetic() {
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const dx = ((e.clientX - (rect.left + rect.width / 2)) / rect.width) * 8;
        const dy = ((e.clientY - (rect.top + rect.height / 2)) / rect.height) * 6;
        el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     Dropdowns & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initControls() {
    // Theme toggle
    $$("[data-theme-set]").forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.dataset.themeSet, true));
    });

    // Language menu
    const langBtn = $("#langBtn");
    const langMenu = $("#langMenu");
    const closeLang = () => {
      langBtn.setAttribute("aria-expanded", "false");
      langMenu.classList.remove("is-open");
    };
    langBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = langBtn.getAttribute("aria-expanded") !== "true";
      langBtn.setAttribute("aria-expanded", String(open));
      langMenu.classList.toggle("is-open", open);
    });
    $$(".lang-opt").forEach((opt) => {
      opt.addEventListener("click", () => {
        applyLang(opt.dataset.lang);
        closeLang();
      });
    });
    document.addEventListener("click", (e) => {
      if (!langMenu.contains(e.target) && e.target !== langBtn) closeLang();
    });

    // FAQ search form
    const faqForm = $("#faqSearchForm");
    const faqInput = $("#faqInput");
    faqInput.addEventListener("input", () => {
      state.faqQuery = faqInput.value;
      renderFaq();
    });
    faqForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.faqQuery = faqInput.value;
      renderFaq();
    });

    // Footer FAQ quick jumps
    $$("[data-faq-jump]").forEach((a) => {
      a.addEventListener("click", () => {
        const id = a.dataset.faqJump;
        state.activeFaqTopic = id;
        state.openFaqId = id;
        state.faqQuery = "";
        if (faqInput) faqInput.value = "";
        renderFaq();
      });
    });

    // Mobile drawer
    const toggle = $("#menuToggle");
    const closeBtn = $("#drawerClose");
    const drawer = $("#mobileDrawer");
    const backdrop = $("#drawerBackdrop");
    const setDrawer = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      drawer.classList.toggle("is-open", open);
      if (open) {
        backdrop.hidden = false;
        requestAnimationFrame(() => backdrop.classList.add("is-open"));
      } else {
        backdrop.classList.remove("is-open");
        setTimeout(() => (backdrop.hidden = true), 260);
      }
    };
    toggle.addEventListener("click", () => setDrawer(true));
    closeBtn.addEventListener("click", () => setDrawer(false));
    backdrop.addEventListener("click", () => setDrawer(false));
    $$(".drawer-link, #drawerApkBtn").forEach((el) => el.addEventListener("click", () => setDrawer(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLang();
        setDrawer(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    applyTheme(state.theme, false);
    applyLang(state.lang);
    initNav();
    initControls();
    bindPressables();
    initMagnetic();
    hydrateFromRepo();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
