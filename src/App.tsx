import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const pictograms = {
  graduation: <><path d="m2 10 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v6"/></>,
  user: <><circle cx="12" cy="8" r="3.25"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></>,
  eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></>,
  eyeOff: <><path d="m3 3 18 18M10 6a12 12 0 0 1 2 0c6.5 0 10 6 10 6a15 15 0 0 1-3 3.5M6 7.5A15 15 0 0 0 2 12s3.5 6 10 6a11 11 0 0 0 4-.7"/></>,
  book: <><path d="M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 13h18m-11 0v2h4v-2"/></>,
  clipboard: <><rect x="8" y="3" width="8" height="4" rx="1"/><path d="M8 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2m-8 7h8m-8 4h8"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/></>,
  shield: <><path d="M12 22s8-4 8-11V6l-8-3-8 3v5c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  chevron: <path d="m9 6 6 6-6 6"/>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 9h18c0-1-3-2-3-9m-8 12a2 2 0 0 0 4 0"/></>,
  exit: <path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5m-1-8h12m-4-4 4 4-4 4"/>,
  message: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4A8.5 8.5 0 1 1 21 11.5Z"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  upload: <path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>,
  pin: <><path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
}

type IconName = keyof typeof pictograms

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{pictograms[name]}</svg>
}

const profiles = [
  { key: 'etudiant', name: 'Étudiant', icon: 'graduation', frame: 2 },
  { key: 'tuteur-universitaire', name: 'Tuteur universitaire', icon: 'book', frame: 2 },
  { key: 'tuteur-entreprise', name: 'Tuteur entreprise', icon: 'briefcase', frame: 2 },
  { key: 'responsable-stages', name: 'Responsable des stages et de l’alternance', icon: 'clipboard', frame: 3 },
  { key: 'responsable-annee', name: 'Responsable d’année', icon: 'calendar', frame: 3 },
  { key: 'administrateur', name: 'Administrateur', icon: 'shield', frame: 4 },
] as const

type Profile = (typeof profiles)[number]
const profileLink = (profile: Profile) => `#cadre-${profile.frame}/${profile.key}`
const currentProfile = () => profiles.find((profile) => profileLink(profile) === window.location.hash)
const primary = 'flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-upjv px-4 text-sm font-semibold text-white hover:underline focus-visible:outline-upjv'

function Background() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-soft">
    <svg className="absolute -left-32 -top-40 h-[560px] w-[560px]" viewBox="0 0 560 560" fill="none">
      {[112, 152, 192, 232, 272].map((r) => <circle key={r} cx="280" cy="280" r={r} stroke="currentColor"/>)}
    </svg>
    <svg className="absolute -bottom-40 -right-32 h-[640px] w-[640px]" viewBox="0 0 640 640" fill="none">
      {[144, 184, 224, 264, 304].map((r) => <circle key={r} cx="320" cy="320" r={r} stroke="currentColor"/>)}
    </svg>
    <div className="absolute bottom-16 left-16 hidden h-24 w-32 bg-[radial-gradient(circle,var(--color-soft)_2px,transparent_2px)] [background-size:16px_16px] md:block"/>
    <div className="absolute right-16 top-16 hidden h-24 w-32 bg-[radial-gradient(circle,var(--color-soft)_2px,transparent_2px)] [background-size:16px_16px] md:block"/>
  </div>
}

function Logo({ icon, children }: { icon: IconName; children: ReactNode }) {
  return <div className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-soft bg-page px-3 text-sm font-semibold text-upjv sm:px-4"><Icon name={icon}/>{children}</div>
}

function BrandLogo({ file, name, width, height, className }: {
  file: string
  name: string
  width: number
  height: number
  className: string
}) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span className="text-sm font-semibold text-upjv">{name}</span>
    : <img src={`${import.meta.env.BASE_URL}logos/${file}`} alt={name} width={width} height={height} className={className} onError={() => setFailed(true)}/>
}

