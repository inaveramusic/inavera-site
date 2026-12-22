import { useEffect, useRef, useState } from 'react'
import { siFacebook, siInstagram, siSoundcloud, siYoutube, type SimpleIcon } from 'simple-icons'
import entetePhoto from './assets/photos/entete-optimized.jpg'
import { musicPlatforms, parseMusicCatalog, type MusicTrack } from './musicCatalog'
import './App.css'

const galleryPhotos = Object.values(import.meta.glob<string>(
  './assets/photos/optimized/*.{avif,jpg,jpeg,png,webp}',
  { eager: true, query: '?url', import: 'default' },
))

const links = {
  soundcloud: 'https://soundcloud.com/inavera',
  instagram: 'https://www.instagram.com/inavera.be',
  facebook: 'https://www.facebook.com/profile.php?id=61593576572857',
  youtube: 'https://www.youtube.com/@Inavera_sessions',
  ckRadio: 'https://www.ck-radio.com/emissions/inavera/',
}

const copy = {
  fr: {
    navigation: { music: 'Musique', about: 'À propos', live: 'CK Radio', sets: 'Sets', gallery: 'Photos', contact: 'Contact' },
    navLabel: 'Navigation principale',
    heroImageAlt: 'Inavera devant un fond blanc et une éclaboussure bleue',
    ckRadioLink: 'Écouter l’émission sur CK Radio',
    openTrack: 'Afficher les liens pour',
    close: 'Fermer',
    listenOn: 'Écouter sur',
    linksComingSoon: 'Liens d’écoute bientôt disponibles.',
    catalogEmpty: 'Les morceaux et leurs liens apparaîtront ici.',
    catalogError: 'Impossible de charger le catalogue musical',
    about: [
      'Inavera est né de la conviction que la musique devrait être plus qu’un simple fond sonore.',
      'Dans un monde toujours plus rapide et artificiel, ce projet belge cherche à créer de véritables moments d’émotion par le son. Plutôt que de suivre les tendances, Inavera privilégie le lien et compose une musique électronique mélodique qui invite à faire une pause, à ressentir et à se retrouver.',
      'Cette vision se prolonge au-delà du studio à travers des sets où se rencontrent découvertes, inspirations et sons soigneusement sélectionnés.',
    ],
    youtubePlaylistTitle: 'Playlist complète des DJ sets d’Inavera sur YouTube',
    spotifyPlaylistTitle: 'Playlist Spotify sélectionnée par Inavera',
    showPhoto: 'Afficher la photo',
    galleryEmpty: 'Aucune photo disponible.',
    footerNav: 'Liens rapides',
    socials: 'Retrouver Inavera',
    language: 'Langue du site',
  },
  en: {
    navigation: { music: 'Music', about: 'About', live: 'CK Radio', sets: 'Sets', gallery: 'Photos', contact: 'Contact' },
    navLabel: 'Main navigation',
    heroImageAlt: 'Inavera in front of a white and blue splash background',
    ckRadioLink: 'Listen to the show on CK Radio',
    openTrack: 'Show links for',
    close: 'Close',
    listenOn: 'Listen on',
    linksComingSoon: 'Listening links coming soon.',
    catalogEmpty: 'Tracks and their links will appear here.',
    catalogError: 'Could not load the music catalog',
    about: [
      'Inavera is built on the belief that music should be more than background noise.',
      'In an increasingly fast-moving and artificial world, the Belgian project seeks to create moments of genuine emotion through sound. Rather than chasing trends, Inavera focuses on connection, crafting melodic electronic music that invites listeners to pause, feel and reconnect with themselves.',
      'This vision extends beyond the studio through DJ sets that bring together new discoveries, inspiration and carefully selected sounds.',
    ],
    youtubePlaylistTitle: 'Full playlist of Inavera DJ sets on YouTube',
    spotifyPlaylistTitle: 'Spotify playlist curated by Inavera',
    showPhoto: 'Show photo',
    galleryEmpty: 'No photos available.',
    footerNav: 'Quick links',
    socials: 'Find Inavera',
    language: 'Website language',
  },
}

type Language = keyof typeof copy

