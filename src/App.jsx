import { useEffect, useRef, useState } from 'react'
import './App.css'
import './theme.css'
import logo from './assets/logo.jpeg'
import { DASHBOARD_URL, PLAYSTORE_URL } from './config'
import BannerCarousel from './components/BannerCarousel'
import CategorySection from './components/CategorySection'
import ProductSection from './components/ProductSection'
import ProductModal from './components/ProductModal'
import SearchBar from './components/SearchBar'
import OnboardingHero from './components/OnboardingHero'
import './components/SiteChrome.css'

function App() {
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')
  const [storeFilter, setStoreFilter] = useState(null)
  const [showLogin, setShowLogin] = useState(false)
  const loginRef = useRef(null)

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (loginRef.current && !loginRef.current.contains(event.target)) {
        setShowLogin(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  const openProduct = (product) => {
    setSelected(product)
  }

  const closeProduct = () => {
    setSelected(null)
  }

  const exploreProducts = () => {
    document
      .querySelector('.product-section')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const visitStore = (seller) => {
    if (!seller?.id && !seller?.name) return
    setStoreFilter({ id: seller?.id ?? null, name: seller?.name ?? 'Toko' })
    setSelected(null)
    requestAnimationFrame(() => {
      document
        .querySelector('.product-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const openPrincipalDashboard = () => {
    window.open(
      DASHBOARD_URL,
      '_blank',
      'noopener,noreferrer'
    )
    setShowLogin(false)
  }

  const openBuyerPlayStore = () => {
    window.open(
      PLAYSTORE_URL,
      '_blank',
      'noopener,noreferrer'
    )
    setShowLogin(false)
  }

  return (
    <div className="app-shell">

      {/* HEADER */}
      <header className="topbar site-header">
        <div className="topbar-inner site-header-inner">
          <a className="brand-mark site-brand" href="/" aria-label="Lokaloka — Beranda">
            <img className="brand-logo" src={logo} alt="Lokaloka" />
          </a>

          <nav className="header-links" aria-label="Navigasi utama">
            <a href="#categories">Kategori</a>
            <button type="button" onClick={exploreProducts}>Produk</button>
          </nav>

          <SearchBar value={query} onChange={setQuery} onPickProduct={openProduct} />

          <nav className="nav-actions header-actions" aria-label="Akun">
            <div className="login-wrap" ref={loginRef}>
              <button
                className="login"
                onClick={() => setShowLogin((value) => !value)}
                aria-haspopup="true"
                aria-expanded={showLogin}
              >
                Masuk
              </button>

              {showLogin && (
                <div className="login-menu">
                  <button
                    className="login-option"
                    onClick={openPrincipalDashboard}
                  >
                    <span className="menu-icon">🏪</span>

                    <span>
                      <b className="menu-title">
                        Login Principal
                      </b>

                      <small className="menu-sub">
                        Kelola toko &amp; dashboard UMKM
                      </small>
                    </span>
                  </button>

                  <button
                    className="login-option"
                    onClick={openBuyerPlayStore}
                  >
                    <span className="menu-icon">📲</span>

                    <span>
                      <b className="menu-title">
                        Login Aplikasi
                      </b>

                      <small className="menu-sub">
                        Download aplikasi Lokaloka di Google Play
                      </small>
                    </span>
                  </button>
                </div>
              )}
            </div>

          </nav>
        </div>
      </header>

      <main>

        <OnboardingHero
          onExplore={exploreProducts}
          onSeller={openPrincipalDashboard}
        />

        {/* BANNER CAROUSEL */}
        <section className="banner-section">
          <BannerCarousel />
        </section>

        {/* KEUNGGULAN */}
        <section className="perks">
          <div className="perk">
            <span className="perk-icon">🇮🇩</span>

            <div>
              <b>100% Produk Lokal</b>
              <small>Dukung UMKM dari seluruh Indonesia</small>
            </div>
          </div>

          <div className="perk">
            <span className="perk-icon">🛡️</span>

            <div>
              <b>Belanja Aman</b>
              <small>Transaksi aman lewat aplikasi resmi</small>
            </div>
          </div>

          <div className="perk">
            <span className="perk-icon">🚚</span>

            <div>
              <b>Pengiriman Luas</b>
              <small>Jangkauan kirim ke banyak daerah</small>
            </div>
          </div>
        </section>

        {/* KATEGORI */}
        <CategorySection />

        {/* PRODUK */}
        <ProductSection query={query} onOpen={openProduct} storeFilter={storeFilter} onClearStore={() => setStoreFilter(null)} />

      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-cta-wrap">
          <div className="footer-cta">
            <div className="footer-cta-copy">
              <span className="footer-cta-kicker">TUMBUH BERSAMA PRODUK LOKAL</span>
              <h2>Belanja yang dekat. Dampak yang terasa.</h2>
              <p>Temukan karya UMKM pilihan, atau mulai bawa produkmu ke lebih banyak orang.</p>
            </div>
            <div className="footer-cta-actions">
              <button className="footer-cta-primary" type="button" onClick={exploreProducts}>
                Jelajahi produk <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>

        <div className="footer-inner">
          <div className="footer-col footer-brand">
            <a className="brand-mark site-brand footer-site-brand" href="/" aria-label="Lokaloka — Beranda">
              <img className="brand-logo" src={logo} alt="Lokaloka" />
            </a>

            <p className="footer-desc">
              Pasar online Indonesia untuk produk lokal berkualitas dari UMKM terbaik.
            </p>

            <p className="footer-download-title">Download aplikasi</p>

            <div className="stores">
              <a
                href={PLAYSTORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="store-btn"
              >
                <span className="store-icon">▶</span>
                <span className="store-text">
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </span>
              </a>
            </div>
          </div>

          <nav className="footer-col footer-links" aria-label="Bantuan dan panduan">
            <b>Bantuan dan Panduan</b>
            <a href="#belanja">Belanja di Pasar</a>
            <a href="#privasi">Kebijakan Privasi</a>
            <a href="#syarat">Syarat dan Ketentuan</a>
          </nav>

          <nav className="footer-col footer-links" aria-label="Jelajah Lokaloka">
            <b>Jelajah Lokaloka</b>
            <a href="#brilink">Pasar BRILINK</a>
            <a href="#umkm">Pasar UMKM</a>
            <a href="#segar">Segar Lokal</a>
          </nav>

          <div className="footer-col footer-help">
            <b>Help Center</b>
            <p className="help-company">PT SUPER PASAR RAKYAT INDONESIA</p>

            <ul className="help-list">
              <li className="help-row">
                <span className="help-icon">💬</span>
                <span>
                  <span className="help-label">WhatsApp</span>
                  <a href="https://wa.me/6281119990084" target="_blank" rel="noreferrer">+62 811 1999 0084</a>
                </span>
              </li>
              <li className="help-row">
                <span className="help-icon">✉️</span>
                <span>
                  <span className="help-label">Email</span>
                  <a href="mailto:help@pari.co.id">help@pari.co.id</a>
                </span>
              </li>
              <li className="help-row">
                <span className="help-icon">🕒</span>
                <span className="help-hours">Mon - Fri (08:00 - 17:00 WIB)</span>
              </li>
            </ul>

            <div className="help-gov">
              <p className="help-gov-title">Pengaduan Konsumen</p>
              <p>
                Direktorat Jenderal Perlindungan Konsumen dan Tertib Niaga
                Kementerian Perdagangan Republik Indonesia
              </p>
              <a href="https://wa.me/6285311111010" target="_blank" rel="noreferrer" className="help-gov-wa">
                📞 +62 853 1111 1010
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Lokaloka. Seluruh hak cipta dilindungi.</span>
          <span className="footer-made">Dibuat dengan ❤️ untuk UMKM Indonesia</span>
        </div>

      </footer>

      {/* PRODUCT MODAL */}
      {selected && (
        <ProductModal
          key={selected.id}
          product={selected}
          onClose={closeProduct}
          onVisitStore={visitStore}
        />
      )}

    </div>
  )
}

export default App
