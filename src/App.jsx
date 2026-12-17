import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  TreePine, Home, Droplets, Flame, Phone, Mail, MapPin, ArrowRight, ArrowUpRight, ShieldCheck,
  Clock, Ruler, HardHat, FileCheck2, CheckCircle2, Plus, Minus, Menu, X, Siren, Leaf, CloudRain,
} from 'lucide-react'

/* ------------------------------------------------------------------ */
/*  Données                                                            */
/* ------------------------------------------------------------------ */

const BRAND = 'CIMEBOIS'
const PHONE = '01 00 00 00 00'
const EMAIL = 'contact@votre-domaine.fr'

const services = [
  {
    id: 'charpente', icon: TreePine, title: 'Charpente & structure bois',
    text: 'Charpente traditionnelle ou industrielle, ossature de toiture, renforcement et traitement des bois existants.',
    items: ['Charpente traditionnelle', 'Fermettes industrielles', 'Renforcement & reprise', 'Traitement insectes / champignons', 'Préau, carport, auvent'],
  },
  {
    id: 'couverture', icon: Home, title: 'Couverture',
    text: 'Pose et rénovation de toitures en tuiles, ardoises, zinc ou bac acier, avec zinguerie et accessoires.',
    items: ['Tuiles terre cuite & béton', 'Ardoise naturelle', 'Zinc & bac acier', 'Gouttières et zinguerie', 'Fenêtres de toit'],
  },
  {
    id: 'etancheite', icon: Droplets, title: 'Étanchéité',
    text: 'Étanchéité de toitures-terrasses, toits plats et planchers intérieurs : membranes, résines et relevés.',
    items: ['Toiture-terrasse', 'Membrane EPDM', 'Bitume élastomère', 'Résine liquide', 'Planchers & pièces humides'],
  },
  {
    id: 'fumisterie', icon: Flame, title: 'Fumisterie',
    text: 'Création, tubage et ramonage de conduits pour cheminées, poêles et chaudières, en toute conformité.',
    items: ['Création de conduits', 'Tubage inox', 'Sortie de toit', 'Souche de cheminée', 'Ramonage & certificat'],
  },
]

const anatomy = [
  { id: 'charpente', label: 'Charpente', text: 'Le squelette du toit : fermes, pannes et chevrons en bois dimensionnés pour porter la couverture, la neige et le vent.' },
  { id: 'ecran', label: 'Écran sous-toiture', text: 'Un film respirant qui protège l’isolation des infiltrations et de la poussière, tout en laissant sortir la vapeur.' },
  { id: 'liteaux', label: 'Liteaux', text: 'Les tasseaux sur lesquels s’accrochent tuiles ou ardoises, posés avec un pureau précis.' },
  { id: 'couverture', label: 'Couverture', text: 'Tuiles, ardoises ou zinc : la peau du bâtiment, choisie selon la pente, le climat et le style.' },
  { id: 'etancheite', label: 'Étanchéité', text: 'Sur les parties plates et les raccords (terrasse, noues, solins), une membrane assure l’étanchéité parfaite.' },
  { id: 'fumisterie', label: 'Conduit', text: 'Conduit de fumée tubé et sortie de toit étanche : sécurité incendie et bon tirage garantis.' },
]

const materials = [
  ['Tuile terre cuite', '#b5532f'], ['Ardoise naturelle', '#3a4750'], ['Zinc', '#9aa5ab'],
  ['Bac acier', '#56656d'], ['Membrane EPDM', '#232a2e'], ['Douglas / Épicéa', '#c98a4b'],
]

const steps = [
  { icon: Phone, title: 'Appel', text: 'Vous nous expliquez votre besoin.' },
  { icon: Ruler, title: 'Diagnostic', text: 'Inspection du toit, photos et relevés.' },
  { icon: FileCheck2, title: 'Devis', text: 'Chiffrage détaillé et conseils matériaux.' },
  { icon: HardHat, title: 'Travaux', text: 'Échafaudage, sécurité, chantier bâché.' },
  { icon: CheckCircle2, title: 'Garantie', text: 'Réception et garantie décennale.' },
]

