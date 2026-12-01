import './style.css'

const STORAGE_KEY = 'mediahelm-lang'

const strings = {
  en: {
    nav_features: 'Features',
    nav_how: 'How it works',
    nav_gallery: 'Gallery',
    nav_privacy: 'Privacy',
    nav_terms: 'Terms',
    nav_cta: 'Coming soon',
    hero_eyebrow: 'Mobile app · Android & iOS',
    hero_title_a: 'Your media app.',
    hero_title_b: 'Cast when linked.',
    hero_sub:
      'MediaHelm is a mobile app for your phone: browse the web, open local files, and watch TV — then cast to a device on your Wi‑Fi. Built for Android & iOS.',
    cta_primary: 'Coming soon on the stores',
    cta_secondary: 'Privacy & Terms',
    cta_note: 'Free donationware — no ads, no account, no paywall. Not listed yet.',
    platform_android: 'In progress · Google Play',
    platform_ios: 'In progress · App Store',
    features_label: 'What you can do',
    features_title: 'One mobile app for web, files, TV & cast',
    features_sub: 'Built for your phone and your local network — discovery and media stay on the LAN.',
    feat_browser_title: 'Browser',
    feat_browser_desc:
      'Multi-tab WebView with stream detection. Prefers HLS playlists when available.',
    feat_files_title: 'Files',
    feat_files_desc:
      'Library & storage (SAF). Cache and relay over LAN — no cloud upload of your media.',
    feat_tv_title: 'TV',
    feat_tv_desc:
      'Public demo HLS channels in-app, plus your own M3U. Local Play works without a Cast device.',
    feat_queue_title: 'Queue',
    feat_queue_desc:
      'Build a playback queue and control remote playback when a receiver is linked.',
    feat_cast_title: 'Cast',
    feat_cast_desc:
      'First-class Chromecast and Google TV / Android TV with Cast. Best-effort DLNA and Roku. Not official partner Cast for YouTube/Netflix — and not a promise to work on every smart TV.',
    how_label: 'How it works',
    how_title: 'Three steps on your Wi‑Fi',
    how_1_title: 'Play on phone',
    how_1_desc: 'Open Browser, Files, or TV. Preview and play locally — no receiver required.',
    how_2_title: 'Link a device',
    how_2_desc: 'Discover Chromecast, Google TV, or try DLNA / Roku on the same network.',
    how_3_title: 'Cast on LAN',
    how_3_desc:
      'MediaHelm relays over your LAN so the TV can fetch the stream — your files stay local.',
    gallery_label: 'Gallery',
    gallery_title: 'See it in action',
    gal_1: 'Queue · casting to TV',
    gal_2: 'Settings · linked Cast device',
    gal_3: 'Queue · HLS remote controls',
    gal_4: 'TV · in-app Play (public demo channel)',
    gal_browser: 'Browser · detected streams',
    trust_label: 'Free & fair',
    trust_title: 'Donationware you can trust',
    trust_sub:
      'Optional tips via Google Play Billing thank you only — nothing unlocks behind a paywall.',
    trust_1: 'No MediaHelm account required',
    trust_2: 'No ads, no paywall, no feature locks',
    trust_3: 'Casting uses a local relay on your network',
    trust_4: 'You choose the sites and playlists you open',
    footer_tag: 'Mobile app for Android & iOS — play-first LAN media.',
    footer_contact: 'Contact',
    footer_portfolio: 'Portfolio',
    footer_copy:
      '© MediaHelm. Not affiliated with Google, YouTube, Netflix, or Chromecast trademarks beyond fair use of device compatibility.',
  
      cta_badge: "Early Access · Closed Circle",
      cta_desc: "Be part of the first wave shaping MediaHelm on LAN & Wi‑Fi. Join the group to unlock access, then opt in from Android or the web — zero obligations, explore at your own pace.",
      cta_group: "Join Early Access Group",
      cta_android: "Join on Android",
      cta_web: "Join on the Web",
      cta_note: "First-wave members help spot rough edges early — no checklists required. Free donationware, no ads, no account.",
    },
  es: {
    nav_features: 'Funciones',
    nav_how: 'Cómo funciona',
    nav_gallery: 'Galería',
    nav_privacy: 'Privacidad',
    nav_terms: 'Términos',
    nav_cta: 'Próximamente',
    hero_eyebrow: 'App móvil · Android e iOS',
    hero_title_a: 'Tu app de media.',
    hero_title_b: 'Castea cuando enlaces.',
    hero_sub:
      'MediaHelm es una app móvil para tu teléfono: navega la web, abre archivos locales y mira TV — luego casteá a un dispositivo en tu Wi‑Fi. Para Android e iOS.',
    cta_primary: 'Próximamente en las tiendas',
    cta_secondary: 'Privacidad y Términos',
    cta_note: 'Donationware gratis — sin anuncios, sin cuenta, sin paywall. Aún no publicada.',
    platform_android: 'En curso · Google Play',
    platform_ios: 'En curso · App Store',
    features_label: 'Qué puedes hacer',
    features_title: 'Una app móvil para web, archivos, TV y cast',
    features_sub: 'Hecha para tu teléfono y tu red local — descubrimiento y media se quedan en la LAN.',
    feat_browser_title: 'Navegador',
    feat_browser_desc:
      'WebView multi-pestaña con detección de streams. Prioriza playlists HLS cuando hay.',
    feat_files_title: 'Archivos',
    feat_files_desc:
      'Biblioteca y almacenamiento (SAF). Caché y relay por LAN — sin subir tu media a la nube.',
    feat_tv_title: 'TV',
    feat_tv_desc:
      'Canales HLS de demo públicos en la app, más tu propio M3U. Play local sin dispositivo Cast.',
    feat_queue_title: 'Cola',
    feat_queue_desc:
      'Arma una cola de reproducción y controla el remoto cuando hay un receptor enlazado.',
    feat_cast_title: 'Cast',
    feat_cast_desc:
      'Chromecast y Google TV / Android TV con Cast de primera clase. DLNA y Roku best-effort. No es Cast partner oficial de YouTube/Netflix — ni una promesa de funcionar en toda smart TV.',
    how_label: 'Cómo funciona',
    how_title: 'Tres pasos en tu Wi‑Fi',
    how_1_title: 'Play en el teléfono',
    how_1_desc: 'Abre Navegador, Archivos o TV. Previsualiza y reproduce en local — sin receptor.',
    how_2_title: 'Enlaza un dispositivo',
    how_2_desc: 'Descubre Chromecast, Google TV, o prueba DLNA / Roku en la misma red.',
    how_3_title: 'Cast en la LAN',
    how_3_desc:
      'MediaHelm retransmite por tu LAN para que la TV obtenga el stream — tus archivos se quedan locales.',
    gallery_label: 'Galería',
    gallery_title: 'Mírala en acción',
    gal_1: 'Cola · casting a la TV',
    gal_2: 'Ajustes · dispositivo Cast enlazado',
    gal_3: 'Cola · controles remotos HLS',
    gal_4: 'TV · Play en la app (canal demo público)',
    gal_browser: 'Navegador · streams detectados',
    trust_label: 'Gratis y justo',
    trust_title: 'Donationware de confianza',
    trust_sub:
      'Propinas opcionales vía Google Play Billing solo agradecen — nada se desbloquea con paywall.',
    trust_1: 'Sin cuenta de MediaHelm',
    trust_2: 'Sin anuncios, sin paywall, sin locks de funciones',
    trust_3: 'El cast usa un relay local en tu red',
    trust_4: 'Tú eliges los sitios y playlists que abres',
    footer_tag: 'App móvil para Android e iOS — media LAN play-first.',
    footer_contact: 'Contacto',
    footer_portfolio: 'Portafolio',
    footer_copy:
      '© MediaHelm. No afiliado a Google, YouTube, Netflix ni marcas Chromecast más allá del uso legítimo de compatibilidad.',
 
 
 
      cta_badge: "Acceso Anticipado · Círculo Cerrado",
      cta_desc: "Forma parte de la primera ola dando forma a MediaHelm en LAN y Wi‑Fi. Únete al grupo para habilitar el acceso y entra desde Android o la web — sin obligaciones, a tu ritmo.",
      cta_group: "Unirme al Grupo de Acceso",
      cta_android: "Entrar en Android",
      cta_web: "Entrar en la Web",
      cta_note: "Quienes entran primero ayudan a pulir detalles temprano — sin tareas ni listas. Donationware gratis, sin anuncios ni cuenta.",
    },



}