function ProfileCard({ profile }: { profile: Profile }) {
  return <a href={profileLink(profile)} className="group flex min-h-16 items-center gap-3 rounded-lg border border-soft bg-page px-3 py-2 text-sm leading-5 font-semibold text-upjv hover:border-upjv hover:bg-soft">
    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-soft group-hover:bg-white"><Icon name={profile.icon} size={18}/></span>
    <span className="flex-1">{profile.name}</span>
    <Icon name="chevron" size={16}/>
  </a>
}

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const recovery = useRef<HTMLDialogElement>(null)
  const inputClass = 'min-h-12 w-full rounded-lg border border-upjv/25 bg-white py-2 pr-4 pl-11 text-sm text-ink placeholder:text-ink hover:border-upjv'

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    window.location.hash = profileLink(profiles[0])
  }

  return <>
    <section aria-labelledby="titre-connexion" className="w-full max-w-[640px] rounded-lg border border-soft bg-white p-6 shadow-[0_16px_48px_-16px_#002E5A33,0_2px_8px_-4px_#002E5A33] sm:p-10">
      <header className="text-center">
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <BrandLogo file="upjv-bleu.png" name="Université de Picardie Jules Verne (UPJV)" width={802} height={929} className="h-14 w-auto shrink-0 sm:h-[72px]"/>
          <div aria-hidden="true" className="h-10 w-px shrink-0 bg-soft"/>
          <BrandLogo file="miage-amiens.png" name="MIAGE Amiens – Réseau des MIAGE de France" width={1024} height={235} className="h-auto min-w-0 w-40 object-contain sm:w-52"/>
        </div>
        <h1 id="titre-connexion" className="mt-6 text-[26px] leading-tight font-bold tracking-[-0.035em] text-upjv sm:text-[30px]">Suivi des étudiants – Master MIAGE</h1>
        <p className="mt-2 text-sm leading-6">Espace de suivi des stages et de l’alternance</p>
      </header>

      <form className="mt-8" onSubmit={signIn}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <label htmlFor="identifiant" className="text-sm font-semibold">Identifiant</label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-upjv"><Icon name="user" size={18}/></span>
              <input id="identifiant" className={inputClass} placeholder="Saisissez votre identifiant" autoComplete="username" required />
            </div>
          </div>
          <div className="grid gap-2">
            <label htmlFor="mot-de-passe" className="text-sm font-semibold">Mot de passe</label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-upjv"><Icon name="lock" size={18}/></span>
              <input id="mot-de-passe" className={`${inputClass} pr-12`} placeholder="Saisissez votre mot de passe" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required />
              <button type="button" aria-label="Afficher le mot de passe" aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 grid w-12 cursor-pointer place-items-center rounded-lg text-upjv hover:bg-soft">
                <Icon name={showPassword ? 'eyeOff' : 'eye'} size={18}/>
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <a href="#mot-de-passe-oublie" onClick={(event) => { event.preventDefault(); recovery.current?.showModal() }} className="inline-flex min-h-11 items-center rounded-lg text-sm font-semibold text-upjv underline decoration-upjv/40 underline-offset-4 hover:decoration-upjv">Mot de passe oublié ?</a>
        </div>
        <button className={`${primary} w-full`} type="submit">Se connecter <Icon name="arrow" size={18}/></button>
      </form>

      <section aria-labelledby="choix-profil" className="mt-6">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-soft"/>
          <h2 id="choix-profil" className="text-base font-bold text-upjv">Choisir mon profil</h2>
          <div className="h-px flex-1 bg-soft"/>
        </div>
        <p className="mt-2 text-center text-sm leading-5">Accédez à un espace de démonstration sans identifiant.</p>
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {profiles.map((profile) => <ProfileCard key={profile.key} profile={profile}/>)}
        </div>
      </section>
    </section>
    <dialog ref={recovery} aria-labelledby="titre-aide" className="m-auto w-[calc(100%-32px)] max-w-md rounded-lg border border-soft bg-white p-6 text-ink backdrop:bg-upjv/40">
      <h2 id="titre-aide" className="text-xl font-bold text-upjv">Mot de passe oublié ?</h2>
      <p className="mt-4 text-sm leading-6">Cette démonstration ne gère pas les mots de passe. Choisissez un profil pour accéder à son espace sans identifiant.</p>
      <form method="dialog" className="mt-6 flex justify-end"><button type="submit" className={primary}>Fermer</button></form>
    </dialog>
  </>
}

