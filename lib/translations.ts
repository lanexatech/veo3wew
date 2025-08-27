
export const translations = {
  en: {
    // Login
    welcome: 'Welcome!',
    enterYourName: 'Please enter your name to begin.',
    yourNamePlaceholder: 'e.g., Sakura Haruno',
    enterStudio: 'Enter Studio',

    // Header
    veoStudio: "'s VEO Studio",
    adminBadge: 'Admin',
    enterLicenseKey: 'Enter license key',
    openGallery: 'Open video gallery',
    logout: 'Logout',
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],

    // API Key Manager
    apiKeyActionRequired: 'API Key Action Required',
    setYourApiKey: 'Set Your Gemini API Key',
    apiKeyError: 'Your previous API key has expired or reached its usage limit. Please enter a new key to continue generating videos.',
    apiKeyInfo: 'Please provide your Google Gemini API key to enable video generation.',
    apiKeyPlaceholder: 'Enter your API key',
    saveKey: 'Save Key',

    // Gallery
    videoGallery: 'Video Gallery',
    galleryEmpty: 'Your generated videos will appear here.',
    usedReferenceImage: 'Used reference image',
    download: 'Download',

    // License Generator
    generateNewLicense: 'Generate New License',
    generateLicenseInfo: 'Create a new license key for users.',
    generateKey: 'Generate Key',
    newLicenseGenerated: 'New License Generated!',
    copied: 'Copied!',
    copy: 'Copy',
    licenseHistory: 'License History',
    legendAvailable: 'Blue: License has available slots.',
    legendInUse: 'Green (Blinking): License is in use with available slots.',
    legendFull: 'Red: License is full and cannot accept new users.',
    setExpirationDate: 'Expiration Date (Optional)',
    setUserLimit: 'User Limit (Optional)',
    unlimited: 'Unlimited',
    unlimitedSymbol: '∞',
    expirationDate: 'Expires on',
    expired: 'Expired',
    licenseExpired: 'This license key has expired.',
    licenseFull: 'This license key has reached its maximum number of users.',
    licenseInvalid: 'Invalid license key. Please try again.',
    noLicensesYet: 'No licenses generated yet.',
    usersLabel: 'Users',
    activeUsers: 'Active Users',

    // License Modal
    licenseKey: 'License Key',
    adminLicenseActive: 'Administrator License Active',
    adminLicenseInfo: 'All features are unlocked for your account.',
    enterLicenseToActivate: 'Please enter your license key to activate features.',
    activate: 'Activate',

    // Video Generator Form
    featureLocked: 'Feature Locked',
    activateLicenseToGenerate: 'Please activate your license to generate videos.',
    activateLicense: 'Activate License',
    yourCreativePrompt: 'Your Creative Prompt',
    changeApiKey: 'Change API Key',
    referenceImage: 'Reference Image (Optional)',
    removeImage: 'Remove Image',
    uploadImage: 'Click to upload image',
    generateVideo: 'Generate Video',
    generating: 'Generating...',

    // Video Player
    generatedOutput: 'Generated Output',
    downloadVideo: 'Download Video',
    licenseRequired: 'License Required',
    activateLicenseToBegin: 'Please activate your license to begin.',
    videoWillAppearHere: 'Your video will appear here',
    fillPromptToStart: 'Fill out the prompt to get started.',
    generationFailed: 'Generation Failed',
    
    // Status Messages
    statusPreparing: "Preparing your request...",
    statusConverting: "Converting reference image...",
    statusStarted: "Sakura is channeling her chakra... Video generation has started.",
    statusChecking: "This can take a few minutes. Checking on the progress...",
    statusStillFocusing: "Still focusing... Great things take time.",
    statusAlmostThere: "Almost there! Just a little more focus...",
    statusFinalTouches: "The final touches are being applied.",
    statusComplete: "Generation complete! Downloading your video...",
    statusReady: "Your video is ready!",
    statusFailed: "Failed to generate video. Please try again.",
    errorPrefix: 'Error',
    footerText: 'VEO 3 Video Generator by LANEXA',
  },
  id: {
    // Login
    welcome: 'Selamat Datang!',
    enterYourName: 'Silakan masukkan nama Anda untuk memulai.',
    yourNamePlaceholder: 'contoh: Sakura Haruno',
    enterStudio: 'Masuk Studio',

    // Header
    veoStudio: ' VEO Studio',
    adminBadge: 'Admin',
    enterLicenseKey: 'Masukkan kunci lisensi',
    openGallery: 'Buka galeri video',
    logout: 'Keluar',
    days: ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],
    months: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],

    // API Key Manager
    apiKeyActionRequired: 'Tindakan Kunci API Diperlukan',
    setYourApiKey: 'Atur Kunci API Gemini Anda',
    apiKeyError: 'Kunci API Anda sebelumnya telah kedaluwarsa atau mencapai batas penggunaan. Silakan masukkan kunci baru untuk melanjutkan pembuatan video.',
    apiKeyInfo: 'Harap berikan kunci API Google Gemini Anda untuk mengaktifkan pembuatan video.',
    apiKeyPlaceholder: 'Masukkan kunci API Anda',
    saveKey: 'Simpan Kunci',

    // Gallery
    videoGallery: 'Galeri Video',
    galleryEmpty: 'Video yang Anda buat akan muncul di sini.',
    usedReferenceImage: 'Menggunakan gambar referensi',
    download: 'Unduh',

    // License Generator
    generateNewLicense: 'Buat Lisensi Baru',
    generateLicenseInfo: 'Buat kunci lisensi baru untuk pengguna.',
    generateKey: 'Buat Kunci',
    newLicenseGenerated: 'Lisensi Baru Dibuat!',
    copied: 'Tersalin!',
    copy: 'Salin',
    licenseHistory: 'Riwayat Lisensi',
    legendAvailable: 'Biru: Lisensi memiliki slot yang tersedia.',
    legendInUse: 'Hijau (Berkedip): Lisensi sedang digunakan dengan slot yang tersedia.',
    legendFull: 'Merah: Lisensi sudah penuh dan tidak dapat menerima pengguna baru.',
    setExpirationDate: 'Tanggal Kedaluwarsa (Opsional)',
    setUserLimit: 'Batas Pengguna (Opsional)',
    unlimited: 'Tak Terbatas',
    unlimitedSymbol: '∞',
    expirationDate: 'Kedaluwarsa pada',
    expired: 'Kedaluwarsa',
    licenseExpired: 'Kunci lisensi ini telah kedaluwarsa.',
    licenseFull: 'Kunci lisensi ini telah mencapai jumlah maksimum pengguna.',
    licenseInvalid: 'Kunci lisensi tidak valid. Silakan coba lagi.',
    noLicensesYet: 'Belum ada lisensi yang dibuat.',
    usersLabel: 'Pengguna',
    activeUsers: 'Pengguna Aktif',

    // License Modal
    licenseKey: 'Kunci Lisensi',
    adminLicenseActive: 'Lisensi Administrator Aktif',
    adminLicenseInfo: 'Semua fitur tidak terkunci untuk akun Anda.',
    enterLicenseToActivate: 'Silakan masukkan kunci lisensi Anda untuk mengaktifkan fitur.',
    activate: 'Aktifkan',

    // Video Generator Form
    featureLocked: 'Fitur Terkunci',
    activateLicenseToGenerate: 'Harap aktifkan lisensi Anda untuk membuat video.',
    activateLicense: 'Aktifkan Lisensi',
    yourCreativePrompt: 'Prompt Kreatif Anda',
    changeApiKey: 'Ubah Kunci API',
    referenceImage: 'Gambar Referensi (Opsional)',
    removeImage: 'Hapus Gambar',
    uploadImage: 'Klik untuk mengunggah gambar',
    generateVideo: 'Buat Video',
    generating: 'Membuat...',

    // Video Player
    generatedOutput: 'Hasil Generasi',
    downloadVideo: 'Unduh Video',
    licenseRequired: 'Lisensi Diperlukan',
    activateLicenseToBegin: 'Harap aktifkan lisensi Anda untuk memulai.',
    videoWillAppearHere: 'Video Anda akan muncul di sini',
    fillPromptToStart: 'Isi prompt untuk memulai.',
    generationFailed: 'Gagal Membuat',
    
    // Status Messages
    statusPreparing: "Mempersiapkan permintaan Anda...",
    statusConverting: "Mengonversi gambar referensi...",
    statusStarted: "Sakura sedang menyalurkan chakranya... Pembuatan video dimulai.",
    statusChecking: "Ini bisa memakan waktu beberapa menit. Memeriksa kemajuan...",
    statusStillFocusing: "Masih fokus... Hal-hal hebat butuh waktu.",
    statusAlmostThere: "Hampir sampai! Sedikit lagi fokus...",
    statusFinalTouches: "Sentuhan akhir sedang diterapkan.",
    statusComplete: "Pembuatan selesai! Mengunduh video Anda...",
    statusReady: "Video Anda sudah siap!",
    statusFailed: "Gagal membuat video. Silakan coba lagi.",
    errorPrefix: 'Kesalahan',
    footerText: 'VEO 3 Video Generator oleh LANEXA',
  },
};
