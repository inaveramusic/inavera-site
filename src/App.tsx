import { useEffect, useState } from 'react'
import './App.css'

const links = {
  soundcloud: 'https://soundcloud.com/inavera',
  instagram: 'https://www.instagram.com/inavera.be',
  facebook: 'https://www.facebook.com/profile.php?id=61593576572857',
  youtube: 'https://www.youtube.com/@Inavera_sessions',
}

const copy = {
  fr: {
    navigation: { music: 'Musique', about: 'À propos', live: 'Live', contact: 'Contact' },
    navLabel: 'Navigation principale',
    contact: 'Contact',
    genre: 'Melodic house / Progressive',
    heroTitle: <>Les émotions<br />en <em>mouvement.</em></>,
    heroDescription: 'Producteur de melodic house et progressive.',
    listen: 'Écouter sur SoundCloud',
    discover: 'Explorer l’univers',
    scroll: 'Défiler pour découvrir',
    sectionSound: '01 — Le son',
    musicEyebrow: 'Le son en mouvement',
    musicHeading: <>Entre mélodie<br />et <em>mouvement.</em></>,
    musicDescription: 'Inavera explore les textures de la melodic house et de la progressive : des mélodies qui s’installent, une énergie qui monte, un son fait pour le dancefloor.',
    soundcloud: 'Écouter les sessions',
    soundArtLabel: 'Mélodie en mouvement',
    sectionAbout: '02 — À propos',
    aboutHeading: <>Un son qui prend<br />le temps de <em>ressentir.</em></>,
    aboutDescription: 'Inavera est un producteur de musique électronique inspiré par la melodic house et la progressive. Son univers met la mélodie au premier plan et laisse chaque morceau évoluer à son propre rythme.',
    aboutCaption: 'Mélodic house / progressive',
    sectionLive: '03 — Live',
    liveEyebrow: 'Ensemble, sur le dancefloor',
    liveHeading: <>On se retrouve<br /><em>à la prochaine date.</em></>,
    liveDescription: 'Inavera joue régulièrement. Les prochaines dates seront annoncées ici.',
    instagram: 'Suivre sur Instagram',
    sectionContact: '04 — Contact',
    contactHeading: <>Une date, un projet,<br /><em>une belle idée ?</em></>,
    contactDescription: 'Pour les bookings, collaborations et demandes professionnelles :',
    emailLabel: 'Écrire à Inavera',
    footerLabel: 'Producteur de melodic house et progressive',
    footerNav: 'Liens rapides',
    socials: 'Retrouver Inavera',
    language: 'Langue du site',
    scrollToTop: 'Retour en haut',
  },
  en: {
    navigation: { music: 'Music', about: 'About', live: 'Live', contact: 'Contact' },
    navLabel: 'Main navigation',
    contact: 'Contact',
    genre: 'Melodic house / Progressive',
    heroTitle: <>Emotion<br />in <em>motion.</em></>,
    heroDescription: 'Melodic house and progressive music producer.',
    listen: 'Listen on SoundCloud',
    discover: 'Explore the sound',
    scroll: 'Scroll to explore',
    sectionSound: '01 — The sound',
    musicEyebrow: 'Sound in motion',
    musicHeading: <>Where melody<br />meets <em>motion.</em></>,
    musicDescription: 'Inavera explores the textures of melodic house and progressive: melodies that unfold, energy that builds, and a sound made for the dancefloor.',
    soundcloud: 'Listen to the sessions',
    soundArtLabel: 'Melody in motion',
    sectionAbout: '02 — About',
    aboutHeading: <>Music that takes<br />time to <em>feel.</em></>,
    aboutDescription: 'Inavera is an electronic music producer inspired by melodic house and progressive. Melody takes centre stage, while each track is given room to find its own pace.',
    aboutCaption: 'Melodic house / progressive',
    sectionLive: '03 — Live',
    liveEyebrow: 'Together on the dancefloor',
    liveHeading: <>See you<br /><em>at the next show.</em></>,
    liveDescription: 'Inavera plays regularly. Upcoming dates will be announced here.',
    instagram: 'Follow on Instagram',
    sectionContact: '04 — Contact',
    contactHeading: <>A show, a project,<br /><em>a good idea?</em></>,
    contactDescription: 'For bookings, collaborations and professional enquiries:',
    emailLabel: 'Email Inavera',
    footerLabel: 'Melodic house & progressive music producer',
    footerNav: 'Quick links',
    socials: 'Find Inavera',
    language: 'Website language',
    scrollToTop: 'Back to top',
  },
}