function SocialLink({ href, icon, label = icon.title }: { href: string; icon: SimpleIcon; label?: string }) {
  return (
    <a className="social-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={icon.path} />
      </svg>
    </a>
  )
}

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0)
  const [musicTracks, setMusicTracks] = useState<MusicTrack[]>([])
  const [musicCatalogError, setMusicCatalogError] = useState('')
  const [selectedTrack, setSelectedTrack] = useState<MusicTrack | null>(null)
  const [clickEffect, setClickEffect] = useState<{ x: number; y: number; id: number } | null>(null)
  const clickEffectId = useRef(0)
  const trackDialog = useRef<HTMLDialogElement>(null)
  const text = copy[language]
  const selectedPhoto = galleryPhotos[selectedPhotoIndex] ?? galleryPhotos[0] ?? ''
  const isFrench = language === 'fr'

  useEffect(() => {
    const showClickEffect = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return

      setClickEffect({ x: event.clientX, y: event.clientY, id: ++clickEffectId.current })
    }

    window.addEventListener('pointerdown', showClickEffect)
    return () => window.removeEventListener('pointerdown', showClickEffect)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    const controller = new AbortController()

    fetch('/morceaux.csv', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.text()
      })
      .then(csv => setMusicTracks(parseMusicCatalog(csv)))
      .catch(error => {
        if (!controller.signal.aborted) {
          setMusicCatalogError(error instanceof Error ? error.message : String(error))
        }
      })

    return () => controller.abort()
  }, [])

  useEffect(() => {
    const dialog = trackDialog.current
    if (!dialog) return

    if (selectedTrack && !dialog.open) dialog.showModal()
    if (!selectedTrack && dialog.open) dialog.close()
  }, [selectedTrack])

  return (
    <main lang={language}>
      {clickEffect && (
        <span
          key={clickEffect.id}
          className="click-headphones"
          style={{ left: clickEffect.x, top: clickEffect.y }}
          onAnimationEnd={() => setClickEffect(current => current?.id === clickEffect.id ? null : current)}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 14v-3a9 9 0 0 1 18 0v3" />
            <rect x="3" y="13" width="4" height="7" rx="2" />
            <rect x="17" y="13" width="4" height="7" rx="2" />
          </svg>
        </span>
      )}
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Inavera — accueil">
          <img src="/inavera-logo.png" alt="Inavera" width="210" height="46" />
        </a>
        <nav className="main-nav" aria-label={text.navLabel}>
          <a href="#music">{text.navigation.music}</a>
          <a href="#about">{text.navigation.about}</a>
          <a href="#live">{text.navigation.live}</a>
          <a href="#sets">{text.navigation.sets}</a>
          <a href="#gallery">{text.navigation.gallery}</a>
          <a href="#contact">{text.navigation.contact}</a>
        </nav>
        <div className="header-actions">
          <div className="language-switch" role="group" aria-label={text.language}>
            <button type="button" aria-pressed={isFrench} onClick={() => setLanguage('fr')}>FR</button>
            <span aria-hidden="true">/</span>
            <button type="button" aria-pressed={!isFrench} onClick={() => setLanguage('en')}>EN</button>
          </div>
          <a className="header-cta" href="#contact">
            {text.navigation.contact} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <h1 className="hero-visual" aria-label="Inavera">
          <img className="hero-landscape" src={entetePhoto} alt={text.heroImageAlt} fetchPriority="high" />
          <span className="hero-logo-trail" aria-hidden="true">
            <span className="hero-logo-mark hero-logo-mark-top" />
            <span className="hero-logo-mark hero-logo-mark-upper-soft" />
            <span className="hero-logo-mark hero-logo-mark-upper" />
            <span className="hero-logo-mark hero-logo-mark-near-center" />
            <span className="hero-logo-mark hero-logo-mark-center" />
            <span className="hero-logo-mark hero-logo-mark-near-center hero-logo-mark-lower" />
            <span className="hero-logo-mark hero-logo-mark-upper hero-logo-mark-lower" />
            <span className="hero-logo-mark hero-logo-mark-upper-soft hero-logo-mark-lower" />
            <span className="hero-logo-mark hero-logo-mark-bottom" />
          </span>
        </h1>
      </section>

      <section className="music-section" id="music">
        <div className="music-catalog">
          <h2 className="section-title">{isFrench ? <>Dernières <em>sorties</em></> : <>Latest <em>releases</em></>}</h2>
          {musicCatalogError ? (
            <p className="music-catalog-message" role="alert">{text.catalogError}: {musicCatalogError}</p>
          ) : musicTracks.length > 0 ? (
            <div className="music-grid">
              {musicTracks.map(track => (
                <figure className="music-card" key={`${track.title}-${track.cover}`}>
                  <button
                    className="music-cover"
                    type="button"
                    aria-label={`${text.openTrack} ${track.title}`}
                    onClick={() => setSelectedTrack(track)}
                  >
                    <img src={track.cover} alt="" loading="lazy" decoding="async" />
                  </button>
                  <figcaption>{track.title}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="music-catalog-message">{text.catalogEmpty}</p>
          )}
        </div>
        <dialog
          className="track-dialog"
          ref={trackDialog}
          aria-labelledby="track-dialog-title"
          onClose={() => setSelectedTrack(null)}
          onClick={event => {
            if (event.target === event.currentTarget) event.currentTarget.close()
          }}
        >
          {selectedTrack && (
            <div className="track-dialog-content">
              <button
                className="track-dialog-close"
                type="button"
                aria-label={text.close}
                onClick={() => trackDialog.current?.close()}
              >
                ×
              </button>
              <img className="track-dialog-cover" src={selectedTrack.cover} alt="" />
              <h2 id="track-dialog-title">{selectedTrack.title}</h2>
              <div className="track-dialog-links">
                {selectedTrack.links.length > 0 ? selectedTrack.links.map(link => (
                  <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer">
                    {text.listenOn} {musicPlatforms[link.platform]} <span aria-hidden="true">↗</span>
                  </a>
                )) : <p className="track-dialog-message">{text.linksComingSoon}</p>}
              </div>
            </div>
          )}
        </dialog>
      </section>

      <section className="about-section" id="about">
        <div className="about-copy">
          <h2 className="section-title">{isFrench ? <>À propos <em>d’Inavera</em></> : <>About <em>Inavera</em></>}</h2>
          {text.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section className="spotify-section" id="spotify">
        <div className="gallery-intro">
          <h2 className="section-title">{isFrench ? <>Playlists <em>Spotify</em></> : <>Spotify <em>playlists</em></>}</h2>
        </div>
        <div className="spotify-playlists-grid">
          {[
            '53ou4w7TirAjEgidHV2irL',
            '49Ze5raQouqJE5Cl3M7vzI',
            '53ou4w7TirAjEgidHV2irL',
          ].map((playlistId, index) => (
            <iframe
              className="spotify-playlist-frame"
              key={playlistId + index}
              src={`https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=0`}
              title={`${text.spotifyPlaylistTitle} ${index + 1}`}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          ))}
        </div>
      </section>

      <section className="youtube-section" id="sets">
        <div className="gallery-intro">
          <h2 className="section-title">{isFrench ? <>DJ sets <em>en mouvement</em></> : <>DJ sets <em>in motion</em></>}</h2>
        </div>
        <div className="youtube-playlist">
          <h3 className="youtube-playlist-heading">Playlist <em>YouTube</em></h3>
          <div className="youtube-player">
            <iframe
              src="https://www.youtube.com/embed/videoseries?list=PLWZvjxoHsm74"
              title={text.youtubePlaylistTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="gallery-intro">
          <h2 className="section-title">{isFrench ? <>En images <em>du live</em></> : <>Live <em>moments</em></>}</h2>
        </div>
        {galleryPhotos.length > 0 ? (
          <>
            <figure className="gallery-feature">
              <img
                src={selectedPhoto}
                alt={`Inavera live — ${selectedPhoto.split('/').pop()?.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ') ?? 'live photo'}`}
                decoding="async"
                fetchPriority="high"
              />
              <figcaption>
                {String(selectedPhotoIndex + 1).padStart(2, '0')} / {String(galleryPhotos.length).padStart(2, '0')} — LIVE
              </figcaption>
            </figure>
            <div className="gallery-thumbnails" role="group" aria-label={text.navigation.gallery}>
              {galleryPhotos.map((photo, index) => {
                const filename = photo.split('/').pop()?.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ') ?? 'live photo'
                return (
                  <button
                    className="gallery-thumbnail"
                    type="button"
                    key={photo}
                    aria-label={`${text.showPhoto} ${index + 1}: ${filename}`}
                    aria-pressed={selectedPhotoIndex === index}
                    onClick={() => setSelectedPhotoIndex(index)}
                  >
                    <img src={photo} alt="" loading="lazy" decoding="async" />
                  </button>
                )
              })}
            </div>
          </>
        ) : (
          <div className="gallery-empty">
            <p>{text.galleryEmpty}</p>
          </div>
        )}
      </section>

      <section className="live-section" id="live">
        <div className="live-content">
          <h2 className="section-title"><span>CK</span> <em>Radio</em></h2>
          <p className="ck-radio-name">Inavera RadioShow</p>
          <p className="ck-radio-description">
            {isFrench
              ? 'Des sets comme des voyages : atmosphères profondes, transitions soignées et montée progressive de l’énergie club.'
              : 'DJ sets shaped as journeys: deep atmospheres, thoughtful transitions, and a gradual rise in club energy.'}
          </p>
          <a className="ck-radio-link" href={links.ckRadio} target="_blank" rel="noopener noreferrer">
            {text.ckRadioLink} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <h2 className="section-title">{isFrench ? <>Prenons <em>contact</em></> : <>Get <em>in touch</em></>}</h2>
        <a className="contact-email" href="mailto:inavera.music@gmail.com">
          <span>inavera.music@gmail.com</span> <b aria-hidden="true">↗</b>
        </a>
      </section>

      <footer className="site-footer">
        <a className="footer-logo" href="#home" aria-label="Inavera — accueil">
          <img src="/inavera-logo.png" alt="Inavera" width="178" height="39" />
        </a>
        <nav className="footer-nav" aria-label={text.footerNav}>
          <a href="#music">{text.navigation.music}</a>
          <a href="#about">{text.navigation.about}</a>
          <a href="#live">{text.navigation.live}</a>
          <a href="#sets">{text.navigation.sets}</a>
          <a href="#gallery">{text.navigation.gallery}</a>
        </nav>
        <div className="social-links" aria-label={text.socials}>
          <SocialLink href={links.soundcloud} icon={siSoundcloud} />
          <SocialLink href={links.instagram} icon={siInstagram} />
          <SocialLink href={links.facebook} icon={siFacebook} />
          <SocialLink href={links.youtube} icon={siYoutube} />
        </div>
        <span className="copyright">© {new Date().getFullYear()} Inavera</span>
      </footer>
    </main>
  )
}

export default App
