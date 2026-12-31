/* ==========================================================================
   Dongflix APK — Interactive Material You Logic
   ========================================================================== */

(() => {
  "use strict";

  const REPO = "zahrulmo01-gif/dongflixapk";
  const DEFAULT_APK_URL = `https://github.com/${REPO}/releases/download/v2.2.3/dongflix-v2.2.3.apk`;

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
        version: "2.2.3",
        dateId: "31 Des 2026",
        dateEn: "Dec 31, 2026",
        size: "16.2 MB",
        fileName: "dongflix-v2.2.3.apk",
        latest: true,
        url: `https://github.com/${REPO}/releases/download/v2.2.3/dongflix-v2.2.3.apk`,
        changesId: [
          { type: "fix", text: "Perbaikan bug dan peningkatan stabilitas aplikasi." },
          { type: "add", text: "Optimasi performa agar navigasi dan pemutaran video terasa lebih ringan." }
        ],
        changesEn: [
          { type: "fix", text: "Bug fixes and overall stability improvements." },
          { type: "add", text: "Performance optimizations for smoother navigation and video playback." }
        ]
      },
      {
        version: "2.2.2",
        dateId: "25 Des 2026",
        dateEn: "Dec 25, 2026",
        size: "16.1 MB",
        fileName: "dongflix-v2.2.2.apk",
        latest: false,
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
      "hero.title": "Streaming donghua<br />makin seru",
      "hero.subtitle": "Nonton donghua ongoing sub Indo di Android lengkap dengan Fliix scroll video, Live Chat komunitas, Leaderboard EXP, Rekap Tahunan, dan stiker kustom. Ringan (~16 MB) & gratis.",
      "hero.guide": "Panduan & FAQ",
      "hero.web": "Lihat versi web",
      "hero.download": "Unduh APK",
      "features.heading": "Semua yang bikin<br />nonton makin asik",
      "features.cta": "Lihat riwayat fitur",
      "gallery.heading": "Tampilan aplikasi",
      "gallery.subtitle": "Cuplikan asli dari Dongflix di Android — klik gambar untuk memperbesar.",
      "faq.heading": "Panduan & Bantuan",
      "faq.subtitle": "Jawaban cepat seputar instalasi APK, pembaruan versi, Fliix, stiker kustom, dan penggunaan Dongflix di Android.",
      "faq.placeholder": "Cari pertanyaan, misal: cara install APK...",
      "faq.open": "Cari",
      "faq.empty": "Tidak ditemukan jawaban untuk pencarian tersebut. Coba kata kunci lain.",
      "updates.heading": "Riwayat<br />pembaruan",
      "updates.all": "Unduh versi terbaru",
      "updates.latest": "Versi terbaru",
      "updates.prev": "Versi sebelumnya",
      "updates.dlBtn": "Unduh versi ini",
      "download.heading": "Unduh Dongflix APK",
      "download.directTitle": "Unduh langsung APK",
      "download.tgTitle": "Channel Telegram",
      "download.tgSub": "t.me/dongflix · Info update & rilis terbaru",
      "download.webTitle": "Lihat versi web",
      "download.webSub": "dongflix.my.id · Nonton langsung dari browser",
      "download.note": "Cek sumber aplikasi sebelum menginstal. Pastikan mengunduh APK resmi hanya dari halaman Dongflix.",
      "footer.desc": "Aplikasi Android untuk streaming donghua ongoing sub Indo lengkap dengan Fliix, Live Chat komunitas, dan Leaderboard EXP.",
      "footer.product": "Produk",
      "footer.helpCol": "Panduan",
      "footer.howInstall": "Cara instal APK",
      "footer.howUpdate": "Cara update",
      "footer.aboutFliix": "Tentang Fliix",
      "footer.stickers": "Stiker kustom",
      "footer.links": "Tautan",
      "footer.tgLink": "Channel Telegram",
      "footer.webLink": "Versi Web",
      "footer.gallery": "Tampilan Aplikasi",
      "footer.badge": "Desain Material You Expressive",
      "footer.dlLink": "Unduhan Resmi",
      "hl.version": "Rilis terbaru",
      "hl.size": "Ringan & cepat",
      "hl.os": "Kompatibel luas",
      "hl.freeTitle": "Gratis",
      "hl.free": "Bebas unduh APK",
      "why.heading": "Kenapa pilih Dongflix?",
      "why.subtitle": "Dirancang khusus untuk penggemar donghua di Android agar menonton terasa cepat, nyaman, dan penuh fitur komunitas.",
      "why.c1t": "Donghua Ongoing Sub Indo",
      "why.c1d": "Ikuti episode terbaru yang tertata rapi di rak Populer Hari Ini dan Baru Diupdate lengkap dengan daftar episode cepat.",
      "why.c2t": "Fliix Scroll Video",
      "why.c2d": "Nikmati mode scroll video vertikal yang mulus untuk mengisi waktu santai langsung di dalam aplikasi Dongflix.",
      "why.c3t": "Live Chat & Stiker Kustom",
      "why.c3d": "Ngobrol sesama penonton lewat Live Chat, balas pesan, kirim foto, dan upload stiker buatanmu sendiri dari stiker picker.",
      "why.c4t": "Leaderboard & Cek-in Harian",
      "why.c4d": "Kumpulkan EXP dari aktivitas menonton dan cek-in harian, naikkan level profil, dan kejar posisi Top 3 Leaderboard.",
      "why.c5t": "Rekap Donghua Tahunan",
      "why.c5d": "Lihat kilas balik perjalanan menontonmu sepanjang tahun dalam satu halaman ringkas yang keren untuk dibagikan.",
      "why.c6t": "Ringan & Update Rutin",
      "why.c6d": "Ukuran file sekitar 16.1 MB dengan optimasi rutin agar tetap mulus dan hemat ruang di berbagai HP Android.",
      "steps.heading": "Cara instal dalam 3 langkah",
      "steps.subtitle": "Cuma butuh kurang dari satu menit untuk mulai menonton Dongflix di perangkat Android kamu.",
      "steps.s1t": "Unduh APK terbaru",
      "steps.s1d": "Tekan tombol Unduh APK di halaman ini untuk mendapatkan file dongflix-v2.2.2.apk berukuran sekitar 16.1 MB.",
      "steps.s2t": "Izinkan sumber aplikasi",
      "steps.s2d": "Buka file .apk yang selesai diunduh, lalu aktifkan izin “Instal dari sumber tidak dikenal” pada browser jika diminta.",
      "steps.s3t": "Instal & mulai nonton",
      "steps.s3d": "Tekan Instal, tunggu beberapa detik hingga selesai, lalu buka Dongflix dan nikmati donghua favoritmu.",
      "comm.badge": "Komunitas Resmi",
      "comm.heading": "Jangan ketinggalan update terbaru",
      "comm.desc": "Gabung channel Telegram Dongflix untuk info rilis APK terbaru, pengumuman fitur, atau tonton langsung lewat versi web kapan saja.",
      "comm.tg": "Gabung Telegram"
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
      "hero.title": "Stream donghua<br />without the hassle",
      "hero.subtitle": "Watch ongoing donghua on Android with Fliix video scroll, community Live Chat, EXP Leaderboard, Annual Recap, and custom stickers. Lightweight (~16 MB) & free.",
      "hero.guide": "Guide & FAQ",
      "hero.web": "Open web version",
      "hero.download": "Download APK",
      "features.heading": "Everything built for<br />effortless watching",
      "features.cta": "See update history",
      "gallery.heading": "App screenshots",
      "gallery.subtitle": "Real captures from Dongflix on Android — tap any screenshot to zoom in.",
      "faq.heading": "Guide & Help",
      "faq.subtitle": "Quick answers about APK installation, updates, Fliix, custom stickers, and running Dongflix on Android.",
      "faq.placeholder": "Search questions, e.g. how to install APK...",
      "faq.open": "Search",
      "faq.empty": "No matching answers found. Try a different keyword.",
      "updates.heading": "Update<br />history",
      "updates.all": "Download latest version",
      "updates.latest": "Latest version",
      "updates.prev": "Previous version",
      "updates.dlBtn": "Download this version",
      "download.heading": "Download Dongflix APK",
      "download.directTitle": "Direct APK download",
      "download.tgTitle": "Telegram channel",
      "download.tgSub": "t.me/dongflix · News, updates & releases",
      "download.webTitle": "Open web version",
      "download.webSub": "dongflix.my.id · Watch directly in your browser",
      "download.note": "Verify app sources before installing. Make sure to download official APKs only from Dongflix.",
      "footer.desc": "An Android app for streaming ongoing donghua with Fliix, community Live Chat, and an EXP Leaderboard.",
      "footer.product": "Product",
      "footer.helpCol": "Guide",
      "footer.howInstall": "How to install APK",
      "footer.howUpdate": "How to update",
      "footer.aboutFliix": "About Fliix",
      "footer.stickers": "Custom stickers",
      "footer.links": "Links",
      "footer.tgLink": "Telegram Channel",
      "footer.webLink": "Web Version",
      "footer.gallery": "App Screenshots",
      "footer.badge": "Material You Expressive Design",
      "footer.dlLink": "Official Download",
      "hl.version": "Latest release",
      "hl.size": "Fast & lightweight",
      "hl.os": "Wide compatibility",
      "hl.freeTitle": "Free",
      "hl.free": "Free APK download",
      "why.heading": "Why choose Dongflix?",
      "why.subtitle": "Purpose-built for donghua fans on Android with fast playback, clean design, and lively community features.",
      "why.c1t": "Ongoing Donghua Catalog",
      "why.c1d": "Follow the latest episodes neatly organized in Trending Today and Newly Updated shelves with a quick episode picker.",
      "why.c2t": "Fliix Video Scroll",
      "why.c2d": "Enjoy a smooth vertical short-video feed built right inside Dongflix for quick entertainment between episodes.",
      "why.c3t": "Live Chat & Custom Stickers",
      "why.c3d": "Chat with fellow viewers, reply to messages, share images, and upload your own custom stickers from the sticker picker.",
      "why.c4t": "Leaderboard & Daily Check-in",
      "why.c4d": "Earn EXP by watching and checking in daily, level up your profile, and compete for the Top 3 Leaderboard spots.",
      "why.c5t": "Annual Donghua Recap",
      "why.c5d": "Look back at your watching highlights across the entire year on one crisp, shareable recap page.",
      "why.c6t": "Lightweight & Updated",
      "why.c6d": "A compact ~16.1 MB APK with regular bug fixes and performance tuning so it runs smoothly across Android devices.",
      "steps.heading": "Install in 3 easy steps",
      "steps.subtitle": "It takes less than a minute to start watching Dongflix on your Android phone.",
      "steps.s1t": "Download the latest APK",
      "steps.s1d": "Tap the Download APK button on this page to get dongflix-v2.2.2.apk (~16.1 MB).",
      "steps.s2t": "Allow installation",
      "steps.s2d": "Open the downloaded .apk file and enable “Install unknown apps” for your browser if prompted.",
      "steps.s3t": "Install & start watching",
      "steps.s3d": "Tap Install, wait a few seconds, then open Dongflix and enjoy your favorite donghua.",
      "comm.badge": "Official Community",
      "comm.heading": "Never miss a new release",
      "comm.desc": "Join the Dongflix Telegram channel for new APK release alerts and announcements, or watch anytime via the web version.",
      "comm.tg": "Join Telegram"
    }
  };

  /* ------------------------------------------------------------------------
     Features Data + Real App Screenshots
     ------------------------------------------------------------------------ */
  const features = [
    {
      id: "home",
      chipId: "Beranda baru",
      chipEn: "New home",
      titleId: "Beranda baru yang lengkap",
      titleEn: "Redesigned home screen",
      descId: "Tampilan beranda modern dengan carousel unggulan, akses Chat Global, Top EXP, banner Rekap Donghua 2026, dan Lanjutkan Menonton.",
      descEn: "A fresh home screen featuring a hero carousel, quick Global Chat access, Top EXP widget, 2026 Recap banner, and Continue Watching.",
      shortId: "Carousel, Chat Global & Rekap 2026",
      shortEn: "Carousel, Global Chat & 2026 Recap",
      image: "assets/screenshots/home.jpg",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"></path><path d="M5 9.5V20h14V9.5"></path></svg>`
    },
    {
      id: "catalog",
      chipId: "Katalog donghua",
      chipEn: "Catalog",
      titleId: "Populer & baru diupdate",
      titleEn: "Trending & newly updated",
      descId: "Jelajahi donghua ongoing favoritmu lewat rak Populer Hari Ini dan grid Baru Diupdate yang rapi serta cepat dibuka.",
      descEn: "Discover ongoing donghua effortlessly with clean Trending Today and Newly Updated poster grids.",
      shortId: "Populer Hari Ini & Baru Diupdate",
      shortEn: "Trending Today & Latest Episodes",
      image: "assets/screenshots/catalog.jpg",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>`
    },
    {
      id: "player",
      chipId: "Tampilan nonton",
      chipEn: "Watch player",
      titleId: "Tampilan menonton modern",
      titleEn: "Modern watch screen",
      descId: "Pemutar responsif lengkap dengan pilihan server, daftar episode cepat, tombol simpan, like, dan kolom komentar dengan level & stiker.",
      descEn: "Responsive player with server switching, quick episode picker, bookmarking, likes, and comments with level badges & stickers.",
      shortId: "Player, episode & komentar",
      shortEn: "Player, episodes & comments",
      image: "assets/screenshots/player.jpg",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M10 8.5l6 3.5-6 3.5v-7z" fill="currentColor"></path></svg>`
    },
    {
      id: "chat",
      chipId: "Live Chat",
      chipEn: "Live Chat",
      titleId: "Live Chat & stiker kustom",
      titleEn: "Live Chat & custom stickers",
      descId: "Ngobrol bareng komunitas donghua lewat Live Chat lengkap dengan balasan pesan, banner pengguna, kirim gambar, dan stiker kustom.",
      descEn: "Hang out with the community in Live Chat featuring quoted replies, custom banners, image sharing, and sticker support.",
      shortId: "Pesan global, foto & stiker",
      shortEn: "Global chat, images & stickers",
      image: "assets/screenshots/live-chat.jpg",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`
    },
    {
      id: "leaderboard",
      chipId: "Leaderboard",
      chipEn: "Leaderboard",
      titleId: "Leaderboard & EXP",
      titleEn: "EXP Leaderboard",
      descId: "Pantau peringkat Top 3 dengan bingkai avatar eksklusif dan bersaing mengumpulkan EXP secara harian maupun sepanjang waktu.",
      descEn: "Climb the Today and All Time rankings with custom avatar frames, level badges, and live EXP standings.",
      shortId: "Top 3, ranking harian & All Time",
      shortEn: "Top 3 podium & rankings",
      image: "assets/screenshots/leaderboard.jpg",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path></svg>`
    },
    {
      id: "profile",
      chipId: "Profil & cek-in",
      chipEn: "Profile & check-in",
      titleId: "Profil, level & cek-in harian",
      titleEn: "Profile, levels & daily check-in",
      descId: "Lacak waktu tonton, daftar tersimpan, progres level EXP, dan klaim bonus EXP dari cek-in harian langsung di halaman profil.",
      descEn: "Track watch time, bookmarks, level progress, and claim daily check-in EXP rewards right from your profile.",
      shortId: "Statistik nonton & bonus harian",
      shortEn: "Watch stats & daily rewards",
      image: "assets/screenshots/profile.jpg",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 20a8 8 0 0 1 16 0"></path></svg>`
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
      aId: "Pastikan ruang penyimpanan Android cukup (minimal beberapa ratus MB kosong), file APK selesai terunduh penuh (~16.1 MB), dan tidak ada sisa instalasi lama yang bentrok. Unduh ulang langsung dari halaman resmi Dongflix bila file rusak.",
      aEn: "Make sure you have enough free storage, the APK finished downloading completely (~16.1 MB), and no conflicting old build remains. Re-download directly from the official Dongflix page if the file seems corrupted."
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
    renderGallery();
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
  function parseReleaseBody(body) {
    if (!body || !String(body).trim()) return [];
    const lines = String(body)
      .split(/\r?\n/)
      .map((l) => l.replace(/^[-*•\u2022\d.)]+\s*/, "").replace(/^#+\s*/, "").trim())
      .filter((l) => l.length > 1);
    return lines.map((text) => {
      const lower = text.toLowerCase();
      const isFix = /perbaik|fix|bug|error|crash|masalah|patch|stabil/.test(lower);
      return { type: isFix ? "fix" : "add", text };
    });
  }

  function updateJsonLd(latest) {
    try {
      const el = $('script[type="application/ld+json"]');
      if (!el || !latest) return;
      const data = JSON.parse(el.textContent);
      const graph = Array.isArray(data["@graph"]) ? data["@graph"] : [];
      const app = graph.find((n) => n["@type"] === "SoftwareApplication");
      if (app) {
        app.softwareVersion = latest.version.replace(/^v/, "");
        if (latest.size) app.fileSize = latest.size.replace(/\s+/g, "");
        if (latest.publishedAt) app.datePublished = latest.publishedAt.slice(0, 10);
      }
      el.textContent = JSON.stringify(data);
    } catch {
      // Ignore malformed JSON-LD safely
    }
  }

  function syncLatestMetadata() {
    const latest = state.releases[0];
    if (!latest) return;
    const verClean = latest.version.replace(/^v/, "");
    const verLabel = `v${verClean}`;
    const sizeLabel = latest.size || "APK";
    const fileName = latest.fileName || `dongflix-${verLabel}.apk`;
    const dateLabel = state.lang === "en" ? latest.dateEn : latest.dateId;

    // Update browser tab title dynamically
    document.title = state.lang === "en"
      ? `Dongflix APK ${verLabel} — Ongoing Donghua Streaming for Android`
      : `Dongflix APK ${verLabel} — Streaming Donghua Sub Indo untuk Android`;

    $$(".js-latest-version").forEach((el) => (el.textContent = verLabel));
    $$(".js-latest-size").forEach((el) => (el.textContent = sizeLabel));
    $$(".js-latest-date").forEach((el) => (el.textContent = dateLabel));
    $$(".js-latest-label").forEach((el) => {
      el.textContent = state.lang === "en" ? `${verLabel} Latest` : `${verLabel} Terbaru`;
    });
    $$(".js-apk-link").forEach((el) => {
      el.setAttribute("href", latest.url || DEFAULT_APK_URL);
    });

    const sub = $("#directDownloadSub");
    if (sub) {
      sub.textContent = state.lang === "en"
        ? `${fileName} · Official download`
        : `${fileName} · Unduhan resmi`;
    }

    // Keep dynamic copy in Keunggulan, Steps & FAQ synced to live release
    const step1 = $('[data-i18n="steps.s1d"]');
    if (step1) {
      step1.textContent = state.lang === "en"
        ? `Tap the Download APK button on this page to get ${fileName} (~${sizeLabel}).`
        : `Tekan tombol Unduh APK di halaman ini untuk mendapatkan file ${fileName} berukuran sekitar ${sizeLabel}.`;
    }

    const why6 = $('[data-i18n="why.c6d"]');
    if (why6) {
      why6.textContent = state.lang === "en"
        ? `A compact ~${sizeLabel} APK with regular bug fixes and performance tuning so it runs smoothly across Android devices.`
        : `Ukuran file sekitar ${sizeLabel} dengan optimasi rutin agar tetap mulus dan hemat ruang di berbagai HP Android.`;
    }

    const faqUpdate = faqData.find((f) => f.id === "update");
    if (faqUpdate) {
      faqUpdate.qId = `Apakah perlu uninstall versi lama saat update ke ${verLabel}?`;
      faqUpdate.qEn = `Do I need to uninstall the old version before updating to ${verLabel}?`;
    }

    const faqError = faqData.find((f) => f.id === "error");
    if (faqError) {
      faqError.aId = `Pastikan ruang penyimpanan Android cukup (minimal beberapa ratus MB kosong), file APK selesai terunduh penuh (~${sizeLabel}), dan tidak ada sisa instalasi lama yang bentrok. Unduh ulang langsung dari halaman resmi Dongflix bila file rusak.`;
      faqError.aEn = `Make sure you have enough free storage, the APK finished downloading completely (~${sizeLabel}), and no conflicting old build remains. Re-download directly from the official Dongflix page if the file seems corrupted.`;
    }

    updateJsonLd(latest);
  }

  async function hydrateFromRepo() {
    const curatedByVersion = new Map(state.releases.map((r) => [r.version.replace(/^v/, ""), r]));
    let jsonFallback = null;

    // 1. Read local update-apk.json for optional release note hint / fallback
    try {
      const res = await fetch("update-apk.json", { cache: "no-store" });
      if (res.ok) {
        const arr = await res.json();
        const item = Array.isArray(arr) ? arr[0] : arr;
        if (item && item.version) {
          jsonFallback = {
            version: String(item.version).replace(/^v/, ""),
            update: item.update || "",
            url: item.linkup || ""
          };
        }
      }
    } catch {
      // Safe fallback when opened via file://
    }

    // 2. Fetch live releases feed — auto-adds ANY new release automatically
    let syncedFromApi = false;
    try {
      const ghRes = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=8`, { cache: "no-store" });
      if (ghRes.ok) {
        const data = await ghRes.json();
        const published = Array.isArray(data)
          ? data.filter((r) => r && !r.draft && !r.prerelease)
          : [];

        if (published.length) {
          state.releases = published.map((rel, idx) => {
            const cleanVer = String(rel.tag_name || rel.name || "").replace(/^v/i, "").trim();
            const asset = Array.isArray(rel.assets)
              ? rel.assets.find((a) => String(a.name || "").toLowerCase().endsWith(".apk"))
              : null;
            const curated = curatedByVersion.get(cleanVer);
            const parsedBody = parseReleaseBody(rel.body);
            const jsonNote = jsonFallback && jsonFallback.version === cleanVer && jsonFallback.update
              ? parseReleaseBody(jsonFallback.update)
              : [];

            const changesId = parsedBody.length
              ? parsedBody
              : (jsonNote.length ? jsonNote : (curated ? curated.changesId : [
                  { type: "fix", text: "Perbaikan bug dan peningkatan stabilitas aplikasi." },
                  { type: "add", text: "Optimasi performa untuk pengalaman menonton yang lebih ringan." }
                ]));

            const changesEn = parsedBody.length
              ? parsedBody
              : (jsonNote.length ? jsonNote : (curated ? curated.changesEn : [
                  { type: "fix", text: "Bug fixes and overall stability improvements." },
                  { type: "add", text: "Performance optimizations for a smoother watching experience." }
                ]));

            return {
              version: cleanVer || (curated ? curated.version : "latest"),
              publishedAt: rel.published_at || "",
              dateId: rel.published_at ? formatDate(rel.published_at, "id") : (curated ? curated.dateId : "Terbaru"),
              dateEn: rel.published_at ? formatDate(rel.published_at, "en") : (curated ? curated.dateEn : "Latest"),
              size: asset && asset.size ? formatSize(asset.size) : (curated ? curated.size : "APK"),
              fileName: (asset && asset.name) || (curated && curated.fileName) || `dongflix-v${cleanVer}.apk`,
              latest: idx === 0,
              url: (asset && asset.browser_download_url) || (curated && curated.url) || DEFAULT_APK_URL,
              changesId,
              changesEn
            };
          });
          state.activeVersion = 0;
          syncedFromApi = true;
        }
      }
    } catch {
      // Offline / rate-limited safe fallback
    }

    // 3. If API unreachable, still honor newer update-apk.json entry
    if (!syncedFromApi && jsonFallback) {
      const existing = state.releases.find((r) => r.version === jsonFallback.version);
      if (existing) {
        if (jsonFallback.url) existing.url = jsonFallback.url;
      } else {
        state.releases.forEach((r) => (r.latest = false));
        const noteItems = parseReleaseBody(jsonFallback.update);
        state.releases.unshift({
          version: jsonFallback.version,
          dateId: "Terbaru",
          dateEn: "Latest",
          size: "APK",
          fileName: `dongflix-v${jsonFallback.version}.apk`,
          latest: true,
          url: jsonFallback.url || DEFAULT_APK_URL,
          changesId: noteItems.length ? noteItems : [{ type: "add", text: "Perbaikan bug dan optimasi." }],
          changesEn: noteItems.length ? noteItems : [{ type: "add", text: "Bug fixes and optimizations." }]
        });
        state.activeVersion = 0;
      }
    }

    syncLatestMetadata();
    renderFaq();
    renderVersions();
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
    const phoneFrame = $(".phone-frame");
    const phoneNotch = $(".phone-notch");
    if (!chipsWrap || !viewport) return;

    if (phoneNotch) phoneNotch.classList.add("is-hidden");
    if (phoneFrame) {
      phoneFrame.classList.add("is-clickable");
      if (!phoneFrame.dataset.lightboxBound) {
        phoneFrame.dataset.lightboxBound = "1";
        phoneFrame.addEventListener("click", () => openLightbox(state.activeFeature));
      }
    }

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
        .map((f, idx) => {
          const alt = state.lang === "en" ? f.titleEn : f.titleId;
          return `<div class="phone-slide is-shot ${idx === state.activeFeature ? "is-active" : ""}" data-slide="${idx}">
            <img src="${f.image}" alt="${alt}" loading="${idx === 0 ? "eager" : "lazy"}" decoding="async" />
          </div>`;
        })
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

  /* ------------------------------------------------------------------------
     Real Screenshots Gallery & Lightbox
     ------------------------------------------------------------------------ */
  let lightboxIdx = 0;

  function renderGallery() {
    const strip = $("#galleryStrip");
    if (!strip) return;

    strip.innerHTML = features
      .map((f, idx) => {
        const title = state.lang === "en" ? f.chipEn : f.chipId;
        const desc = state.lang === "en" ? f.shortEn : f.shortId;
        return `
          <button type="button" class="shot-card pressable" data-shot-idx="${idx}" aria-label="${title}">
            <div class="shot-media">
              <img src="${f.image}" alt="${title} — Dongflix" loading="lazy" decoding="async" />
            </div>
            <div class="shot-meta">
              <span class="shot-title">${title}</span>
              <span class="shot-desc">${desc}</span>
            </div>
          </button>
        `;
      })
      .join("");

    $$(".shot-card", strip).forEach((card) => {
      card.addEventListener("click", () => openLightbox(Number(card.dataset.shotIdx)));
    });

    bindPressables(strip);
  }

  function updateLightbox() {
    const f = features[lightboxIdx];
    const img = $("#lightboxImg");
    const cap = $("#lightboxCaption");
    if (!f || !img || !cap) return;
    const title = state.lang === "en" ? f.titleEn : f.titleId;
    img.src = f.image;
    img.alt = title;
    cap.textContent = `${title} (${lightboxIdx + 1}/${features.length})`;
  }

  function openLightbox(idx) {
    const modal = $("#lightbox");
    if (!modal) return;
    lightboxIdx = ((idx % features.length) + features.length) % features.length;
    updateLightbox();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => modal.classList.add("is-open"));
  }

  function closeLightbox() {
    const modal = $("#lightbox");
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      modal.hidden = true;
    }, 240);
  }

  function initGalleryAndLightbox() {
    const strip = $("#galleryStrip");
    const prevBtn = $("#galleryPrev");
    const nextBtn = $("#galleryNext");
    if (strip && prevBtn && nextBtn) {
      prevBtn.addEventListener("click", () => strip.scrollBy({ left: -280, behavior: "smooth" }));
      nextBtn.addEventListener("click", () => strip.scrollBy({ left: 280, behavior: "smooth" }));
    }

    const modal = $("#lightbox");
    const backdrop = $("#lightboxBackdrop");
    const closeBtn = $("#lightboxClose");
    const lbPrev = $("#lightboxPrev");
    const lbNext = $("#lightboxNext");
    if (!modal) return;

    closeBtn.addEventListener("click", closeLightbox);
    backdrop.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", () => {
      lightboxIdx = (lightboxIdx - 1 + features.length) % features.length;
      updateLightbox();
    });
    lbNext.addEventListener("click", () => {
      lightboxIdx = (lightboxIdx + 1) % features.length;
      updateLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") {
        lightboxIdx = (lightboxIdx - 1 + features.length) % features.length;
        updateLightbox();
      }
      if (e.key === "ArrowRight") {
        lightboxIdx = (lightboxIdx + 1) % features.length;
        updateLightbox();
      }
    });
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
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function initReveal() {
    const items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    applyTheme(state.theme, false);
    applyLang(state.lang);
    initNav();
    initControls();
    initGalleryAndLightbox();
    bindPressables();
    initMagnetic();
    initReveal();
    hydrateFromRepo();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