const workspaces = {
  3: {
    title: 'Pilotage des stages et de l’alternance',
    description: 'Consultez les dossiers de la promotion de Master MIAGE.',
    label: 'Dossier étudiant',
    rows: [
      ['Camille Moreau', 'Stage', 'validé'],
      ['Yanis Bernard', 'Alternance', 'en-attente'],
      ['Lina Lefèvre', 'Stage', 'urgent'],
    ],
  },
  4: {
    title: 'Administration',
    description: 'Consultez les profils et les accès de démonstration.',
    label: 'Compte de démonstration',
    rows: [
      ['Camille Moreau', 'Étudiant', 'validé'],
      ['Sophie Laurent', 'Tuteur universitaire', 'validé'],
      ['Nicolas Petit', 'Tuteur entreprise', 'en-attente'],
    ],
  },
} as const

const badges = {
  'validé': { text: 'Validé', color: 'bg-[#E3F3E9] text-[#185B36]' },
  'en-attente': { text: 'En attente', color: 'bg-[#FFF0DB] text-[#784200]' },
  'urgent': { text: 'Urgent', color: 'bg-[#FCE8E8] text-[#9C232A]' },
}

function Workspace({ profile }: { profile: Exclude<Profile, { frame: 2 }> }) {
  const content = workspaces[profile.frame]
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { heading.current?.focus() }, [profile])

  return <section className="w-full max-w-4xl rounded-lg border border-soft bg-white p-6 sm:p-10" aria-labelledby="titre-espace">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <Logo icon={profile.icon}>{profile.name}</Logo>
      <a href="#connexion" className="inline-flex min-h-11 items-center text-sm font-semibold text-upjv underline underline-offset-4">Retour à la connexion</a>
    </div>
    <h1 ref={heading} tabIndex={-1} id="titre-espace" className="mt-6 text-3xl font-bold tracking-tight text-upjv">{content.title}</h1>
    <p className="mt-2 text-sm leading-6">{content.description}</p>
    <table className="mt-6 w-full border-separate border-spacing-0 text-left text-sm">
      <thead className="bg-upjv text-white">
        <tr><th scope="col" className="rounded-tl-lg p-2 sm:p-4">{content.label}</th><th scope="col" className="p-2 sm:p-4">{profile.frame === 3 ? 'Parcours' : 'Profil'}</th><th scope="col" className="rounded-tr-lg p-2 sm:p-4">Statut</th></tr>
      </thead>
      <tbody>
        {content.rows.map(([name, detail, status]) => <tr key={name}>
          <th scope="row" className="border-b border-soft p-2 font-semibold sm:p-4">{name}</th>
          <td className="border-b border-soft p-2 sm:p-4">{detail}</td>
          <td className="border-b border-soft p-2 sm:p-4"><span className={`inline-block rounded-lg px-2 py-1 text-xs font-semibold ${badges[status].color}`}>{badges[status].text}</span></td>
        </tr>)}
      </tbody>
    </table>
  </section>
}

const [student, universityTutor, companyTutor] = profiles
const participants = [
  { ...student, person: 'Camille Moreau', initials: 'CM', shortRole: 'Étudiant' },
  { ...universityTutor, person: 'Sophie Laurent', initials: 'SL', shortRole: 'Tuteur univ.' },
  { ...companyTutor, person: 'Nicolas Petit', initials: 'NP', shortRole: 'Tuteur entreprise' },
] as const
type FollowProfile = Extract<Profile, { frame: 2 }>
type Role = FollowProfile['key']
type Visit = { company: string; address: string; date: string; modality: string; proposer: Role; approvals: Role[] }
type Feasibility = { company: string; address: string; mission: string; tutor: string; contract: string; start: string; end: string; file: File | null }

