import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { MEMORIES, PHOTOS, SITE } from './config'
import type { Photo } from './config'

const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
}

function Heart({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 108" fill="none" aria-hidden="true">
      <path
        d="M60 101.5 13.8 56.9C-9.2 34.6 6.7 2 31.7 2 44.6 2 54 9.4 60 19.2 66 9.4 75.4 2 88.3 2c25 0 40.9 32.6 17.9 54.9L60 101.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M60 91 19.1 51.8C1.4 34.7 13.8 8.5 32.3 8.5c11 0 20.5 7.3 27.7 20.1 7.2-12.8 16.7-20.1 27.7-20.1 18.5 0 30.9 26.2 13.2 43.3L60 91Z"
        stroke="currentColor"
        strokeOpacity=".3"
        strokeWidth=".7"
      />
    </svg>
  )
}

function Sparkle({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 0c.8 4.1 1.9 5.2 8 8-6.1 2.8-7.2 3.9-8 8C7.2 11.9 6.1 10.8 0 8 6.1 5.2 7.2 4.1 8 0Z" fill="currentColor" />
    </svg>
  )
}

function SoundIcon({ playing }: { playing: boolean }) {
  return playing ? (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 10v4h4l5 4V6l-5 4H4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M16 9a5 5 0 0 1 0 6m2-8a8 8 0 0 1 0 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 10v4h4l5 4V6l-5 4H4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="m17 9 5 6m0-6-5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function Ambient({ count = 18, petals = false }: { count?: number; petals?: boolean }) {
  const reduceMotion = useReducedMotion()
  return (
    <div className={`ambient ${petals ? 'ambient-petals' : ''}`} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span
          className={petals ? 'petal' : 'particle'}
          key={`${petals ? 'petal' : 'spark'}-${index}`}
          style={{
            left: `${(index * 47 + 7) % 100}%`,
            animationDelay: `${(index * 1.27) % 13}s`,
            animationDuration: `${reduceMotion ? 0 : 13 + (index % 8) * 2}s`,
            opacity: `${0.2 + ((index * 7) % 5) * 0.12}`,
          }}
        />
      ))}
    </div>
  )
}

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }}>
      <span className="eyebrow"><Sparkle size={11} /> {eyebrow}</span>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </motion.div>
  )
}

function PhotoFrame({ photo, index, onOpen }: { photo: Photo; index: number; onOpen: () => void }) {
  return (
    <motion.button
      className={`polaroid polaroid-${index + 1}`}
      onClick={onOpen}
      aria-label={`Ampliar fotografia: ${photo.caption}`}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -9, rotate: 0, scale: 1.025 }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="photo-area">
        {photo.src ? <img src={photo.src} alt={photo.caption} /> : <PhotoPlaceholder index={index} />}
        <span className="photo-zoom" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.5" /><path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </span>
      </span>
      <span className="polaroid-caption">{photo.caption}</span>
      <span className="polaroid-date">{photo.date}</span>
    </motion.button>
  )
}

function PhotoPlaceholder({ index }: { index: number }) {
  return (
    <span className={`photo-placeholder placeholder-${index + 1}`}>
      <svg viewBox="0 0 180 190" fill="none" aria-hidden="true">
        <path d="M28 148c12-33 33-50 62-50s50 17 62 50" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="90" cy="66" r="23" stroke="currentColor" strokeWidth="1.2" />
        <path d="M42 164h96M59 174h62" stroke="currentColor" strokeWidth=".8" />
      </svg>
      <span>Foto da minha vida<br />fica aqui</span>
    </span>
  )
}