type Language = keyof typeof copy

function App() {
  const [language, setLanguage] = useState<Language>('fr')
  const text = copy[language]
  const isFrench = language === 'fr'

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <main lang={language}>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Inavera — accueil">
          <img src="/inavera-logo.png" alt="Inavera" width="210" height="46" />
        </a>
        <nav className="main-nav" aria-label={text.navLabel}>
          <a href="#music">{text.navigation.music}</a>
          <a href="#about">{text.navigation.about}</a>
          <a href="#live">{text.navigation.live}</a>
          <a href="#contact">{text.navigation.contact}</a>
        </nav>
        <div className="header-actions">
          <div className="language-switch" role="group" aria-label={text.language}>
            <button type="button" aria-pressed={isFrench} onClick={() => setLanguage('fr')}>FR</button>
            <span aria-hidden="true">/</span>
            <button type="button" aria-pressed={!isFrench} onClick={() => setLanguage('en')}>EN</button>
          </div>
          <a className="header-cta" href="#contact">
            {text.contact} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <svg className="hero-landscape" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <defs>
            <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#467b80" />
              <stop offset=".46" stopColor="#24545b" />
              <stop offset="1" stopColor="#0d333b" />
            </linearGradient>
            <linearGradient id="water" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#56858a" stopOpacity=".72" />
              <stop offset="1" stopColor="#102d35" stopOpacity=".16" />
            </linearGradient>
            <radialGradient id="glow">
              <stop offset="0" stopColor="#d7d4be" stopOpacity=".64" />
              <stop offset="1" stopColor="#d7d4be" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#sky)" />
          <circle cx="1120" cy="390" r="290" fill="url(#glow)" />
          <circle cx="1120" cy="390" r="96" fill="#d7d4be" fillOpacity=".7" />
          <path d="M0 548 175 424l132 88 177-190 166 171 169-205 173 190 139-119 163 156 143-75 163 136 163-75v324H0Z" fill="#1e454c" fillOpacity=".88" />
          <path d="m0 600 197-119 132 82 177-138 155 102 175-131 162 122 149-92 173 112 123-63 157 100v225H0Z" fill="#153d45" />
          <path d="M0 620c228-50 386-20 558 18s356 32 515-9 353-49 527-14v285H0Z" fill="url(#water)" />
          <path d="M738 623c170 22 357 19 523-9M824 656c130 13 271 8 399-13M892 690c91 9 190 6 285-7" fill="none" stroke="#c1d5ca" strokeOpacity=".3" strokeWidth="2" />
          <path d="M0 715c213-32 393-3 561 21s347 17 510-5 360-31 529-9v178H0Z" fill="#12363e" fillOpacity=".82" />
          <path d="M0 789c177-26 338-8 504 12s343 18 510 0 369-24 586-10v109H0Z" fill="#0c2b33" />
        </svg>
        <div className="hero-shade" />

        <div className="hero-content">
          <p className="hero-kicker">{text.genre}</p>
          <h1>{text.heroTitle}</h1>
          <p className="hero-tagline">{text.heroDescription}</p>
          <div className="hero-actions">
            <a className="hero-button" href={links.soundcloud} target="_blank" rel="noopener noreferrer">
              {text.listen} <span aria-hidden="true">↗</span>
            </a>
            <a className="hero-secondary" href="#music">{text.discover} <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>{text.genre}</span>
          <span className="hero-scroll"><i /> {text.scroll}</span>
        </div>
      </section>

      <section className="music-section" id="music">
        <div className="section-topline">
          <span>{text.sectionSound}</span>
          <span>{text.genre}</span>
        </div>
        <div className="music-grid">
          <div className="music-copy">
            <p className="eyebrow">{text.musicEyebrow}</p>
            <h2>{text.musicHeading}</h2>
            <p className="body-copy">{text.musicDescription}</p>
            <a className="line-link" href={links.soundcloud} target="_blank" rel="noopener noreferrer">
              {text.soundcloud} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="sound-art" role="img" aria-label={text.soundArtLabel}>
            <div className="sound-art-orbit sound-art-orbit-one" />
            <div className="sound-art-orbit sound-art-orbit-two" />
            <div className="sound-art-core" />
            <svg className="soundwave" viewBox="0 0 600 180" aria-hidden="true">
              <path d="M0 90h68l16-5 14 12 16-30 17 57 19-87 20 112 20-84 18 52 16-22 20 8 15-3 15 1 16-14 17 34 19-63 20 92 20-111 20 89 19-48 18 25 15-8 16 1 17-11 17 20 19-36 17 54 18-68 20 79 16-50 16 24 18-11 18 2 17-7 14 12 19-22 17 36 18-49 18 54 18-30 16 17 19-8 19 1h45" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M0 90h68l16-5 14 12 16-30 17 57 19-87 20 112 20-84 18 52 16-22 20 8 15-3 15 1 16-14 17 34 19-63 20 92 20-111 20 89 19-48 18 25 15-8 16 1 17-11 17 20 19-36 17 54 18-68 20 79 16-50 16 24 18-11 18 2 17-7 14 12 19-22 17 36 18-49 18 54 18-30 16 17 19-8 19 1h45" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="12" />
            </svg>
            <span className="art-index">INAVERA / 001</span>
            <span className="art-caption">{text.soundArtLabel}</span>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-art">
          <div className="about-light" />
          <div className="about-horizon" />
          <span className="about-coordinate">{text.aboutCaption}</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">{text.sectionAbout}</p>
          <h2>{text.aboutHeading}</h2>
          <p className="body-copy">{text.aboutDescription}</p>
          <a className="line-link" href={links.instagram} target="_blank" rel="noopener noreferrer">
            {text.instagram} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="live-section" id="live">
        <div className="section-topline">
          <span>{text.sectionLive}</span>
          <span>{text.genre}</span>
        </div>
        <div className="live-content">
          <p className="eyebrow">{text.liveEyebrow}</p>
          <h2>{text.liveHeading}</h2>
          <p className="body-copy">{text.liveDescription}</p>
          <a className="line-link" href={links.instagram} target="_blank" rel="noopener noreferrer">
            {text.instagram} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="live-mark" aria-hidden="true">IV</div>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">{text.sectionContact}</p>
        <h2>{text.contactHeading}</h2>
        <p className="body-copy">{text.contactDescription}</p>
        <a className="contact-email" href="mailto:inavera.music@gmail.com">
          {text.emailLabel} <span>inavera.music@gmail.com</span> <b aria-hidden="true">↗</b>
        </a>
      </section>

      <footer className="site-footer">
        <a className="footer-logo" href="#home" aria-label="Inavera — accueil">
          <img src="/inavera-logo.png" alt="Inavera" width="178" height="39" />
        </a>
        <p>{text.footerLabel}</p>
        <nav className="footer-nav" aria-label={text.footerNav}>
          <a href="#music">{text.navigation.music}</a>
          <a href="#about">{text.navigation.about}</a>
          <a href="#live">{text.navigation.live}</a>
        </nav>
        <div className="social-links" aria-label={text.socials}>
          <a href={links.soundcloud} target="_blank" rel="noopener noreferrer" aria-label="SoundCloud">SC</a>
          <a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
          <a href={links.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">FB</a>
          <a href={links.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">YT</a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} Inavera</span>
      </footer>
    </main>
  )
}

export default App