const projects = [
  { cat: 'charpente', title: 'Charpente traditionnelle en chêne', place: 'Longère rénovée', meta: '140 m² de toiture' },
  { cat: 'couverture', title: 'Réfection en ardoise naturelle', place: 'Maison de maître', meta: '6 200 ardoises' },
  { cat: 'etancheite', title: 'Toiture-terrasse EPDM', place: 'Extension contemporaine', meta: '60 m² étanchés' },
  { cat: 'fumisterie', title: 'Tubage et sortie de toit', place: 'Poêle à bois', meta: 'Conforme DTU 24.1' },
  { cat: 'couverture', title: 'Tuiles terre cuite + zinguerie', place: 'Pavillon', meta: '38 ml de gouttières' },
  { cat: 'charpente', title: 'Carport en douglas', place: 'Maison individuelle', meta: '2 véhicules' },
]

const faqs = [
  { q: 'Comment savoir si ma toiture doit être refaite ?', a: 'Tuiles cassées ou poreuses, mousses importantes, traces d’humidité au plafond, gouttières qui débordent : nous réalisons un diagnostic gratuit avec photos.' },
  { q: 'Intervenez-vous en urgence en cas de fuite ?', a: 'Oui. Nous posons une bâche de protection rapidement, puis nous planifions la réparation définitive.' },
  { q: 'Quelle durée de vie pour une couverture ?', a: 'Environ 30 à 50 ans pour la tuile, 70 à 100 ans pour l’ardoise naturelle et 50 ans pour le zinc, avec un entretien régulier.' },
  { q: 'Le ramonage est-il obligatoire ?', a: 'Oui, en général une à deux fois par an selon le combustible. Nous fournissons le certificat demandé par votre assureur.' },
]

/* ------------------------------------------------------------------ */
/*  Utilitaires                                                        */
/* ------------------------------------------------------------------ */

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <div ref={ref} className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(24px)',
        transition: `opacity .8s cubic-bezier(.22,1,.36,1) ${delay}s, transform .8s cubic-bezier(.22,1,.36,1) ${delay}s`,
      }}>
      {children}
    </div>
  )
}

function Kicker({ children, light = false }) {
  return <p className={`text-sm font-semibold italic font-serif ${light ? 'text-wood' : 'text-wood-2'}`}>— {children}</p>
}

/* ------------------------------------------------------------------ */
/*  Illustrations                                                      */
/* ------------------------------------------------------------------ */