function Envelope({ opened }: { opened: boolean }) {
  return (
    <motion.div
      className={`envelope ${opened ? 'envelope-open' : ''}`}
      animate={opened ? { scale: [1, 1.04, 1.08], y: [0, -10, -27] } : {}}
      transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="envelope-back" />
      <motion.div
        className={`envelope-letter ${opened ? 'envelope-letter-emerging' : ''}`}
        animate={opened ? { y: [0, -8, -82], opacity: [1, 1, 1], scale: [1, 1, 1.04] } : {}}
        transition={{ duration: 1.15, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Heart className="envelope-heart" />
        <span>para você</span>
      </motion.div>
      <motion.div className="envelope-flap" animate={opened ? { rotateX: 180 } : {}} transition={{ duration: 0.55 }} />
      <div className="envelope-front" />
      <motion.div className="envelope-seal" animate={opened ? { opacity: 0, scale: 0.65, y: 7 } : {}} transition={{ duration: 0.25, delay: 0.2 }}>
        <Heart />
      </motion.div>
    </motion.div>
  )
}

function Intro({ onEnter, onMusicStart }: { onEnter: () => void; onMusicStart: () => void }) {
  const [opening, setOpening] = useState(false)
  const begin = () => {
    if (opening) return
    setOpening(true)
    onMusicStart()
    window.setTimeout(onEnter, 1650)
  }

  return (
    <motion.div
      className={`intro-screen ${opening ? 'intro-opening' : ''}`}
      exit={{ opacity: 0, scale: 1.035, filter: 'blur(9px)' }}
      transition={{ duration: 0.85, ease: [0.7, 0, 0.2, 1] }}
      aria-label="Tela de boas-vindas"
    >
      <Ambient count={30} petals />
      {opening && (
        <div className="burst-field" aria-hidden="true">
          {Array.from({ length: 28 }, (_, index) => {
            const angle = (index / 28) * Math.PI * 2
            const distance = 90 + (index % 5) * 31
            return (
              <motion.span
                className={index % 4 === 0 ? 'burst-petal' : 'burst-spark'}
                key={`burst-${index}`}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                animate={{
                  x: Math.cos(angle) * distance,
                  y: Math.sin(angle) * distance,
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0.15],
                }}
                transition={{ duration: 0.95 + (index % 4) * 0.12, delay: (index % 6) * 0.018, ease: 'easeOut' }}
              />
            )
          })}
        </div>
      )}
      <div className="intro-orbit intro-orbit-one" />
      <div className="intro-orbit intro-orbit-two" />
      <div className="intro-content">
        <motion.span className="intro-kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          uma pequena surpresa, feita com amor
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1 }}>
          Oi, minha <em>{SITE.name}...</em>
        </motion.h1>
        <motion.div className="envelope-wrap" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.85 }}>
          <Envelope opened={opening} />
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
          Preparei uma pequena surpresa para você.<br />
          Cada detalhe aqui foi feito pensando em nós dois.
        </motion.p>
        <motion.button
          className="open-surprise"
          onClick={begin}
          disabled={opening}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35 }}
          whileHover={{ scale: 1.035 }}
          whileTap={{ scale: 0.96 }}
        >
          <span>{opening ? 'Com todo o meu amor...' : 'Abrir minha surpresa'}</span>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </motion.button>
        <span className="intro-footnote"><Sparkle size={10} /> só para você, Sophia <Sparkle size={10} /></span>
      </div>
      <div className="intro-corner intro-corner-left"><Heart /></div>
      <div className="intro-corner intro-corner-right"><Heart /></div>
    </motion.div>
  )
}

function Clock({ startDate }: { startDate: string }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  const start = new Date(startDate).getTime()
  const elapsed = Math.max(0, now - start)
  const startDateObj = new Date(startDate)
  let months = Math.max(0, (new Date().getFullYear() - startDateObj.getFullYear()) * 12 + new Date().getMonth() - startDateObj.getMonth())
  if (new Date().getDate() < startDateObj.getDate()) months -= 1
  const days = Math.floor(elapsed / 86_400_000)
  const hours = Math.floor((elapsed % 86_400_000) / 3_600_000)
  const minutes = Math.floor((elapsed % 3_600_000) / 60_000)
  const values = [
    { value: Math.max(0, months), label: 'meses' },
    { value: days, label: 'dias' },
    { value: hours, label: 'horas' },
    { value: minutes, label: 'minutos' },
  ]

  return (
    <div className="time-counter" aria-label="Tempo desde o início do relacionamento">
      {values.map((item) => (
        <div className="time-unit" key={item.label}>
          <span className="time-number">{item.value.toLocaleString('pt-BR')}</span>
          <span className="time-label">{item.label}</span>
        </div>
      ))}
    </div>
  )
}

