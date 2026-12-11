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
  2: {
    title: 'Suivi pédagogique',
    description: 'Retrouvez les étapes de suivi du stage ou de l’alternance.',
    label: 'Étape de suivi',
    rows: [
      ['Convention de stage', 'Camille Moreau', 'validé'],
      ['Entretien de mi-parcours', 'Camille Moreau', 'en-attente'],
      ['Bilan de fin de stage', 'Camille Moreau', 'en-attente'],
    ],
  },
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

function Workspace({ profile }: { profile: Profile }) {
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
        <tr><th scope="col" className="rounded-tl-lg p-2 sm:p-4">{content.label}</th><th scope="col" className="p-2 sm:p-4">{profile.frame === 2 ? 'Étudiant' : profile.frame === 3 ? 'Parcours' : 'Profil'}</th><th scope="col" className="rounded-tr-lg p-2 sm:p-4">Statut</th></tr>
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

  return <main ref={main} tabIndex={-1} className="relative isolate grid min-h-dvh place-items-center bg-page px-4 py-6 text-ink sm:px-8">
    <Background/>
    <div className="relative flex w-full flex-col items-center gap-4">
      {profile ? <Workspace profile={profile}/> : <Login/>}
      <p className="flex items-center justify-center gap-2 text-center text-sm leading-6"><Icon name="shield" size={16}/>Prototype de démonstration · Aucune donnée enregistrée</p>
    </div>
  </main>
}