function RoofArt({ active }) {
  const dim = (id) => (active && active !== id ? 0.18 : 1)
  const t = { transition: 'opacity .4s' }
  return (
    <svg viewBox="0 0 560 400" className="w-full h-auto" aria-hidden="true">
      {/* murs */}
      <rect x="90" y="250" width="380" height="130" fill="#e9e0d1" />
      <rect x="90" y="250" width="380" height="8" fill="#d8ccb8" />
      <rect x="150" y="295" width="60" height="85" fill="#2b3d47" />
      <rect x="300" y="290" width="110" height="60" fill="#8fb8c9" opacity="0.5" />

      {/* conduit / fumisterie */}
      <g style={{ ...t, opacity: dim('fumisterie') }}>
        <rect x="380" y="70" width="36" height="120" fill="#b5532f" />
        <rect x="374" y="62" width="48" height="12" fill="#8c3f23" />
        <rect x="390" y="40" width="16" height="24" fill="#9aa5ab" />
        <motion.circle cx="398" cy="28" r="7" fill="#cfd8dc" animate={{ cy: [28, 0], opacity: [0.7, 0] }} transition={{ duration: 3, repeat: Infinity }} />
        <motion.circle cx="404" cy="24" r="5" fill="#cfd8dc" animate={{ cy: [24, -6], opacity: [0.6, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 1.2 }} />
      </g>

      {/* charpente */}
      <g style={{ ...t, opacity: dim('charpente') }} stroke="#c98a4b" strokeWidth="8" strokeLinecap="round">
        <line x1="70" y1="250" x2="280" y2="90" />
        <line x1="280" y1="90" x2="490" y2="250" />
        <line x1="90" y1="250" x2="470" y2="250" />
        <line x1="280" y1="90" x2="280" y2="250" />
        <line x1="175" y1="170" x2="280" y2="250" strokeWidth="6" />
        <line x1="385" y1="170" x2="280" y2="250" strokeWidth="6" />
      </g>

      {/* écran sous-toiture */}
      <path d="M60 236 L280 70 L500 236" fill="none" stroke="#8fb8c9" strokeWidth="5"
        strokeDasharray="10 6" style={{ ...t, opacity: dim('ecran') }} />

      {/* liteaux */}
      <g style={{ ...t, opacity: dim('liteaux') }} stroke="#a96c33" strokeWidth="4">
        {Array.from({ length: 7 }).map((_, i) => {
          const k = (i + 1) / 8
          return (
            <g key={i}>
              <line x1={280 - 210 * k - 6} y1={70 + 166 * k - 8} x2={280 - 210 * k + 10} y2={70 + 166 * k - 20} />
              <line x1={280 + 210 * k + 6} y1={70 + 166 * k - 8} x2={280 + 210 * k - 10} y2={70 + 166 * k - 20} />
            </g>
          )
        })}
      </g>

      {/* couverture : rangs de tuiles sur le versant gauche */}
      <g style={{ ...t, opacity: dim('couverture') }}>
        <path d="M48 244 L280 60 L280 74 L66 244 Z" fill="#b5532f" />
        {Array.from({ length: 9 }).map((_, i) => {
          const k = (i + 1) / 10
          return <line key={i} x1={280 - 232 * k} y1={60 + 184 * k} x2={280 - 214 * k} y2={74 + 170 * k} stroke="#8c3f23" strokeWidth="2" />
        })}
      </g>

      {/* étanchéité : petite terrasse + solin */}
      <g style={{ ...t, opacity: dim('etancheite') }}>
        <rect x="470" y="236" width="80" height="14" fill="#232a2e" />
        <rect x="470" y="250" width="80" height="130" fill="#d8ccb8" />
        <path d="M470 236 v-10 h80 v10" fill="none" stroke="#232a2e" strokeWidth="4" />
        <motion.g animate={{ y: [0, 10] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}>
          {[490, 510, 530].map((x) => <line key={x} x1={x} y1="190" x2={x - 4} y2="202" stroke="#8fb8c9" strokeWidth="2" strokeLinecap="round" />)}
        </motion.g>
      </g>

      {/* sol */}
      <rect x="0" y="380" width="560" height="20" fill="#2b3d47" />
    </svg>
  )
}

function ProjectArt({ cat }) {
  const c = { viewBox: '0 0 400 260', className: 'w-full h-full', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true }
  if (cat === 'charpente') return (
    <svg {...c}><rect width="400" height="260" fill="#e9e0d1" />
      <g stroke="#c98a4b" strokeWidth="10" strokeLinecap="round">
        <line x1="40" y1="220" x2="200" y2="60" /><line x1="200" y1="60" x2="360" y2="220" /><line x1="60" y1="220" x2="340" y2="220" />
        <line x1="200" y1="60" x2="200" y2="220" /><line x1="120" y1="140" x2="200" y2="220" /><line x1="280" y1="140" x2="200" y2="220" />
      </g></svg>
  )
  if (cat === 'couverture') return (
    <svg {...c}><rect width="400" height="260" fill="#3a4750" />
      {Array.from({ length: 10 }).map((_, r) => Array.from({ length: 12 }).map((_, k) => (
        <rect key={`${r}-${k}`} x={k * 36 - (r % 2 ? 18 : 0)} y={r * 26} width="34" height="30" rx="3" fill={(r + k) % 4 ? '#46545d' : '#2f3a41'} stroke="#232a2e" />
      )))}</svg>
  )
  if (cat === 'etancheite') return (
    <svg {...c}><rect width="400" height="260" fill="#8fb8c9" />
      <rect y="120" width="400" height="140" fill="#232a2e" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i * 70} y1="120" x2={i * 70} y2="260" stroke="#2f3a41" strokeWidth="3" />)}
      <rect y="112" width="400" height="10" fill="#9aa5ab" /></svg>
  )
  return (
    <svg {...c}><rect width="400" height="260" fill="#f4eee4" />
      <path d="M0 200 L200 80 L400 200 Z" fill="#b5532f" />
      <rect x="250" y="40" width="40" height="120" fill="#9aa5ab" /><rect x="244" y="32" width="52" height="12" fill="#56656d" />
      <circle cx="270" cy="20" r="10" fill="#cfd8dc" /></svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Métiers', '#metiers'], ['Anatomie du toit', '#anatomie'], ['Réalisations', '#realisations'], ['FAQ', '#faq']]
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-cream/90 backdrop-blur-md border-b border-slate-ink/10">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="/favicon.svg" alt="" className="w-8 h-8" />
          <span className="font-serif font-bold text-xl tracking-wide">{BRAND}</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map(([l, h]) => <a key={h} href={h} className="text-sm font-medium text-slate-ink/70 hover:text-slate-ink">{l}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#devis" className="hidden sm:inline-flex items-center gap-2 bg-slate-ink hover:bg-slate-2 text-cream text-sm font-semibold px-5 py-2.5 rounded-full transition-colors">
            Devis gratuit <ArrowRight size={16} />
          </a>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="md:hidden overflow-hidden bg-cream border-t border-slate-ink/10">
            <div className="px-5 py-4 flex flex-col gap-3">
              {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-1 font-medium">{l}</a>)}
              <a href="#devis" onClick={() => setOpen(false)} className="bg-slate-ink text-cream font-semibold px-4 py-3 rounded-full text-center">Devis gratuit</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-16 woodgrain overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <Reveal><Kicker>Charpentier · Couvreur · Étancheur · Fumiste</Kicker></Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-serif font-semibold leading-[1.02] mt-5 text-[clamp(2.6rem,6vw,5rem)]">
              Un toit bien fait,<br />
              <em className="text-wood-2">c’est une maison</em><br />
              qui dort tranquille.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg text-slate-ink/70 max-w-xl leading-relaxed">
              De la charpente à la dernière ardoise, en passant par l’étanchéité et le conduit de cheminée : un seul artisan pour tout le dessus de votre maison.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#devis" className="inline-flex items-center gap-2 bg-wood hover:bg-wood-2 text-white font-semibold px-7 py-4 rounded-full transition-colors">
                Demander un diagnostic <ArrowRight size={18} />
              </a>
              <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 border-2 border-slate-ink/15 hover:border-slate-ink font-semibold px-7 py-4 rounded-full transition-colors">
                <Phone size={18} /> {PHONE}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-10 grid grid-cols-3 max-w-md divide-x divide-slate-ink/15">
              {[['25 ans', 'de métier'], ['1 200+', 'toitures'], ['10 ans', 'de garantie']].map(([n, l]) => (
                <div key={l} className="px-4 first:pl-0">
                  <div className="font-serif font-bold text-2xl sm:text-3xl whitespace-nowrap">{n}</div>
                  <div className="text-xs uppercase tracking-wider text-slate-ink/55 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
          className="relative bg-white/60 rounded-[2rem] p-6 shadow-[0_30px_80px_-30px_rgba(31,45,53,0.35)]">
          <RoofArt />
        </motion.div>
      </div>
    </section>
  )
}

function Emergency() {
  return (
    <div className="bg-slate-ink text-cream">
      <div className="max-w-7xl mx-auto px-5 py-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
        <span className="flex items-center gap-2 font-semibold"><Siren size={18} className="text-wood" /> Fuite, tempête, tuiles arrachées ?</span>
        <span className="text-cream/70">Mise hors d’eau en urgence sous 24 h</span>
        <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="font-semibold underline decoration-wood underline-offset-4">{PHONE}</a>
      </div>
    </div>
  )
}

function Services() {
  return (
    <section id="metiers" className="py-24">
      <div className="max-w-7xl mx-auto px-5">
        <Reveal><Kicker>Nos métiers</Kicker></Reveal>
        <Reveal delay={0.1}><h2 className="font-serif font-semibold text-[clamp(2rem,4vw,3.25rem)] leading-tight mt-3 max-w-2xl">Quatre savoir-faire au service de votre toiture</h2></Reveal>
        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <article id={s.id} className="group h-full bg-white rounded-3xl p-8 border border-slate-ink/10 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(31,45,53,0.4)] transition-all">
                <div className="flex items-start justify-between">
                  <span className="w-14 h-14 rounded-2xl bg-cream-2 text-wood-2 flex items-center justify-center group-hover:bg-wood group-hover:text-white transition-colors"><s.icon size={26} /></span>
                  <span className="font-serif italic text-slate-ink/25 text-4xl">0{i + 1}</span>
                </div>
                <h3 className="font-serif font-semibold text-2xl mt-6">{s.title}</h3>
                <p className="mt-3 text-slate-ink/70 leading-relaxed">{s.text}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.items.map((it) => <span key={it} className="text-xs font-semibold bg-cream px-3 py-1.5 rounded-full">{it}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Anatomy() {
  const [active, setActive] = useState('charpente')
  const cur = anatomy.find((a) => a.id === active)
  return (
    <section id="anatomie" className="py-24 bg-slate-ink text-cream slates">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <Reveal><Kicker light>Comprendre votre toit</Kicker></Reveal>
          <Reveal delay={0.1}><h2 className="font-serif font-semibold text-[clamp(2rem,4vw,3.25rem)] leading-tight mt-3">L’anatomie d’une toiture</h2></Reveal>
          <Reveal delay={0.15}><p className="mt-4 text-cream/65 max-w-lg">Cliquez sur chaque élément pour voir son rôle. Nous intervenons sur toutes ces couches.</p></Reveal>
          <div className="mt-8 flex flex-wrap gap-2">
            {anatomy.map((a) => (
              <button key={a.id} onClick={() => setActive(a.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${active === a.id ? 'bg-wood border-wood text-white' : 'border-cream/20 text-cream/80 hover:border-cream/60'}`}>
                {a.label}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={cur.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="mt-8 p-6 rounded-2xl bg-slate-2 border border-cream/10">
              <h3 className="font-serif text-2xl text-wood">{cur.label}</h3>
              <p className="mt-2 text-cream/75 leading-relaxed">{cur.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <Reveal delay={0.1}><div className="bg-cream rounded-[2rem] p-6"><RoofArt active={active} /></div></Reveal>
      </div>
    </section>
  )
}

function Materials() {
  return (
    <section className="py-20 woodgrain">
      <div className="max-w-7xl mx-auto px-5">
        <Reveal><Kicker>Matériaux</Kicker></Reveal>
        <Reveal delay={0.1}><h2 className="font-serif font-semibold text-[clamp(1.8rem,3.5vw,2.75rem)] mt-3">Le bon matériau pour chaque toit</h2></Reveal>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {materials.map(([name, color], i) => (
            <Reveal key={name} delay={i * 0.05}>
              <div className="bg-white rounded-2xl p-4 border border-slate-ink/10">
                <div className="h-20 rounded-xl" style={{ background: `repeating-linear-gradient(0deg, ${color} 0 14px, rgba(0,0,0,0.18) 14px 16px)` }} />
                <div className="mt-3 text-sm font-semibold">{name}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="py-24 bg-cream-2">
      <div className="max-w-7xl mx-auto px-5">
        <Reveal><Kicker>Comment ça se passe</Kicker></Reveal>
        <Reveal delay={0.1}><h2 className="font-serif font-semibold text-[clamp(2rem,4vw,3.25rem)] mt-3">En cinq étapes, sans tracas</h2></Reveal>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="h-full bg-cream rounded-3xl p-6 relative overflow-hidden">
                <span className="absolute -right-2 -top-4 font-serif italic text-7xl text-wood/15">{i + 1}</span>
                <s.icon size={26} className="text-wood-2" />
                <h3 className="font-serif font-semibold text-xl mt-4">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-ink/65">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [filter, setFilter] = useState('tous')
  const labels = { charpente: 'Charpente', couverture: 'Couverture', etancheite: 'Étanchéité', fumisterie: 'Fumisterie' }
  const list = projects.filter((p) => filter === 'tous' || p.cat === filter)
  return (
    <section id="realisations" className="py-24">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal><Kicker>Réalisations</Kicker></Reveal>
            <Reveal delay={0.1}><h2 className="font-serif font-semibold text-[clamp(2rem,4vw,3.25rem)] mt-3">Quelques toits dont nous sommes fiers</h2></Reveal>
          </div>
          <div className="flex flex-wrap gap-2">
            {[['tous', 'Tous'], ...Object.entries(labels)].map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${filter === k ? 'bg-slate-ink text-cream' : 'bg-white border border-slate-ink/10 hover:border-slate-ink/40'}`}>{l}</button>
            ))}
          </div>
        </div>
        <motion.div layout className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.article key={p.title} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-ink/10">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="w-full h-full group-hover:scale-105 transition-transform duration-700"><ProjectArt cat={p.cat} /></div>
                  <span className="absolute top-4 left-4 bg-cream text-xs font-semibold px-3 py-1.5 rounded-full">{labels[p.cat]}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif font-semibold text-xl">{p.title}</h3>
                  <div className="mt-3 flex items-center justify-between text-sm text-slate-ink/60">
                    <span className="flex items-center gap-1.5"><MapPin size={14} /> {p.place}</span>
                    <span className="font-semibold text-wood-2">{p.meta}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function Commitments() {
  const items = [
    [ShieldCheck, 'Garantie décennale', 'Attestation jointe à chaque devis.'],
    [Leaf, 'Bois certifiés', 'Essences locales issues de forêts gérées durablement.'],
    [CloudRain, 'Chantier protégé', 'Bâchage systématique contre la pluie.'],
    [Clock, 'Délais tenus', 'Un planning clair, un interlocuteur unique.'],
  ]
  return (
    <section className="pb-24">
      <div className="max-w-7xl mx-auto px-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map(([Ic, t, d], i) => (
          <Reveal key={t} delay={i * 0.06}>
            <div className="flex gap-4 p-6 rounded-3xl bg-white border border-slate-ink/10 h-full">
              <span className="w-11 h-11 rounded-full bg-sky/25 text-slate-3 flex items-center justify-center flex-shrink-0"><Ic size={20} /></span>
              <div><h3 className="font-semibold">{t}</h3><p className="text-sm text-slate-ink/60 mt-1">{d}</p></div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="py-24 bg-cream-2">
      <div className="max-w-3xl mx-auto px-5">
        <Reveal><Kicker>Vos questions</Kicker></Reveal>
        <Reveal delay={0.1}><h2 className="font-serif font-semibold text-[clamp(2rem,4vw,3.25rem)] mt-3">On vous répond</h2></Reveal>
        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="bg-cream rounded-2xl">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-6 p-6 text-left">
                <span className="font-semibold">{f.q}</span>
                <span className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${open === i ? 'bg-wood text-white' : 'bg-white'}`}>{open === i ? <Minus size={16} /> : <Plus size={16} />}</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-6 pb-6 text-slate-ink/70 leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Quote() {
  const [sent, setSent] = useState(false)
  const input = 'w-full bg-white border border-slate-ink/15 focus:border-wood rounded-xl outline-none px-4 py-3.5 placeholder:text-slate-ink/40 transition-colors'
  return (
    <section id="devis" className="py-24 woodgrain">
      <div className="max-w-6xl mx-auto px-5">
        <div className="bg-slate-ink text-cream rounded-[2.5rem] p-8 lg:p-14 grid lg:grid-cols-2 gap-12">
          <div>
            <Kicker light>Diagnostic gratuit</Kicker>
            <h2 className="font-serif font-semibold text-[clamp(2rem,4vw,3.25rem)] leading-tight mt-3">Parlez-nous de votre toit</h2>
            <p className="mt-4 text-cream/65 leading-relaxed">Nous vous rappelons sous 24 h pour planifier une visite.</p>
            <div className="mt-8 flex flex-col gap-4">
              {[[Phone, PHONE, `tel:${PHONE.replace(/\s/g, '')}`], [Mail, EMAIL, `mailto:${EMAIL}`], [MapPin, 'Intervention dans un rayon de 50 km', null]].map(([Ic, t, h]) => (
                <a key={t} href={h || undefined} className="flex items-center gap-3"><span className="w-10 h-10 rounded-full bg-slate-2 flex items-center justify-center text-wood"><Ic size={18} /></span>{t}</a>
              ))}
            </div>
          </div>
          <div className="bg-cream text-slate-ink rounded-3xl p-6 lg:p-8">
            {sent ? (
              <div className="py-12 text-center">
                <CheckCircle2 size={52} className="text-wood mx-auto" />
                <h3 className="font-serif text-2xl mt-4">Merci, c’est noté !</h3>
                <p className="mt-2 text-slate-ink/60">Nous revenons vers vous très vite.</p>
                <p className="mt-6 text-xs text-slate-ink/40">(Formulaire inactif : aucun message n’a été envoyé.)</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="flex flex-col gap-3">
                <input required className={input} placeholder="Nom et prénom" />
                <div className="grid sm:grid-cols-2 gap-3">
                  <input required type="tel" className={input} placeholder="Téléphone" />
                  <input required type="email" className={input} placeholder="Email" />
                </div>
                <select required defaultValue="" className={input}>
                  <option value="" disabled>Type de travaux</option>
                  <option>Charpente & structure bois</option>
                  <option>Couverture</option>
                  <option>Étanchéité</option>
                  <option>Fumisterie</option>
                  <option>Fuite / urgence</option>
                </select>
                <textarea required rows={4} className={input} placeholder="Décrivez votre besoin (surface, type de toit…)" />
                <button className="mt-1 inline-flex items-center justify-center gap-2 bg-wood hover:bg-wood-2 text-white font-semibold px-7 py-4 rounded-full transition-colors">
                  Envoyer ma demande <ArrowUpRight size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-slate-ink text-cream/60">
      <div className="max-w-7xl mx-auto px-5 py-12 grid md:grid-cols-3 gap-10 text-sm">
        <div>
          <div className="flex items-center gap-2.5"><img src="/favicon.svg" alt="" className="w-8 h-8" /><span className="font-serif font-bold text-xl text-cream">{BRAND}</span></div>
          <p className="mt-4 leading-relaxed">Charpente, couverture, étanchéité et fumisterie pour particuliers et professionnels.</p>
        </div>
        <div>
          <div className="text-cream font-semibold mb-3">Métiers</div>
          <ul className="flex flex-col gap-2">{services.map((s) => <li key={s.id}><a href={`#${s.id}`} className="hover:text-cream">{s.title}</a></li>)}</ul>
        </div>
        <div>
          <div className="text-cream font-semibold mb-3">Contact</div>
          <ul className="flex flex-col gap-2"><li>{PHONE}</li><li>{EMAIL}</li><li>Lun – Sam : 8h – 18h</li></ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/40">
        <DevCredit prefix={`© ${new Date().getFullYear()} ${BRAND} — `} />
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Emergency />
        <Services />
        <Anatomy />
        <Materials />
        <Process />
        <Projects />
        <Commitments />
        <Faq />
        <Quote />
      </main>
      <Footer />
    </>
  )
}

/* ---------- Mention de création (auteur + contacts) ---------- */
function DevCredit({ prefix = '', accent = 'text-white/80' }) {
  const pill = 'inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white/85 transition hover:bg-white/20'
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
      <span>{prefix}Site conçu et développé par <a href="https://ilyass-saber.web.app/" target="_blank" rel="noopener" title="Portfolio d'Ilyass SABER, développeur web" className="hover:underline underline-offset-2"><strong className={`font-semibold ${accent}`}>Ilyass SABER</strong></a></span>
      <span className="inline-flex gap-2">
        <a href="https://wa.me/212623160943" target="_blank" rel="noopener noreferrer" className={pill}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2A11.8 11.8 0 0 0 12 .1C5.5.1.2 5.4.2 11.9c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.7c1.7.9 3.7 1.4 5.6 1.4 6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.4-8.3z"/></svg>
          WhatsApp
        </a>
        <a href="https://www.linkedin.com/in/saberilyass/" target="_blank" rel="noopener noreferrer" className={pill}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#5aa9ff" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>
          LinkedIn
        </a>
      </span>
    </span>
  )
}
