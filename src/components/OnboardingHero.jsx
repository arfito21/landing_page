import './OnboardingHero.css'

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function OnboardingHero({ onExplore, onSeller }) {
  return (
    <section className="onboarding-section" aria-labelledby="onboarding-title">
      <div className="onboarding-card">
        <div className="onboarding-copy">
          <span className="onboarding-kicker">
            <span className="onboarding-kicker-dot" />
            PASAR LOKAL, PILIHAN PENUH CERITA
          </span>

          <h1 id="onboarding-title">
            Produk lokal.
            <span>Cerita yang dekat.</span>
          </h1>

          <p className="onboarding-description">
            Temukan pilihan menarik dari UMKM Indonesia untuk menemani keseharianmu.
          </p>

          <div className="onboarding-actions">
            <button className="onboarding-primary" type="button" onClick={onExplore}>
              Jelajahi produk
              <ArrowIcon />
            </button>
            <button className="onboarding-secondary" type="button" onClick={onSeller}>
              Mulai berjualan
            </button>
          </div>

          <div className="onboarding-promise">
            <span className="onboarding-promise-mark" aria-hidden="true">✦</span>
            <span>Temukan produk pilihan, dukung karya lokal.</span>
          </div>
        </div>

        <div className="onboarding-art" aria-hidden="true">
          <div className="onboarding-art-orbit orbit-one" />
          <div className="onboarding-art-orbit orbit-two" />

          <div className="onboarding-art-card">
            <div className="onboarding-illustration">
              <svg viewBox="0 0 380 270" fill="none">
                <circle cx="190" cy="135" r="112" fill="#EAF4E9" />
                <circle cx="288" cy="75" r="20" fill="#F8D469" />
                <path d="M88 211c18-20 31-24 47-18 13 5 18 17 32 18 13 1 22-11 37-11 18 0 25 13 42 14 16 1 29-12 46-12" stroke="#83B790" strokeWidth="5" strokeLinecap="round" />
                <path d="M126 105h128l15 122c1 9-6 16-15 16H126c-9 0-16-7-15-16l15-122Z" fill="#F4BD46" />
                <path d="M153 112c0-36 14-55 37-55s37 19 37 55" stroke="#EBAE2F" strokeWidth="11" strokeLinecap="round" />
                <path d="M126 106h128" stroke="#EBAE2F" strokeWidth="8" strokeLinecap="round" />
                <path d="M143 149c14-13 28-13 42 0-14 14-28 14-42 0Z" fill="#4D9560" />
                <path d="M162 147c-2-13 2-23 12-30" stroke="#4D9560" strokeWidth="3" strokeLinecap="round" />
                <circle cx="212" cy="156" r="17" fill="#F47D5B" />
                <path d="M212 137c1-8 6-12 13-13" stroke="#4D9560" strokeWidth="4" strokeLinecap="round" />
                <path d="M201 197h53" stroke="#E3A72D" strokeWidth="4" strokeLinecap="round" />
                <path d="M143 197h38" stroke="#E3A72D" strokeWidth="4" strokeLinecap="round" />
                <path d="M72 91c13 0 22 9 22 22-13 0-22-9-22-22Z" fill="#7AB98B" />
                <path d="M305 172c12-11 24-10 34 2-12 11-24 10-34-2Z" fill="#7AB98B" />
              </svg>
            </div>
            <div className="onboarding-art-caption">
              <strong>Temukan sesuatu yang istimewa.</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