function MusicPlayer({
  entered,
  audioRef,
  playbackError,
}: {
  entered: boolean
  audioRef: RefObject<HTMLAudioElement | null>
  playbackError: boolean
}) {
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.18)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
    const syncPlaying = () => setPlaying(!audio.paused)
    audio.addEventListener('play', syncPlaying)
    audio.addEventListener('pause', syncPlaying)
    syncPlaying()
    return () => {
      audio.removeEventListener('play', syncPlaying)
      audio.removeEventListener('pause', syncPlaying)
    }
  }, [audioRef, volume])

  useEffect(() => {
    if (playbackError) setMessage('Não foi possível reproduzir este arquivo de áudio.')
  }, [playbackError])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio || !SITE.musicSrc || !entered) {
      setMessage('Adicione sua música em src/config.ts')
      return
    }
    if (playing) {
      audio.pause()
      setPlaying(false)
      setMessage('')
      return
    }
    try {
      await audio.play()
      setMessage('')
    } catch {
      setMessage('Não foi possível reproduzir este arquivo de áudio.')
    }
  }

  return (
    <div className="music-player">
      <button className="music-toggle" onClick={toggle} aria-label={playing ? 'Pausar música' : 'Reproduzir música'} disabled={!entered}>
        <SoundIcon playing={playing} />
      </button>
      <div className="music-meta">
        <span className="music-title">{SITE.musicSrc ? 'a nossa música' : 'uma trilha para nós'}</span>
        {playing ? (
          <span className="sound-waves" aria-label="Música tocando">
            {[0, 1, 2, 3, 4].map((item) => <i key={item} />)}
          </span>
        ) : (
          <span className="music-hint">{SITE.musicSrc ? 'toque para ouvir' : 'configure sua música'}</span>
        )}
      </div>
      <label className="volume-control" aria-label="Volume da música">
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3 7v4h3l4 3V4L6 7H3Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /><path d="M12 7a3 3 0 0 1 0 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
        <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Volume" />
      </label>
      {message && <span className="music-message" role="status">{message}</span>}
    </div>
  )
}

function Gallery({ onSelect }: { onSelect: (photo: Photo) => void }) {
  return (
    <section className="gallery-section section-pad" id="momentos">
      <Ambient count={15} />
      <div className="section-inner">
        <SectionHeading eyebrow="um olhar só para ela" title="Meu amor" note="Cada foto revela um pedacinho do encanto que é ser exatamente quem você é." />
        <div className="gallery-scroll" role="region" aria-label="Álbum horizontal com 11 retratos da Sophia" tabIndex={0}>
          <div className="gallery-grid">
            {PHOTOS.map((photo, index) => <PhotoFrame key={`${photo.caption}-${index}`} photo={photo} index={index} onOpen={() => onSelect(photo)} />)}
          </div>
        </div>
        <p className="gallery-footnote"><span /> Deslize para os lados e veja os 11 retratos da Sophia <span /></p>
      </div>
    </section>
  )
}