function detectLang() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'en' || saved === 'es') return saved
  const nav = (navigator.language || 'en').toLowerCase()
  return nav.startsWith('es') ? 'es' : 'en'
}

function applyLang(lang) {
  const dict = strings[lang] || strings.en
  document.documentElement.lang = lang

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n')
    if (dict[key] == null) return
    if (key === 'footer_tag') {
      el.replaceChildren(
        document.createTextNode(`${dict[key]} `),
        Object.assign(document.createElement('code'), {
          className: 'text-slate-400',
          textContent: 'com.mediahelm.app',
        }),
      )
      return
    }
    el.textContent = dict[key]
  })

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang))
  })

  localStorage.setItem(STORAGE_KEY, lang)
}

function initLang() {
  applyLang(detectLang())
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang))
  })
}

function initHeader() {
  const header = document.getElementById('site-header')
  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12)
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

function initMobileNav() {
  const btn = document.getElementById('menu-btn')
  const panel = document.getElementById('mobile-nav')
  if (!btn || !panel) return

  const close = () => {
    panel.classList.add('hidden')
    btn.setAttribute('aria-expanded', 'false')
  }

  btn.addEventListener('click', () => {
    const open = panel.classList.toggle('hidden') === false
    btn.setAttribute('aria-expanded', String(open))
  })

  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
}

function initReveal() {
  const nodes = document.querySelectorAll('.reveal')
  if (!nodes.length) return

  const show = (n) => n.classList.add('is-visible')

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    nodes.forEach(show)
    return
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          show(e.target)
          io.unobserve(e.target)
        }
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -5% 0px' },
  )

  nodes.forEach((n) => {
    const rect = n.getBoundingClientRect()
    const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0
    if (inView) show(n)
    else io.observe(n)
  })
}

initLang()
initHeader()
initMobileNav()
initReveal()