const sections = [
  { name: 'Visites', icon: 'calendar' },
  { name: 'Synthèses', icon: 'clipboard' },
  { name: 'Communication', icon: 'message' },
] as const
const secondary = 'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border border-upjv px-4 text-sm font-semibold text-upjv hover:bg-soft'
const panelClass = 'rounded-lg border border-soft bg-white'
const controlClass = 'min-h-12 w-full min-w-0 rounded-lg border border-upjv/30 bg-white px-3 py-2 text-sm text-ink hover:border-upjv'
const localDate = (offset = 0) => {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
const fullDate = (date: string) => new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' }).format(new Date(`${date}T12:00:00`))
const readField = (data: FormData, name: string) => String(data.get(name) ?? '').trim()
const initialVisit = (): Visit => ({
  company: 'Atelier Numérique Amiénois',
  address: '12 rue des Jacobins, 80000 Amiens',
  date: localDate(14),
  modality: 'Présentiel',
  proposer: 'etudiant',
  approvals: ['etudiant'],
})

function Field({ title, children }: { title: string; children: ReactNode }) {
  return <label className="grid min-w-0 gap-2 text-sm font-semibold">{title}{children}</label>
}

function PanelHeading({ icon, title, description }: { icon: IconName; title: string; description: string }) {
  return <div className="flex items-start gap-3">
    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-soft text-upjv"><Icon name={icon}/></span>
    <div><h3 className="text-base font-bold text-upjv">{title}</h3><p className="mt-1 text-sm leading-5">{description}</p></div>
  </div>
}

function VisitStatus({ complete }: { complete: boolean }) {
  return <div className={`flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold ${badges[complete ? 'validé' : 'en-attente'].color}`} role="status">
    <Icon name={complete ? 'check' : 'clock'} size={18}/>
    {complete ? 'Date validée par les trois participants' : 'Date proposée – en attente de validation'}
  </div>
}

function VisitDetails({ visit }: { visit: Visit }) {
  const details = [
    { label: 'Nom de l’entreprise', value: visit.company, icon: 'briefcase' },
    { label: 'Adresse réelle du lieu de la visite', value: visit.address, icon: 'pin' },
    { label: 'Date de visite', value: fullDate(visit.date), icon: 'calendar' },
    { label: 'Modalité', value: visit.modality, icon: 'message' },
  ] as const
  return <dl className="grid gap-3 sm:grid-cols-2">
    {details.map(({ label, value, icon }) => <div key={label} className="flex min-w-0 gap-3 rounded-lg bg-page p-3">
      <span className="mt-1 text-upjv"><Icon name={icon} size={18}/></span><div className="min-w-0 break-words"><dt className="text-sm">{label}</dt><dd className="mt-1 text-sm font-semibold text-upjv">{value}</dd></div>
    </div>)}
  </dl>
}

function ValidationPanel({ visit, isStudent, needsApproval, onApprove }: {
  visit: Visit; isStudent: boolean; needsApproval: boolean; onApprove: () => void
}) {
  return <aside className={`${panelClass} p-5 sm:p-6`} aria-label="Suivi de la validation">
    <PanelHeading icon="shield" title="Suivi de la validation" description="Accord des trois participants"/>
    <div className="mt-5 grid gap-3">
      {isStudent && <><VisitStatus complete={visit.approvals.length === 3}/><p className="flex items-center gap-2 text-sm font-semibold text-upjv" aria-live="polite"><Icon name="calendar" size={16}/><span className="sr-only">Date proposée : </span>{fullDate(visit.date)}</p></>}
      {isStudent && needsApproval && <button type="button" onClick={onApprove} className={secondary}>Valider</button>}
      <div className="flex items-center gap-3">
        <progress aria-label="Validations obtenues" max={3} value={visit.approvals.length} className="h-2 w-full overflow-hidden rounded-lg bg-soft [&::-moz-progress-bar]:bg-upjv [&::-webkit-progress-bar]:bg-soft [&::-webkit-progress-value]:bg-upjv"/>
        <span className="shrink-0 text-sm font-semibold text-upjv">{visit.approvals.length} sur 3</span>
      </div>
    </div>
    <ul className="mt-4 divide-y divide-soft border-t border-soft">
      {participants.map(({ key, person, initials, shortRole, name }) => {
        const approved = visit.approvals.includes(key)
        return <li key={key} className="flex items-center gap-3 py-3">
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-soft text-sm font-bold text-upjv">{initials}</span>
          <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-upjv">{person}</p><p className="text-sm" aria-label={name}>{shortRole}</p></div>
          <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${badges[approved ? 'validé' : 'en-attente'].color}`} role="img" aria-label={approved ? 'Validé' : 'En attente'} title={approved ? 'Validé' : 'En attente'}><Icon name={approved ? 'check' : 'clock'} size={16}/></span>
        </li>
      })}
    </ul>
  </aside>
}

function FollowWorkspace({ profile }: { profile: FollowProfile }) {
  const [visit, setVisit] = useState(initialVisit)
  const [section, setSection] = useState<(typeof sections)[number]['name']>('Visites')
  const [feasibility, setFeasibility] = useState<Feasibility | null>(null)
  const [activity, setActivity] = useState(() => [`Camille Moreau a proposé une visite le ${fullDate(visit.date)}.`])
  const [fileName, setFileName] = useState('')
  const [startDate, setStartDate] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const alternate = useRef<HTMLDialogElement>(null)
  const submission = useRef<HTMLDialogElement>(null)
  const notifications = useRef<HTMLDialogElement>(null)
  const tabs = useRef<(HTMLAnchorElement | null)[]>([])
  const participant = participants.find(({ key }) => key === profile.key) ?? participants[0]
  const isStudent = profile.key === student.key
  const needsApproval = !visit.approvals.includes(profile.key)
  const complete = visit.approvals.length === participants.length
  const dialogClass = 'm-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] overflow-y-auto rounded-lg border border-soft bg-white p-6 text-ink backdrop:bg-upjv/50'

  useEffect(() => { heading.current?.focus() }, [])

  function propose(next: Omit<Visit, 'approvals' | 'proposer'>) {
    setVisit({ ...next, proposer: profile.key, approvals: [profile.key] })
    setActivity((entries) => [`${participant.person} a proposé une visite le ${fullDate(next.date)}.`, ...entries])
  }

  function approve() {
    if (!needsApproval) return
    setVisit((current) => ({ ...current, approvals: [...current.approvals, profile.key] }))
    setActivity((entries) => [`${participant.person} a validé la visite du ${fullDate(visit.date)}.`, ...entries])
  }

  function proposeFromForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    propose({ company: readField(data, 'entreprise'), address: readField(data, 'adresse'), date: readField(data, 'date'), modality: readField(data, 'modalite') })
  }

  function proposeAlternate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const date = readField(new FormData(event.currentTarget), 'date')
    propose({ company: visit.company, address: visit.address, modality: visit.modality, date })
    alternate.current?.close()
  }

  function submitFeasibility(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const file = data.get('fichier')
    setFeasibility({
      company: readField(data, 'entreprise'), address: readField(data, 'adresse'), mission: readField(data, 'mission'),
      tutor: readField(data, 'tuteur'), contract: readField(data, 'contrat'), start: readField(data, 'debut'),
      end: readField(data, 'fin'), file: file instanceof File && file.name ? file : null,
    })
    setActivity((entries) => ['Camille Moreau a déposé la fiche de faisabilité.', ...entries])
    submission.current?.close()
  }

  return <div className="min-h-dvh bg-page text-ink">
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 bg-upjv px-4 py-3 text-white sm:px-8">
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex min-w-0 items-center gap-3 rounded-lg bg-white px-3 py-2">
          <BrandLogo file="upjv-bleu.png" name="UPJV" width={802} height={929} className="h-10 w-auto shrink-0"/>
          <div aria-hidden="true" className="h-8 w-px shrink-0 bg-soft"/>
          <BrandLogo file="miage-amiens.png" name="MIAGE Amiens" width={1024} height={235} className="h-auto min-w-0 w-24"/>
        </div>
        <p className="hidden text-sm leading-5 font-semibold sm:block">Suivi des étudiants<br/><span className="font-normal text-soft">Master MIAGE</span></p>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="button" className="relative grid size-11 cursor-pointer place-items-center rounded-lg border border-white/40 hover:bg-white/15" onClick={() => notifications.current?.showModal()} aria-label={`Notifications : ${needsApproval ? '1 à consulter' : 'aucune à consulter'}`}>
          <Icon name="bell" size={21}/>
          <span aria-hidden="true" className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-lg border border-white bg-[#AD2531] px-1 text-xs font-bold leading-[18px] text-white">{needsApproval ? 1 : 0}</span>
        </button>
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-soft text-sm font-bold text-upjv">{participant.initials}</span>
          <div className="text-sm leading-5"><p className="font-semibold">{participant.person}</p><p className="text-soft">{profile.name}</p></div>
        </div>
        <a href="#connexion" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/40 px-3 text-sm font-semibold hover:bg-white/15"><Icon name="exit" size={17}/>Se déconnecter</a>
      </div>
    </header>

    <div className="grid min-h-[calc(100dvh-80px)] lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="flex flex-col bg-upjv px-4 pt-3 pb-4 text-white lg:border-t lg:border-white/20 lg:pt-8">
        <p className="mb-3 hidden px-3 text-sm font-semibold text-soft lg:block">Navigation</p>
        <nav aria-label="Navigation de suivi" className="flex flex-wrap gap-2 lg:flex-col">
          {sections.map(({ name, icon }) => <button key={name} type="button" aria-current={section === name ? 'page' : undefined} onClick={() => setSection(name)}
            className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold ${section === name ? 'bg-soft text-upjv focus-visible:outline-white' : 'text-white hover:bg-white/15'}`}>
            <Icon name={icon}/>{name}{section === name && <span className="ml-auto hidden lg:block"><Icon name="chevron" size={16}/></span>}
          </button>)}
        </nav>
        <p className="mt-auto hidden border-t border-white/20 px-3 pt-4 text-sm text-soft lg:flex lg:items-center lg:gap-2"><Icon name="shield" size={16}/>Mode démonstration</p>
      </aside>

      <main className="mx-auto w-full max-w-[1360px] min-w-0 p-4 sm:p-8 xl:px-10">
        <div className="flex items-center gap-2 text-sm text-ink"><Icon name="graduation" size={17}/>Master MIAGE <Icon name="chevron" size={14}/><span className="font-semibold text-upjv">{section}</span></div>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 ref={heading} tabIndex={-1} className="text-[32px] leading-tight font-bold tracking-[-0.035em] text-upjv sm:text-[36px]">Espace de suivi</h1>
            <p className="mt-2 text-sm leading-6 sm:text-base">Coordonnez le suivi des stages et de l’alternance.</p>
          </div>
          {isStudent && <button type="button" onClick={() => {
            setFileName('')
            setStartDate(feasibility?.start ?? '')
            submission.current?.showModal()
          }} className={secondary}><Icon name="upload" size={18}/>Déposer la fiche de faisabilité</button>}
        </div>

        <div role="tablist" aria-label="Changer de vue" className={`${panelClass} mt-6 flex flex-wrap items-center gap-2 p-2`}>
          {participants.map((person, index) => <a key={person.key} ref={(node) => { tabs.current[index] = node }} href={profileLink(person)} id={`vue-${person.key}`} role="tab" aria-selected={profile.key === person.key} tabIndex={profile.key === person.key ? 0 : -1} aria-controls="contenu-vue"
            onKeyDown={(event) => {
              const next = event.key === 'ArrowRight' ? (index + 1) % participants.length
                : event.key === 'ArrowLeft' ? (index + participants.length - 1) % participants.length
                  : event.key === 'Home' ? 0 : event.key === 'End' ? participants.length - 1 : null
              if (next === null) return
              event.preventDefault()
              tabs.current[next]?.focus()
              window.location.hash = profileLink(participants[next])
            }}
            className={`flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-upjv sm:px-4 ${profile.key === person.key ? 'bg-soft shadow-[inset_0_-2px_0_#002E5A]' : 'hover:bg-page'}`}><Icon name={person.icon} size={18}/>Vue {person.name}</a>)}
        </div>

        <div role="tabpanel" id="contenu-vue" aria-labelledby={`vue-${profile.key}`} tabIndex={0} className="mt-8 rounded-lg focus-visible:outline-2 focus-visible:outline-upjv">
          {section === 'Visites' && <>
            <h2 className="text-2xl font-bold tracking-tight text-upjv">Gérer la visite</h2>
            <p className="mt-1 text-sm leading-6">Planifiez la visite et suivez la validation de chaque participant.</p>
            <div className="mt-5 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.58fr)]">
              <section className={`${panelClass} p-5 sm:p-6`}>
                {isStudent ? <>
                  <PanelHeading icon="calendar" title="Proposer une date de visite" description="Renseignez le lieu, la date et la modalité de la visite."/>
                  <form key={`${visit.date}-${visit.company}-${visit.address}-${visit.modality}`} className="mt-5 grid gap-4" onSubmit={proposeFromForm}>
                    <Field title="Nom de l’entreprise"><input className={controlClass} name="entreprise" required defaultValue={visit.company}/></Field>
                    <Field title="Adresse réelle du lieu de la visite"><input className={controlClass} name="adresse" required defaultValue={visit.address}/></Field>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field title="Date de visite"><input className={controlClass} type="date" name="date" min={localDate()} required defaultValue={visit.date}/></Field>
                      <Field title="Modalité"><select className={controlClass} name="modalite" defaultValue={visit.modality}><option>Présentiel</option><option>À distance</option></select></Field>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center justify-end gap-3 border-t border-soft pt-4">
                      <button type="submit" className={primary}>Proposer cette date <Icon name="arrow" size={18}/></button>
                    </div>
                  </form>
                </> : <>
                  <PanelHeading icon="calendar" title="Proposition de visite" description={`Date proposée par ${participants.find(({ key }) => key === visit.proposer)?.person}.`}/>
                  <div className="mt-5 grid gap-4"><VisitStatus complete={complete}/><VisitDetails visit={visit}/></div>
                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-soft pt-4">
                    {needsApproval ? <button type="button" onClick={approve} className={primary}><Icon name="check" size={18}/>Valider</button> : <span className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${badges.validé.color}`}><Icon name="check" size={16}/>Vous avez validé</span>}
                    <button type="button" onClick={() => alternate.current?.showModal()} className={secondary}>Proposer une autre date</button>
                  </div>
                </>}
              </section>
              <ValidationPanel visit={visit} isStudent={isStudent} needsApproval={needsApproval} onApprove={approve}/>
            </div>
            {isStudent && feasibility && <p role="status" className="mt-4 break-words text-sm font-semibold text-upjv">Fiche de faisabilité déposée{feasibility.file ? ` : ${feasibility.file.name}` : '.'}</p>}
          </>}

          {section === 'Synthèses' && <section className={`${panelClass} p-5 sm:p-6`}>
            <h2 className="text-2xl font-bold text-upjv">Synthèses</h2>
            <div className="mt-5 grid gap-4"><VisitStatus complete={complete}/><VisitDetails visit={visit}/></div>
            <h3 className="mt-6 text-base font-bold text-upjv">Fiche de faisabilité</h3>
            {feasibility ? <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              {[
                ['Entreprise', feasibility.company], ['Adresse', feasibility.address], ['Mission', feasibility.mission], ['Tuteur entreprise', feasibility.tutor],
                ['Type de contrat', feasibility.contract], ['Période', `Du ${fullDate(feasibility.start)} au ${fullDate(feasibility.end)}`],
                ['Fichier', feasibility.file?.name ?? 'Aucun fichier joint'],
              ].map(([label, value]) => <div className="min-w-0 break-words rounded-lg bg-page p-3" key={label}><dt className="font-semibold text-upjv">{label}</dt><dd className="mt-1 whitespace-pre-line">{value}</dd></div>)}
            </dl> : <p className="mt-2 text-sm">Aucune fiche de faisabilité n’a été déposée.</p>}
          </section>}

          {section === 'Communication' && <section className={`${panelClass} p-5 sm:p-6`}>
            <h2 className="text-2xl font-bold text-upjv">Communication</h2>
            <p className="mt-2 text-sm">Retrouvez l’historique des propositions, des validations et des dépôts.</p>
            <ul className="mt-4 divide-y divide-soft border-y border-soft">
              {activity.map((entry, index) => <li key={`${activity.length - index}-${entry}`} className="flex items-center gap-3 py-3 text-sm"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-soft text-upjv"><Icon name="message" size={16}/></span>{entry}</li>)}
            </ul>
          </section>}
        </div>
        <p className="mt-6 text-sm">Données de démonstration · Modifications conservées dans cet espace jusqu’à la déconnexion.</p>
      </main>
    </div>

    <dialog ref={notifications} className={`${dialogClass} max-w-md`} aria-labelledby="titre-notifications">
      <h2 id="titre-notifications" className="text-xl font-bold text-upjv">Notifications</h2>
      <p className="mt-3 text-sm leading-6">{needsApproval ? `La visite du ${fullDate(visit.date)} attend votre validation.` : 'Aucune action de validation n’est requise pour le moment.'}</p>
      <form method="dialog" className="mt-5 flex flex-wrap justify-end gap-2">
        <button className={secondary}>Fermer</button>
        {needsApproval && <button className={primary} onClick={() => setSection('Visites')}>Voir la visite</button>}
      </form>
    </dialog>

    {!isStudent && <dialog ref={alternate} className={`${dialogClass} max-w-md`} aria-labelledby="titre-autre-date" onClose={() => {
      const form = alternate.current?.querySelector('form')
      form?.reset()
      form?.querySelector('input')?.setCustomValidity('')
    }}>
      <h2 id="titre-autre-date" className="text-xl font-bold text-upjv">Proposer une autre date</h2>
      <p className="mt-3 text-sm leading-6">Les deux autres participants devront valider la nouvelle date.</p>
      <form key={visit.date} onSubmit={proposeAlternate} className="mt-4 grid gap-5">
        <Field title="Date de visite"><input className={controlClass} type="date" name="date" min={localDate()} required onChange={(event) => event.target.setCustomValidity(event.target.value === visit.date ? 'Choisissez une date différente de la proposition actuelle.' : '')}/></Field>
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" onClick={() => alternate.current?.close()} className={secondary}>Annuler</button>
          <button type="submit" className={primary}>Proposer cette date</button>
        </div>
      </form>
    </dialog>}

    {isStudent && <dialog ref={submission} className={`${dialogClass} max-w-2xl`} aria-labelledby="titre-faisabilite" onClose={() => submission.current?.querySelector('form')?.reset()}>
      <h2 id="titre-faisabilite" className="text-xl font-bold text-upjv">Déposer la fiche de faisabilité</h2>
      <p className="mt-3 text-sm leading-6">Renseignez les informations sur la mission et joignez votre fiche.</p>
      <form onSubmit={submitFeasibility} className="mt-4 grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field title="Entreprise"><input className={controlClass} name="entreprise" defaultValue={feasibility?.company ?? visit.company} required /></Field>
          <Field title="Adresse"><input className={controlClass} name="adresse" defaultValue={feasibility?.address ?? visit.address} required /></Field>
        </div>
        <Field title="Mission"><textarea className={controlClass} name="mission" rows={3} defaultValue={feasibility?.mission} required /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field title="Tuteur entreprise"><input className={controlClass} name="tuteur" defaultValue={feasibility?.tutor ?? participants[2].person} required /></Field>
          <Field title="Type de contrat"><select className={controlClass} name="contrat" defaultValue={feasibility?.contract ?? 'Stage'}><option>Stage</option><option>Stage alterné</option><option>Alternance</option></select></Field>
          <Field title="Date de début"><input className={controlClass} type="date" name="debut" defaultValue={feasibility?.start} onChange={(event) => setStartDate(event.target.value)} required /></Field>
          <Field title="Date de fin"><input className={controlClass} type="date" name="fin" defaultValue={feasibility?.end} min={startDate || undefined} required /></Field>
        </div>
        <div className="grid min-w-0 gap-2">
          <label htmlFor="fichier-faisabilite" className="text-sm font-semibold">Fiche de faisabilité</label>
          <input type="file" id="fichier-faisabilite" name="fichier" accept=".pdf,.doc,.docx" className="peer sr-only" required onChange={(event) => setFileName(event.target.files?.[0]?.name ?? '')}/>
          <label htmlFor="fichier-faisabilite" className="flex min-h-12 cursor-pointer items-center gap-2 break-all rounded-lg border border-dashed border-upjv/40 bg-page px-3 py-2 text-sm font-semibold text-upjv hover:bg-soft peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-upjv"><Icon name="upload" size={18}/>{fileName || 'Choisir un fichier (PDF, DOC ou DOCX)'}</label>
        </div>
        <div className="mt-1 flex flex-wrap justify-end gap-2 border-t border-soft pt-4">
          <button type="button" className={secondary} onClick={() => submission.current?.close()}>Annuler</button>
          <button type="submit" className={primary}>Déposer</button>
        </div>
      </form>
    </dialog>}
  </div>
}

export default function App() {
  const [profile, setProfile] = useState(currentProfile)
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    const sync = () => {
      const next = currentProfile()
      setProfile(next)
      if (!next) main.current?.focus()
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  if (profile?.frame === 2) return <FollowWorkspace profile={profile}/>

  return <main ref={main} tabIndex={-1} className="relative isolate grid min-h-dvh place-items-center bg-page px-4 py-6 text-ink sm:px-8">
    <Background/>
    <div className="relative flex w-full flex-col items-center gap-4">
      {profile ? <Workspace profile={profile}/> : <Login/>}
      <p className="flex items-center justify-center gap-2 text-center text-sm leading-6"><Icon name="shield" size={16}/>Prototype de démonstration · Aucune donnée enregistrée</p>
    </div>
  </main>
}