function Timeline() {
  return (
    <section className="timeline-section section-pad" id="historia">
      <div className="section-inner timeline-inner">
        <SectionHeading eyebrow="capítulos que guardo" title="Cada capítulo tem um pedacinho de você" note="A nossa história é feita de instantes simples que, com você, se tornaram inesquecíveis." />
        <div className="timeline">
          {MEMORIES.map((memory, index) => (
            <motion.article
              className={`timeline-item ${index % 2 ? 'timeline-right' : 'timeline-left'}`}
              key={`${memory.title}-${index}`}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="timeline-dot"><i /></span>
              <div className="timeline-card">
                {memory.photo && <img className="timeline-photo" src={memory.photo} alt="" />}
                <span className="timeline-date">{memory.date}</span>
                <h3>{memory.title}</h3>
                <p>{memory.description}</p>
                <span className="timeline-ornament"><Sparkle size={12} /></span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function LoveLetter() {
  const [opened, setOpened] = useState(false)
  const lines = SITE.letter.split('\n')
  return (
    <section className="letter-section section-pad" id="carta">
      <Ambient count={12} petals />
      <div className="section-inner letter-inner">
        <SectionHeading eyebrow="palavras que vêm do coração" title={`Uma carta para você, ${SITE.name}...`} />
        <motion.button
          className={`letter-card ${opened ? 'letter-opened' : ''}`}
          onClick={() => setOpened((value) => !value)}
          aria-expanded={opened}
          aria-label={opened ? 'Fechar carta' : 'Abrir carta de amor'}
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="letter-paper">
            <span className="letter-topline"><span>com carinho</span><Heart /></span>
            <span className={`letter-copy ${opened ? 'letter-copy-visible' : ''}`} aria-live="polite">
              {opened ? lines.map((line, index) => <span className="letter-line" style={{ animationDelay: `${index * 0.22}s` }} key={`${index}-${line}`}>{line || '\u00a0'}</span>) : <span className="letter-teaser">Toque para abrir<br /><em>uma carta feita para você</em></span>}
            </span>
            <span className="letter-signature">{opened ? 'com todo o meu amor' : 'para a minha pessoa favorita'}</span>
          </span>
          <span className="letter-seal"><Heart /></span>
        </motion.button>
        <p className="letter-hint">{opened ? 'Sua carta pode ser editada em src/config.ts' : 'abra devagar. cada palavra é sua.'}</p>
      </div>
    </section>
  )
}

function Question() {
  const [answered, setAnswered] = useState(false)
  return (
    <section className="question-section section-pad" id="promessa">
      <Ambient count={20} petals={answered} />
      <motion.div className="question-content" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
        <span className="eyebrow"><Sparkle size={11} /> uma pergunta do coração</span>
        <Heart className="question-heart" />
        <h2>Sophia, posso continuar<br />escrevendo nossa história com você?</h2>
        <div className="answer-buttons">
          <button onClick={() => setAnswered(true)} className="answer-primary">Para sempre, meu amor</button>
          <button onClick={() => setAnswered(true)} className="answer-secondary">É claro que sim</button>
        </div>
        <AnimatePresence>
          {answered && (
            <motion.p className="answer-message" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              Então me prometa que continuaremos criando memórias, colecionando sorrisos e encontrando motivos para nos apaixonarmos todos os dias.
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

function FinalSection({ onSelectPhoto }: { onSelectPhoto: (photo: Photo) => void }) {
  const finalPhoto: Photo = PHOTOS[0] ?? { src: '', caption: 'Um retrato do nosso amor', date: '' }
  return (
    <section className="final-section" id="sempre">
      <Ambient count={32} petals />
      <motion.div className="final-content" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
        <span className="eyebrow"><Sparkle size={11} /> para todo o sempre</span>
        <Heart className="final-heart" />
        <h2>Se eu pudesse escolher novamente,<br />escolheria você.</h2>
        <p className="final-verse">Em todos os tempos, em todas as vidas<br className="desktop-break" /> e em todos os universos.</p>
        <button className="final-photo" onClick={() => onSelectPhoto(finalPhoto)} aria-label="Ampliar fotografia da Sophia">
          {finalPhoto.src ? <img src={finalPhoto.src} alt={finalPhoto.caption} /> : <PhotoPlaceholder index={0} />}
          <span className="final-photo-caption">O amor da minha vida</span>
        </button>
        <p className="final-dedication">Feliz {SITE.monthsCelebrated} meses, minha {SITE.name}.<br /><em>Eu amo você.</em></p>
        <span className="final-signoff">Com todo o meu amor, hoje e sempre.</span>
        <span className="final-rule"><i /><Sparkle size={10} /><i /></span>
        <span className="final-credit">feito com amor, para a Sophia</span>
      </motion.div>
    </section>
  )
}

function Lightbox({ photo, onClose }: { photo: Photo | null; onClose: () => void }) {
  useEffect(() => {
    if (!photo) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('modal-open')
    }
  }, [photo, onClose])

  return (
    <AnimatePresence>
      {photo && (
        <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-modal="true" aria-label={photo.caption}>
          <motion.div className="lightbox-card" initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 10 }} onClick={(event) => event.stopPropagation()}>
            <button className="lightbox-close" onClick={onClose} aria-label="Fechar visualização">
              <svg viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
            {photo.src ? <img src={photo.src} alt={photo.caption} /> : <PhotoPlaceholder index={0} />}
            <p>{photo.caption}</p>
            <span>{photo.date}</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Navigation() {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Para Sophia, início">
        <Heart /><span>para <em>Sophia</em></span>
      </a>
      <nav aria-label="Navegação principal">
        <a href="#momentos">momentos</a>
        <a href="#historia">história</a>
        <a href="#carta">carta</a>
      </nav>
      <a className="header-note" href="#sempre">9 meses de nós <Sparkle size={10} /></a>
    </header>
  )
}

function MainExperience({ onSelectPhoto }: { onSelectPhoto: (photo: Photo) => void }) {
  return (
    <motion.main className="main-experience" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1 }}>
      <Navigation />
      <section className="hero-section" id="inicio">
        <Ambient count={24} />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-content">
          <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}><Sparkle size={11} /> uma história chamada nós</motion.span>
          <motion.div className="hero-heart-wrap" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 1.2 }}>
            <Heart className="hero-heart" />
            <span className="hero-heart-glow" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 1 }}>
            Nove meses <em>de nós...</em>
          </motion.h1>
          <motion.p className="hero-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            E ainda parece que meu coração encontra motivos novos<br className="desktop-break" /> para escolher você todos os dias.
          </motion.p>
        </div>
        <motion.a className="hero-scroll" href="#nosso-tempo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35 }}>
          <span>uma história que continua</span><i />
        </motion.a>
        <span className="hero-side-note">S &nbsp;·&nbsp; para sempre</span>
        <span className="hero-bottom-note">01 — 09</span>
      </section>
      <section className="counter-section" id="nosso-tempo">
        <div className="counter-heading">
          <span className="eyebrow"><Sparkle size={10} /> desde que a vida ficou mais bonita</span>
          <h2>O tempo ao seu lado<br /><em>tem outro ritmo.</em></h2>
        </div>
        <Clock startDate={SITE.relationshipStart} />
        <span className="counter-caption">e cada minuto é o meu favorito</span>
      </section>
      <Gallery onSelect={onSelectPhoto} />
      <Timeline />
      <LoveLetter />
      <Question />
      <FinalSection onSelectPhoto={onSelectPhoto} />
      <footer className="site-footer"><span>feito com carinho</span><Heart /><span>para Sophia</span></footer>
    </motion.main>
  )
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [playbackError, setPlaybackError] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const enter = () => setEntered(true)
  const startMusic = () => {
    const audio = audioRef.current
    if (!audio || !SITE.musicSrc) return
    audio.volume = 0.18
    audio.play().then(() => setPlaybackError(false)).catch(() => setPlaybackError(true))
  }

  useEffect(() => {
    if (entered) {
      document.body.classList.remove('intro-active')
    } else {
      document.body.classList.add('intro-active')
    }
    return () => document.body.classList.remove('intro-active')
  }, [entered])

  return (
    <MotionConfig reducedMotion="user">
      <>
        {SITE.musicSrc && <audio ref={audioRef} src={SITE.musicSrc} loop preload="none" />}
        <AnimatePresence mode="wait">
          {!entered ? <Intro key="intro" onEnter={enter} onMusicStart={startMusic} /> : <MainExperience key="main" onSelectPhoto={setSelectedPhoto} />}
        </AnimatePresence>
        {entered && <MusicPlayer entered={entered} audioRef={audioRef} playbackError={playbackError} />}
        <Lightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      </>
    </MotionConfig>
  )
}
