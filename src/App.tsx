import { createElement, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { spreadsheet } from './excel'
import upjvLogo from './upjv-bleu.png';
import miageLogo from './miage-amiens.png';

const pictograms = {
    graduation: <><path d="m2 10 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v6" /></>,
    user: <><circle cx="12" cy="8" r="3.25" /><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" /></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" /><circle cx="12" cy="12" r="2.5" /></>,
    eyeOff: <><path d="m3 3 18 18M10 6a12 12 0 0 1 2 0c6.5 0 10 6 10 6a15 15 0 0 1-3 3.5M6 7.5A15 15 0 0 0 2 12s3.5 6 10 6a11 11 0 0 0 4-.7" /></>,
    book: <><path d="M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 13h18m-11 0v2h4v-2" /></>,
    clipboard: <><rect x="8" y="3" width="8" height="4" rx="1" /><path d="M8 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2m-8 7h8m-8 4h8" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2" /></>,
    shield: <><path d="M12 22s8-4 8-11V6l-8-3-8 3v5c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    chevron: <path d="m9 6 6 6-6 6" />,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 9h18c0-1-3-2-3-9m-8 12a2 2 0 0 0 4 0" /></>,
    exit: <path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5m-1-8h12m-4-4 4 4-4 4" />,
    message: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4A8.5 8.5 0 1 1 21 11.5Z" />,
    check: <path d="m5 12 4 4L19 6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    upload: <path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4" />,
    pin: <><path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    alert: <><path d="M10.3 4.7 3 18a1.5 1.5 0 0 0 1.3 2.2h15.4A1.5 1.5 0 0 0 21 18L13.7 4.7a1.9 1.9 0 0 0-3.4 0Z" /><path d="M12 9v4m0 3h.01" /></>,
    clip: <path d="m8 13 6.5-6.5a2.8 2.8 0 0 1 4 4l-8 8a4.2 4.2 0 0 1-6-6l8.5-8.5" />,
    list: <path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01" />,
    globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    search: <><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 5 5" /></>,
    send: <path d="m22 2-7 20-4-9-9-4 20-7Zm0 0L11 13" />,
    download: <path d="M12 4v12m-5-5 5 5 5-5M4 17v4h16v-4" />,
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    users: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-15a3 3 0 0 1 0 6m1 3a4 4 0 0 1 4 4v2" /></>,
}

type IconName = keyof typeof pictograms

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
    return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{pictograms[name]}</svg>
}

const profiles = [
    { key: 'etudiant', name: 'Étudiant', icon: 'graduation', frame: 2 },
    { key: 'tuteur-universitaire', name: 'Tuteur universitaire', icon: 'book', frame: 5 },
    { key: 'tuteur-entreprise', name: 'Tuteur entreprise', icon: 'briefcase', frame: 6 },
    { key: 'responsable-stages', name: 'Responsable des stages et de l’alternance', icon: 'clipboard', frame: 3 },
    { key: 'responsable-annee', name: 'Responsable d’année', icon: 'calendar', frame: 7 },
    { key: 'administrateur', name: 'Administrateur', icon: 'shield', frame: 4 },
] as const

type Profile = (typeof profiles)[number]
const profileLink = (profile: Profile) => `#cadre-${profile.frame}/${profile.key}`
const primary = 'flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-upjv px-4 text-sm font-semibold text-white hover:underline focus-visible:outline-upjv'

function Background() {
    return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-soft">
        <svg className="absolute -left-32 -top-40 h-[560px] w-[560px]" viewBox="0 0 560 560" fill="none">
            {[112, 152, 192, 232, 272].map((r) => <circle key={r} cx="280" cy="280" r={r} stroke="currentColor" />)}
        </svg>
        <svg className="absolute -bottom-40 -right-32 h-[640px] w-[640px]" viewBox="0 0 640 640" fill="none">
            {[144, 184, 224, 264, 304].map((r) => <circle key={r} cx="320" cy="320" r={r} stroke="currentColor" />)}
        </svg>
        <div className="absolute bottom-16 left-16 hidden h-24 w-32 bg-[radial-gradient(circle,var(--color-soft)_2px,transparent_2px)] [background-size:16px_16px] md:block" />
        <div className="absolute right-16 top-16 hidden h-24 w-32 bg-[radial-gradient(circle,var(--color-soft)_2px,transparent_2px)] [background-size:16px_16px] md:block" />
    </div>
}

function Logo({ icon, children }: { icon: IconName; children: ReactNode }) {
    return <div className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-soft bg-page px-3 text-sm font-semibold text-upjv sm:px-4"><Icon name={icon} />{children}</div>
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
        : <img src={`${import.meta.env.BASE_URL}logos/${file}`} alt={name} width={width} height={height} className={className} onError={() => setFailed(true)} />
}

function ProfileCard({ profile, onSelect }: { profile: Profile; onSelect: (profile: Profile) => void }) {
    const style = 'group flex min-h-16 items-center gap-3 rounded-lg border border-soft bg-page px-3 py-2 text-left text-sm leading-5 font-semibold text-upjv'
    return <button type="button" onClick={() => onSelect(profile)} className={`${style} cursor-pointer hover:border-upjv hover:bg-soft`}>
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-soft group-hover:bg-white"><Icon name={profile.icon} size={18} /></span>
        <span className="flex-1">{profile.name}</span>
        <Icon name="chevron" size={16} />
    </button>
}

function Login({ onSelect }: { onSelect: (profile: Profile) => void }) {
    const [showPassword, setShowPassword] = useState(false)
    const [showLoginHint, setShowLoginHint] = useState(false)
    const recovery = useRef<HTMLDialogElement>(null)
    const inputClass = 'min-h-12 w-full rounded-lg border border-upjv/25 bg-white py-2 pr-4 pl-11 text-sm text-ink placeholder:text-ink hover:border-upjv'

    function signIn(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setShowLoginHint(true)
    }

    return <>
        <section aria-labelledby="titre-connexion" className="w-full max-w-[640px] rounded-lg border border-soft bg-white p-6 shadow-[0_16px_48px_-16px_#002E5A33,0_2px_8px_-4px_#002E5A33] sm:p-10">
            <header className="text-center">
                <div className="flex items-center justify-center gap-4 sm:gap-6">
                    <img
                        src={upjvLogo}
                        alt="Université de Picardie Jules Verne (UPJV)"
                        width={802}
                        height={929}
                        className="h-14 w-auto shrink-0 sm:h-[72px]"
                    />
                    <div aria-hidden="true" className="h-10 w-px shrink-0 bg-soft" />
                    <img
                        src={miageLogo}
                        alt="MIAGE Amiens – Réseau des MIAGE de France"
                        width={1024}
                        height={235}
                        className="h-auto min-w-0 w-40 object-contain sm:w-52"
                    />
                </div>

                <h1 id="titre-connexion" className="mt-6 text-[26px] leading-tight font-bold tracking-[-0.035em] text-upjv sm:text-[30px]">Suivi des étudiants – Master MIAGE</h1>
                <p className="mt-2 text-sm leading-6">Espace de suivi des stages et de l’alternance</p>
            </header>

            <form className="mt-8" onSubmit={signIn}>
                <div className="grid gap-4">
                    <div className="grid gap-2">
                        <label htmlFor="identifiant" className="text-sm font-semibold">Identifiant</label>
                        <div className="relative">
                            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-upjv"><Icon name="user" size={18} /></span>
                            <input id="identifiant" className={inputClass} placeholder="Saisissez votre identifiant" autoComplete="username" required />
                        </div>
                    </div>
                    <div className="grid gap-2">
                        <label htmlFor="mot-de-passe" className="text-sm font-semibold">Mot de passe</label>
                        <div className="relative">
                            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-upjv"><Icon name="lock" size={18} /></span>
                            <input id="mot-de-passe" className={`${inputClass} pr-12`} placeholder="Saisissez votre mot de passe" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required />
                            <button type="button" aria-label="Afficher le mot de passe" aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 grid w-12 cursor-pointer place-items-center rounded-lg text-upjv hover:bg-soft">
                                <Icon name={showPassword ? 'eyeOff' : 'eye'} size={18} />
                            </button>
                        </div>
                    </div>
                </div>
                <div className="flex justify-end">
                    <a href="#mot-de-passe-oublie" onClick={(event) => { event.preventDefault(); recovery.current?.showModal() }} className="inline-flex min-h-11 items-center rounded-lg text-sm font-semibold text-upjv underline decoration-upjv/40 underline-offset-4 hover:decoration-upjv">Mot de passe oublié ?</a>
                </div>
                <button className={`${primary} w-full`} type="submit">Se connecter <Icon name="arrow" size={18} /></button>
                {showLoginHint && <p role="status" className="mt-3 text-center text-sm">Pour vous connecter à la démonstration, choisissez un profil ci-dessous.</p>}
            </form>

            <section aria-labelledby="choix-profil" className="mt-6">
                <div className="flex items-center gap-4">
                    <div className="h-px flex-1 bg-soft" />
                    <h2 id="choix-profil" className="text-base font-bold text-upjv">Choisir mon profil</h2>
                    <div className="h-px flex-1 bg-soft" />
                </div>
                <p className="mt-2 text-center text-sm leading-5">Accédez à un espace de démonstration sans identifiant.</p>
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {profiles.map((profile) => <ProfileCard key={profile.key} profile={profile} onSelect={onSelect} />)}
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

type Account = { id: string; name: string; role: Profile['key']; active: boolean; lastLogin: string }
const accountSeeds = (): Account[] => [
    { id: 'lea', name: 'Léa Martin', role: 'etudiant', active: true, lastLogin: localDate() },
    { id: 'lapujade', name: 'Mme Lapujade', role: 'tuteur-universitaire', active: true, lastLogin: localDate(-1) },
    { id: 'girard', name: 'Paul Girard', role: 'tuteur-entreprise', active: true, lastLogin: localDate(-2) },
    { id: 'barry', name: 'Mme Barry', role: 'responsable-stages', active: true, lastLogin: localDate(-3) },
    { id: 'archive', name: 'Compte 2024', role: 'etudiant', active: false, lastLogin: '2024-12-18' },
]

const badges = {
    'validé': { text: 'Validé', color: 'bg-[#E3F3E9] text-[#185B36]' },
    'en-attente': { text: 'En attente', color: 'bg-[#FFF0DB] text-[#784200]' },
    'urgent': { text: 'Urgent', color: 'bg-[#FCE8E8] text-[#9C232A]' },
}

const accountVariants = {
    actif: { badge: 'Actif', colors: badges.validé.color, action: 'Désactiver', row: 'bg-white' },
    désactivé: { badge: 'Désactivé', colors: 'bg-page text-ink border border-ink/20', action: 'Réactiver', row: 'bg-page' },
} as const

function AccountRow({ account, onRole, onStatus }: { account: Account; onRole: () => void; onStatus: () => void }) {
    const variant = accountVariants[account.active ? 'actif' : 'désactivé']
    const role = profiles.find(({ key }) => key === account.role)
    const actionClass = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-upjv/25 bg-white px-3 text-sm font-semibold whitespace-nowrap text-upjv hover:border-upjv hover:bg-soft'
    return <tr className={variant.row}>
        <th scope="row" className="px-4 py-3 text-left text-sm font-semibold text-upjv">
            <span className="flex items-center gap-3"><span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-soft text-upjv">{nameInitials(account.name)}</span>{account.name}</span>
        </th>
        <td className="px-4 py-3 text-sm"><span className="inline-block max-w-60 rounded-lg bg-soft px-2 py-1 font-semibold text-upjv">{role?.name}</span></td>
        <td className="px-4 py-3"><span className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold ${variant.colors}`}><Icon name={account.active ? 'check' : 'lock'} size={13} />{variant.badge}</span></td>
        <td className="px-4 py-3 text-sm"><time className="whitespace-nowrap" dateTime={account.lastLogin}>{fullDate(account.lastLogin)}</time></td>
        <td className="px-4 py-3"><div className="flex flex-wrap gap-2">
            <button type="button" className={actionClass} onClick={onRole} aria-label={`Affecter un rôle à ${account.name}`}>Affecter un rôle</button>
            <button type="button" className={actionClass} onClick={onStatus} aria-label={`${variant.action} : ${account.name}`}>{variant.action}</button>
        </div></td>
    </tr>
}

function Workspace({ profile, accounts, setAccounts }: {
    profile: Extract<Profile, { frame: 4 }>; accounts: Account[]; setAccounts: (update: (current: Account[]) => Account[]) => void
}) {
    const heading = useRef<HTMLHeadingElement>(null)
    const roleDialog = useRef<HTMLDialogElement>(null)
    const statusDialog = useRef<HTMLDialogElement>(null)
    const [selectedId, setSelectedId] = useState('')
    const [role, setRole] = useState<Profile['key']>('etudiant')
    const [toast, setToast] = useState<{ text: string } | null>(null)
    const selected = accounts.find(({ id }) => id === selectedId)
    const activeCount = accounts.filter(({ active }) => active).length
    useEffect(() => { heading.current?.focus() }, [profile])
    useEffect(() => {
        if (!toast) return
        const timer = window.setTimeout(() => setToast(null), 4500)
        return () => window.clearTimeout(timer)
    }, [toast])

    function saveRole(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!selected) return
        setAccounts((current) => current.map((account) => account.id === selected.id ? { ...account, role } : account))
        roleDialog.current?.close()
        setToast({ text: 'Rôle mis à jour.' })
    }

    function toggleStatus(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!selected) return
        const active = !selected.active
        setAccounts((current) => current.map((account) => account.id === selected.id ? { ...account, active } : account))
        statusDialog.current?.close()
        setToast({ text: active ? 'Compte réactivé.' : 'Compte désactivé.' })
    }

    return <section className="w-full max-w-[1120px] rounded-lg border border-soft bg-white" aria-labelledby="titre-espace">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-t-lg bg-upjv px-5 py-3 text-white sm:px-8">
            <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-soft text-upjv"><Icon name={profile.icon} /></span>
                <span className="text-sm font-semibold">{profile.name}<span className="block font-normal text-soft">Master MIAGE</span></span>
            </div>
            <a href="#connexion" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/40 px-3 text-sm font-semibold hover:bg-white/15"><Icon name="exit" size={17} />Se déconnecter</a>
        </header>
        <div className="p-5 sm:p-8">
            <h1 ref={heading} tabIndex={-1} id="titre-espace" className="text-[32px] leading-tight font-bold tracking-tight text-upjv sm:text-[36px]">Administration</h1>
            <p className="mt-2 text-sm leading-6">Gérez les rôles et l’état des comptes de démonstration.</p>
            <section className="mt-6 border-t border-soft pt-5" aria-labelledby="titre-comptes">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h2 id="titre-comptes" className="text-xl font-bold text-upjv">Comptes utilisateurs</h2>
                    <span className="rounded-lg bg-soft px-3 py-2 text-sm font-semibold text-upjv">{activeCount} sur {accounts.length} comptes actifs</span>
                </div>
                <StageTable label="Comptes utilisateurs" headings={['Nom', 'Rôle', 'Statut', 'Dernière connexion', 'Actions']}>
                    {accounts.map((account) => <AccountRow key={account.id} account={account} onRole={() => {
                        setSelectedId(account.id)
                        setRole(account.role)
                        roleDialog.current?.showModal()
                    }} onStatus={() => {
                        setSelectedId(account.id)
                        statusDialog.current?.showModal()
                    }} />)}
                </StageTable>
            </section>
            <p className="mt-5 text-sm leading-6">Les modifications restent dans cet onglet jusqu’à son actualisation. Elles ne changent pas l’accès aux cadres du prototype.</p>
        </div>
        <div role="status" className={toast ? 'fixed right-4 bottom-4 z-20 flex max-w-[calc(100%-32px)] items-center gap-2 rounded-lg bg-upjv px-4 py-3 text-sm font-semibold text-white shadow-lg' : 'sr-only'}>
            {toast && <><Icon name="check" size={18} />{toast.text}</>}
        </div>

        <dialog ref={roleDialog} className={`${dialogClass} max-w-lg`} aria-labelledby="titre-role-compte">
            <h2 id="titre-role-compte" className="text-xl font-bold text-upjv">Affecter un rôle à {selected?.name}</h2>
            <form onSubmit={saveRole} className="mt-5 grid gap-4">
                <Field title="Rôle"><select className={controlClass} value={role} onChange={(event) => setRole(event.target.value as Profile['key'])}>
                    {profiles.map(({ key, name }) => <option key={key} value={key}>{name}</option>)}
                </select></Field>
                <div className="flex flex-wrap justify-end gap-2 border-t border-soft pt-4">
                    <button type="button" className={secondary} onClick={() => roleDialog.current?.close()}>Annuler</button>
                    <button type="submit" className={primary}>Enregistrer</button>
                </div>
            </form>
        </dialog>

        <dialog ref={statusDialog} className={`${dialogClass} max-w-md`} aria-labelledby="titre-statut-compte" aria-describedby="description-statut-compte">
            <h2 id="titre-statut-compte" className="text-xl font-bold text-upjv">{selected?.active ? 'Désactiver ce compte ?' : 'Réactiver ce compte ?'}</h2>
            <p id="description-statut-compte" className="mt-2 text-sm leading-6">{selected?.active ? 'L’utilisateur ne pourra plus se connecter. Ses données sont conservées.' : `${selected?.name ?? ''} retrouvera le statut Actif.`}</p>
            <form onSubmit={toggleStatus} className="mt-5 flex flex-wrap justify-end gap-2 border-t border-soft pt-4">
                <button type="button" className={secondary} onClick={() => statusDialog.current?.close()}>Annuler</button>
                <button type="submit" className={primary}>Confirmer</button>
            </form>
        </dialog>
    </section>
}

const [student, universityTutor, companyTutor] = profiles
const participants = [
    { ...student, person: 'Léa Martin', initials: 'LM', shortRole: 'Étudiant' },
    { ...universityTutor, person: 'Mme Lapujade', initials: 'ML', shortRole: 'Tuteur univ.' },
    { ...companyTutor, person: 'Paul Girard', initials: 'PG', shortRole: 'Tuteur entreprise' },
] as const
type Visit = { company: string; address: string; date: string; modality: string }
type ParticipantKey = (typeof participants)[number]['key']
type TutorParticipant = Exclude<(typeof participants)[number], { key: typeof student.key }>
type VisitProposal = Visit & { proposer: ParticipantKey; approvals: ParticipantKey[] }
type Feasibility = { company: string; address: string; mission: string; tutor: string; contract: string; start: string; end: string; file: File | null }

const sections = [
    { name: 'Visites', icon: 'calendar' },
    { name: 'Synthèses', icon: 'clipboard' },
    { name: 'Communication', icon: 'message' },
] as const
type FollowSection = (typeof sections)[number]['name']
const secondary = 'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border border-upjv px-4 text-sm font-semibold text-upjv hover:bg-soft'
const panelClass = 'rounded-lg border border-soft bg-white'
const controlClass = 'min-h-12 w-full min-w-0 rounded-lg border border-upjv/30 bg-white px-3 py-2 text-sm text-ink hover:border-upjv'
const dialogClass = 'm-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] overflow-y-auto rounded-lg border border-soft bg-white p-6 text-ink backdrop:bg-upjv/50'
const visitGrid = 'mt-5 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.58fr)]'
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
})

function Field({ title, children }: { title: string; children: ReactNode }) {
    return <label className="grid min-w-0 gap-2 text-sm font-semibold">{title}{children}</label>
}

function PanelHeading({ icon, title, description }: { icon: IconName; title: string; description: string }) {
    return <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-soft text-upjv"><Icon name={icon} /></span>
        <div><h3 className="text-base font-bold text-upjv">{title}</h3><p className="mt-1 text-sm leading-5">{description}</p></div>
    </div>
}

function VisitStatus({ visit }: { visit: VisitProposal }) {
    const complete = visit.approvals.length === participants.length
    return <div className={`flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold ${badges[complete ? 'validé' : 'en-attente'].color}`}>
        <Icon name={complete ? 'check' : 'clock'} size={18} />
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
            <span className="mt-1 text-upjv"><Icon name={icon} size={18} /></span><div className="min-w-0 break-words"><dt className="text-sm">{label}</dt><dd className="mt-1 text-sm font-semibold text-upjv">{value}</dd></div>
        </div>)}
    </dl>
}

function ValidationPanel({ visit, onApprove }: { visit: VisitProposal | null; onApprove?: () => void }) {
    const approvals = visit?.approvals ?? []
    return <aside className={`${panelClass} p-5 sm:p-6`} aria-label="Suivi de la validation">
        <PanelHeading icon="shield" title="Suivi de la validation" description="Accord des trois participants" />
        <div className="mt-5 grid gap-3">
            <div role="status" aria-atomic="true">
                {visit ? <><VisitStatus visit={visit} /><p className="mt-3 flex items-center gap-2 text-sm font-semibold text-upjv"><Icon name="calendar" size={16} />{fullDate(visit.date)} · {visit.modality}</p></> : <p className="rounded-lg bg-page px-3 py-3 text-sm">Aucune date proposée pour le moment.</p>}
            </div>
            {onApprove && <button type="button" className={secondary} onClick={onApprove}><Icon name="check" size={17} />Valider la nouvelle date</button>}
            <div className="flex items-center gap-3">
                <progress aria-label="Validations obtenues" max={3} value={approvals.length} className="h-2 w-full overflow-hidden rounded-lg bg-soft [&::-moz-progress-bar]:bg-upjv [&::-webkit-progress-bar]:bg-soft [&::-webkit-progress-value]:bg-upjv" />
                <span className="shrink-0 text-sm font-semibold text-upjv" aria-live="polite">{approvals.length} sur 3</span>
            </div>
        </div>
        <ul className="mt-4 divide-y divide-soft border-t border-soft">
            {participants.map(({ key, person, initials, shortRole, name }) => {
                const approved = approvals.includes(key)
                return <li key={key} className="flex items-center gap-3 py-3">
                    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-soft text-sm font-bold text-upjv">{initials}</span>
                    <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-upjv">{person}</p><p className="text-sm" aria-label={name}>{shortRole}</p></div>
                    {visit && <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${badges[approved ? 'validé' : 'en-attente'].color}`} role="img" aria-label={approved ? 'Validé' : 'En attente'} title={approved ? 'Validé' : 'En attente'}><Icon name={approved ? 'check' : 'clock'} size={16} /></span>}
                </li>
            })}
        </ul>
    </aside>
}

const actionStates = {
    'validé': { label: 'Terminé', icon: 'check', border: 'border-l-[#185B36]' },
    'en-attente': { label: 'En attente', icon: 'clock', border: 'border-l-[#A65D14]' },
    'urgent': { label: 'Urgent', icon: 'alert', border: 'border-l-[#9C232A]' },
} as const
type ActionEntry = { id: string; text: string; date: string; state: keyof typeof actionStates }
const initialActions = (): ActionEntry[] => [
    { id: 'retard-13', text: 'Synthèse semaine 13 non déposée', date: localDate(), state: 'urgent' },
    { id: 'compte-rendu', text: 'Compte rendu de visite à valider – échéance dans 2 jours', date: localDate(), state: 'urgent' },
    { id: 'semaine-12', text: 'Synthèse semaine 12 en attente de validation', date: localDate(-1), state: 'en-attente' },
    { id: 'proposition-exemple', text: 'Date de visite proposée – en attente de validation', date: localDate(-3), state: 'en-attente' },
    { id: 'semaine-11', text: 'Synthèse semaine 11 validée', date: localDate(-6), state: 'validé' },
]

function StatusBadge({ state, children }: { state: keyof typeof badges; children: ReactNode }) {
    return <span className={`inline-block rounded-lg px-2 py-1 text-xs leading-4 font-semibold ${badges[state].color}`}>{children}</span>
}

function ActionHistory({ entries }: { entries: ActionEntry[] }) {
    return <section aria-labelledby="titre-historique" className={`${panelClass} mt-6 p-5 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
                <h2 id="titre-historique" className="text-xl font-bold text-upjv">Historique des actions</h2>
                <p className="mt-1 text-sm">Dernières activités et échéances de votre suivi.</p>
            </div>
            <div aria-label="Légende des statuts" className="flex flex-wrap items-center gap-2">
                {(Object.keys(actionStates) as ActionEntry['state'][]).map((state) => <StatusBadge key={state} state={state}>{actionStates[state].label}</StatusBadge>)}
            </div>
        </div>
        <ul className="mt-5 grid gap-2">
            {entries.map(({ id, text, date, state }) => <li key={id} className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 rounded-lg border border-l-4 border-soft bg-page px-3 py-2 ${actionStates[state].border} sm:grid-cols-[auto_minmax(0,1fr)_auto_auto] sm:gap-x-4`}>
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-soft text-upjv"><Icon name={actionStates[state].icon} size={17} /></span>
                <span className="text-sm font-semibold text-upjv">{text}</span>
                <time dateTime={date} className="col-start-2 text-sm sm:col-auto">{fullDate(date)}</time>
                <span className="col-start-2 sm:col-auto"><StatusBadge state={state}>{actionStates[state].label}</StatusBadge></span>
            </li>)}
        </ul>
    </section>
}

function NotificationMenu({ entries, unread, onRead }: { entries: ActionEntry[]; unread: number; onRead: () => void }) {
    const [open, setOpen] = useState(false)
    const trigger = useRef<HTMLButtonElement>(null)
    const dropdown = useRef<HTMLDivElement>(null)
    const readButton = useRef<HTMLButtonElement>(null)
    useEffect(() => {
        if (!open) return
        readButton.current?.focus()
        const dismiss = (event: PointerEvent) => {
            if (event.target instanceof Node && !trigger.current?.contains(event.target) && !dropdown.current?.contains(event.target)) setOpen(false)
        }
        const escape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
        }
        document.addEventListener('pointerdown', dismiss)
        document.addEventListener('keydown', escape)
        return () => {
            document.removeEventListener('pointerdown', dismiss)
            document.removeEventListener('keydown', escape)
        }
    }, [open])
    return <>
        <button ref={trigger} type="button" className="relative grid size-11 cursor-pointer place-items-center rounded-lg border border-white/40 hover:bg-white/15" onClick={() => setOpen(!open)} aria-controls="notifications-suivi" aria-expanded={open} aria-label={`Notifications : ${unread} non lues`}>
            <Icon name="bell" size={21} />
            <span aria-hidden="true" className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-lg border border-white bg-[#AD2531] px-1 text-xs font-bold leading-[18px] text-white">{unread > 99 ? '99+' : unread}</span>
        </button>
        <div ref={dropdown} hidden={!open} id="notifications-suivi" aria-labelledby="titre-notifications" className="absolute top-full right-4 z-20 mt-2 max-h-[min(65dvh,480px)] w-[calc(100%-32px)] max-w-sm overflow-auto rounded-lg border border-soft bg-white p-4 text-ink shadow-[0_12px_32px_-12px_#002E5A55] sm:right-8">
            <div className="flex flex-wrap items-center justify-between gap-x-2">
                <h2 id="titre-notifications" className="text-base font-bold text-upjv">Notifications</h2>
                <button ref={readButton} type="button" onClick={onRead} className="min-h-11 cursor-pointer rounded-lg text-sm font-semibold text-upjv underline underline-offset-4">Tout marquer comme lu</button>
            </div>
            <ul className="divide-y divide-soft border-t border-soft">
                {entries.slice(0, 5).map(({ id, text, date, state }) => <li key={id} className="flex items-start gap-3 py-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-soft text-upjv"><Icon name={actionStates[state].icon} size={17} /></span>
                    <div><p className="text-sm font-semibold text-upjv">{text}</p><time dateTime={date} className="mt-1 block text-sm">{fullDate(date)}</time></div>
                </li>)}
            </ul>
        </div>
    </>
}

const summaryStates = { 'en-attente': 'En attente', 'validé': 'Validée', 'urgent': 'À corriger' } as const
type Summary = { id: string; title: string; week: number; state: keyof typeof summaryStates; content: string; file?: File | string; comment?: string }
const sampleSummaries: Summary[] = [
    { id: 's12', title: 'Suivi des tests fonctionnels', week: 12, file: 'synthese-semaine-12.pdf', state: 'en-attente', content: 'J’ai vérifié les parcours utilisateurs et consigné les anomalies rencontrées.' },
    { id: 's11', title: 'Atelier de cadrage et premiers écrans', week: 11, file: 'synthese-semaine-11.pdf', state: 'validé', content: 'Les besoins ont été discutés en atelier. Les premiers écrans sont prêts à être relus.' },
    { id: 's10', title: 'Analyse des besoins métier', week: 10, file: 'synthese-semaine-10.pdf', state: 'urgent', content: 'J’ai recensé les demandes des équipes et commencé à les classer.', comment: 'Précisez les livrables attendus et indiquez les objectifs de la semaine suivante.' },
]

const editorActions = [
    { command: 'bold', label: 'Gras', symbol: <strong>G</strong> },
    { command: 'underline', label: 'Souligné', symbol: <span className="underline">S</span> },
    { command: 'insertUnorderedList', label: 'Liste', symbol: <Icon name="list" size={17} /> },
] as const
const richTextClass = 'break-words text-sm leading-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6'

function renderSummaryContent(content: string) {
    const allowed = new Set(['b', 'strong', 'u', 'ul', 'ol', 'li', 'div', 'p', 'br', 'i', 'em'])
    function render(node: Node, index: number): ReactNode {
        if (node.nodeType === Node.TEXT_NODE) return node.textContent
        if (!(node instanceof HTMLElement)) return null
        const tag = node.tagName.toLowerCase()
        const children = Array.from(node.childNodes, render)
        return createElement(allowed.has(tag) ? tag : 'span', { key: index }, ...(tag === 'br' ? [] : children))
    }
    return Array.from(new DOMParser().parseFromString(content, 'text/html').body.childNodes, render)
}

function SummaryAttachment({ file }: { file?: File | string }) {
    if (!(file instanceof File)) return <span>{file ?? 'Aucun fichier'}</span>
    return <button type="button" className="min-h-11 cursor-pointer break-words rounded-lg text-left text-sm text-upjv underline underline-offset-4" onClick={() => {
        const url = URL.createObjectURL(file)
        const link = document.createElement('a')
        link.href = url
        link.download = file.name
        link.click()
        window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    }}>{file.name}</button>
}

function Summaries({ records, onSubmit, dialogClass }: { records: Summary[]; onSubmit: (summary: Summary) => void; dialogClass: string }) {
    const formDialog = useRef<HTMLDialogElement>(null)
    const detailDialog = useRef<HTMLDialogElement>(null)
    const editor = useRef<HTMLDivElement>(null)
    const selection = useRef<Range | null>(null)
    const [detail, setDetail] = useState<Summary | null>(null)
    const [fileName, setFileName] = useState('')
    const [error, setError] = useState(false)
    const [formatting, setFormatting] = useState<string[]>([])

    function saveSelection() {
        const current = window.getSelection()
        if (!current?.rangeCount || !editor.current?.contains(current.getRangeAt(0).commonAncestorContainer)) return
        selection.current = current.getRangeAt(0).cloneRange()
        setFormatting(editorActions.filter(({ command }) => document.queryCommandState(command)).map(({ command }) => command))
    }

    function format(command: string) {
        const current = window.getSelection()
        editor.current?.focus()
        if (current && selection.current && editor.current?.contains(selection.current.commonAncestorContainer)) {
            current.removeAllRanges()
            current.addRange(selection.current)
        }
        document.execCommand(command)
        saveSelection()
    }

    function save(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!editor.current?.textContent?.trim()) { setError(true); editor.current?.focus(); return }
        const data = new FormData(event.currentTarget)
        const file = data.get('piece')
        onSubmit({
            id: crypto.randomUUID(), title: readField(data, 'titre'), week: Number(readField(data, 'semaine')), content: editor.current.innerHTML,
            file: file instanceof File && file.name ? file : undefined, state: 'en-attente',
        })
        formDialog.current?.close()
    }

    return <section className={`${panelClass} p-5 sm:p-6`} aria-labelledby="titre-syntheses">
        <div className="flex flex-wrap items-center justify-between gap-4">
            <div><h2 id="titre-syntheses" className="text-2xl font-bold tracking-tight text-upjv">Synthèses</h2><p className="mt-1 text-sm leading-6">Déposez vos bilans hebdomadaires et consultez les retours de votre tuteur.</p></div>
            <button type="button" className={primary} onClick={() => {
                formDialog.current?.querySelector('form')?.reset()
                if (editor.current) editor.current.textContent = ''
                selection.current = null
                setFileName(''); setFormatting([]); setError(false)
                formDialog.current?.showModal()
            }}><Icon name="upload" size={18} />Déposer la synthèse</button>
        </div>
        <div className="mt-5 overflow-x-auto rounded-lg border border-soft" tabIndex={0} role="region" aria-label="Tableau des synthèses">
            <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-soft text-upjv"><tr>{['Titre', 'Semaine', 'Fichier', 'Statut'].map((label) => <th key={label} scope="col" className="px-3 py-3 font-semibold sm:px-4">{label}</th>)}</tr></thead>
                {records.map((summary) => <tbody key={summary.id} className="border-t border-soft">
                    <tr>
                        <th scope="row" className="min-w-0 px-3 sm:px-4"><button type="button" onClick={() => { setDetail(summary); detailDialog.current?.showModal() }} className="min-h-11 cursor-pointer break-words rounded-lg text-left font-semibold text-upjv hover:underline">{summary.title}</button></th>
                        <td className="px-3 py-3 sm:px-4">Semaine {summary.week}</td>
                        <td className="max-w-56 break-words px-3 sm:px-4"><SummaryAttachment file={summary.file} /></td>
                        <td className="px-3 py-3 sm:px-4"><StatusBadge state={summary.state}>{summaryStates[summary.state]}</StatusBadge></td>
                    </tr>
                    {summary.comment && <tr><td colSpan={4} className="bg-page px-3 py-3 sm:px-4">
                        <p className="flex items-start gap-2 text-sm"><span className="mt-0.5 text-upjv"><Icon name="message" size={17} /></span><span><strong className="text-upjv">Commentaire du tuteur :</strong> {summary.comment}</span></p>
                    </td></tr>}
                </tbody>)}
            </table>
        </div>

        <dialog ref={formDialog} className={`${dialogClass} max-w-2xl`} aria-labelledby="titre-depot-synthese">
            <h2 id="titre-depot-synthese" className="text-xl font-bold text-upjv">Déposer la synthèse</h2>
            <p className="mt-2 text-sm leading-6">Présentez les activités réalisées pendant la semaine choisie.</p>
            <form onSubmit={save} className="mt-5 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.55fr)]">
                    <Field title="Titre de la synthèse"><input className={controlClass} name="titre" maxLength={120} required /></Field>
                    <Field title="Semaine concernée"><select className={controlClass} name="semaine" defaultValue="13" required>{Array.from({ length: 53 }, (_, i) => <option key={i + 1} value={i + 1}>Semaine {i + 1}</option>)}</select></Field>
                </div>
                <div>
                    <p id="libelle-contenu-synthese" className="mb-2 text-sm font-semibold">Contenu de la synthèse</p>
                    <div className="rounded-lg border border-upjv/30">
                        <div role="group" aria-label="Mise en forme" className="flex flex-wrap gap-1 rounded-t-lg border-b border-soft bg-page p-1">
                            {editorActions.map(({ command, label, symbol }) => <button key={command} type="button" title={label} aria-label={label} aria-pressed={formatting.includes(command)} className={`grid size-11 cursor-pointer place-items-center rounded-lg text-sm text-upjv hover:bg-soft ${formatting.includes(command) ? 'bg-soft outline -outline-offset-1 outline-upjv' : ''}`} onMouseDown={(event) => event.preventDefault()} onClick={() => format(command)}>{symbol}</button>)}
                        </div>
                        <div ref={editor} contentEditable role="textbox" aria-multiline="true" aria-required="true" aria-invalid={error} aria-labelledby="libelle-contenu-synthese" aria-describedby={error ? 'erreur-contenu-synthese' : undefined}
                            className={`${richTextClass} min-h-32 rounded-b-lg p-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-upjv`}
                            onMouseUp={saveSelection} onKeyUp={saveSelection} onInput={() => { saveSelection(); setError(false) }}
                            onPaste={(event) => { event.preventDefault(); document.execCommand('insertText', false, event.clipboardData.getData('text/plain')) }}
                            onDrop={(event) => event.preventDefault()} />
                    </div>
                    {error && <p id="erreur-contenu-synthese" role="alert" className="mt-2 text-sm font-semibold">Saisissez le contenu de la synthèse.</p>}
                </div>
                <div>
                    <input type="file" id="piece-synthese" name="piece" className="peer sr-only" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? '')} />
                    <label htmlFor="piece-synthese" className="flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-upjv/40 bg-page px-3 py-2 text-sm font-semibold text-upjv hover:bg-soft peer-focus-visible:outline-2 peer-focus-visible:outline-upjv"><Icon name="clip" size={18} />Joindre un fichier</label>
                    {fileName && <p className="mt-2 break-all text-sm" role="status">{fileName}</p>}
                </div>
                <div className="flex flex-wrap justify-end gap-2 border-t border-soft pt-4">
                    <button type="button" className={secondary} onClick={() => formDialog.current?.close()}>Annuler</button>
                    <button type="submit" className={primary}>Enregistrer</button>
                </div>
            </form>
        </dialog>

        <dialog ref={detailDialog} className={`${dialogClass} max-w-xl`} aria-labelledby="titre-detail-synthese">
            {detail && <>
                <h2 id="titre-detail-synthese" className="break-words text-xl font-bold text-upjv">{detail.title}</h2>
                <p className="mt-2 flex flex-wrap items-center gap-3 text-sm">Semaine {detail.week}<StatusBadge state={detail.state}>{summaryStates[detail.state]}</StatusBadge></p>
                <div className={`${richTextClass} mt-4 rounded-lg bg-page p-4`}>{renderSummaryContent(detail.content)}</div>
                {detail.comment && <p className="mt-4 text-sm"><strong>Commentaire du tuteur :</strong> {detail.comment}</p>}
            </>}
            <form method="dialog" className="mt-5 flex justify-end"><button className={secondary}>Fermer</button></form>
        </dialog>
    </section>
}

function useFollowData() {
    const [sampleVisit] = useState(initialVisit)
    const [visit, setVisit] = useState<VisitProposal | null>(null)
    const [feasibility, setFeasibility] = useState<Feasibility | null>(null)
    const [summaries, setSummaries] = useState(sampleSummaries)
    const [activity, setActivity] = useState(initialActions)
    const [conversations, setConversations] = useState(initialConversations)

    function recordAction(text: string, state: ActionEntry['state'], replace?: string) {
        const entry = { id: `action-${crypto.randomUUID()}`, text, state, date: localDate() }
        setActivity((entries) => [entry, ...entries.filter(({ id }) => id !== replace)])
    }

    function submitSummary(summary: Summary) {
        setSummaries((records) => [summary, ...records])
        recordAction(`Synthèse semaine ${summary.week} en attente de validation`, 'en-attente', `retard-${summary.week}`)
    }

    function reviewSummary(summary: Summary, state: 'validé' | 'urgent', comment?: string) {
        if (state === 'urgent' && !comment?.trim()) return
        setSummaries((records) => records.map((record) => record.id === summary.id ? { ...record, state, comment } : record))
        recordAction(state === 'validé' ? `Synthèse semaine ${summary.week} validée` : `Correction demandée – synthèse semaine ${summary.week}`, state, `semaine-${summary.week}`)
    }

    function proposeVisit(next: Visit, proposer: ParticipantKey) {
        setVisit({ ...next, proposer, approvals: [proposer] })
        const person = participants.find(({ key }) => key === proposer)?.person
        recordAction(proposer === student.key ? 'Date de visite proposée – en attente de validation' : `Nouvelle date de visite proposée par ${person} – ${fullDate(next.date)}`, 'en-attente', 'proposition-exemple')
    }

    function approveVisit(proposal: VisitProposal, actor: ParticipantKey) {
        if (proposal.approvals.includes(actor)) return
        const approvals = [...proposal.approvals, actor]
        setVisit({ ...proposal, approvals })
        const person = participants.find(({ key }) => key === actor)?.person
        recordAction(approvals.length === participants.length
            ? `Visite du ${fullDate(proposal.date)} validée par les trois participants`
            : `${person} a validé la visite du ${fullDate(proposal.date)}`, 'validé',
            approvals.length === participants.length ? 'proposition-exemple' : undefined)
    }

    return { sampleVisit, visit, feasibility, setFeasibility, summaries, activity, recordAction, submitSummary, reviewSummary, proposeVisit, approveVisit, conversations, setConversations }
}

type FollowData = ReturnType<typeof useFollowData>

function FollowShell({ person, role, initials, section, onSection, activity, intro, action, children }: {
    person: string; role: string; initials: string; section: FollowSection; onSection: (section: FollowSection) => void
    activity: ActionEntry[]; intro: string; action?: ReactNode; children: ReactNode
}) {
    const [readIds, setReadIds] = useState<string[]>([])
    const heading = useRef<HTMLHeadingElement>(null)
    const unread = activity.filter(({ id }) => !readIds.includes(id)).length
    useEffect(() => { heading.current?.focus() }, [])

    return <div className="min-h-dvh bg-page text-ink">
        <header className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-3 bg-upjv px-4 py-3 text-white sm:px-8">
            <div className="flex min-w-0 items-center gap-4">
                <div className="flex items-center justify-center gap-4 sm:gap-6">
                    <img
                        src={upjvLogo}
                        alt="Université de Picardie Jules Verne (UPJV)"
                        width={802}
                        height={929}
                        className="h-14 w-auto shrink-0 sm:h-[72px]"
                    />
                    <div aria-hidden="true" className="h-10 w-px shrink-0 bg-soft" />
                    <img
                        src={miageLogo}
                        alt="MIAGE Amiens – Réseau des MIAGE de France"
                        width={1024}
                        height={235}
                        className="h-auto min-w-0 w-40 object-contain sm:w-52"
                    />
                </div>
                <p className="hidden text-sm leading-5 font-semibold sm:block">Suivi des étudiants<br /><span className="font-normal text-soft">Master MIAGE</span></p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <NotificationMenu entries={activity} unread={unread} onRead={() => setReadIds(activity.map(({ id }) => id))} />
                <div className="flex items-center gap-2">
                    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-soft text-sm font-bold text-upjv">{initials}</span>
                    <p className="text-sm leading-5 font-semibold">{person} <span className="font-normal text-soft">– {role}</span></p>
                </div>
                <a href="#connexion" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/40 px-3 text-sm font-semibold hover:bg-white/15"><Icon name="exit" size={17} />Se déconnecter</a>
            </div>
        </header>

        <div className="grid min-h-[calc(100dvh-80px)] lg:grid-cols-[240px_minmax(0,1fr)]">
            <aside className="flex flex-col bg-upjv px-4 pt-3 pb-4 text-white lg:border-t lg:border-white/20 lg:pt-8">
                <p className="mb-3 hidden px-3 text-sm font-semibold text-soft lg:block">Navigation</p>
                <nav aria-label="Navigation de suivi" className="flex flex-wrap gap-2 lg:flex-col">
                    {sections.map(({ name, icon }) => <button key={name} type="button" aria-current={section === name ? 'page' : undefined} onClick={() => onSection(name)}
                        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold ${section === name ? 'bg-soft text-upjv focus-visible:outline-white' : 'text-white hover:bg-white/15'}`}>
                        <Icon name={icon} />{name}{section === name && <span className="ml-auto hidden lg:block"><Icon name="chevron" size={16} /></span>}
                    </button>)}
                </nav>
                <p className="mt-auto hidden border-t border-white/20 px-3 pt-4 text-sm text-soft lg:flex lg:items-center lg:gap-2"><Icon name="shield" size={16} />Mode démonstration</p>
            </aside>

            <main className="mx-auto w-full max-w-[1360px] min-w-0 p-4 sm:p-8 xl:px-10">
                <div className="flex items-center gap-2 text-sm text-ink"><Icon name="graduation" size={17} />Master MIAGE <Icon name="chevron" size={14} /><span className="font-semibold text-upjv">{section}</span></div>
                <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 ref={heading} tabIndex={-1} className="text-[32px] leading-tight font-bold tracking-[-0.035em] text-upjv sm:text-[36px]">{role} – Espace de suivi</h1>
                        <p className="mt-2 text-sm leading-6 sm:text-base">{intro}</p>
                    </div>
                    {action}
                </div>
                <div className="mt-8 border-t border-soft pt-6">{children}</div>
                <ActionHistory entries={activity} />
                <p className="mt-6 text-sm">Données de démonstration · Modifications conservées dans cet onglet jusqu’à son actualisation.</p>
            </main>
        </div>
    </div>
}

const chatPeople = [...participants, { key: 'caracotte', person: 'M. Caracotte', initials: 'MC', name: 'Responsable d’année' }] as const
type ChatPerson = (typeof chatPeople)[number]
type ChatKey = ChatPerson['key']
type Visibility = 'publique' | 'privée'
type ChatMessage = { id: string; author: ChatKey; text: string; at: string }
type Conversation = { id: string; title: string; visibility: Visibility; members: ChatKey[]; avatar?: ChatKey; created: string; messages: ChatMessage[] }
const personFor = (key: ChatKey) => chatPeople.find((person) => person.key === key)!
const conversationIcon = (visibility: Visibility) => visibility === 'publique' ? 'globe' : 'lock'
const chatTime = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' })
const chatDay = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' })
const normalizeName = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('fr')

function initialConversations(): Conversation[] {
    const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString()
    function thread(id: string, title: string, visibility: Visibility, avatar: ChatKey | undefined, lines: [ChatKey, string, number][]): Conversation {
        const messages = lines.map(([author, text, minutes], index) => ({ id: `${id}-${index}`, author, text, at: ago(minutes) }))
        return { id, title, visibility, avatar, members: chatPeople.map(({ key }) => key), created: messages[0].at, messages }
    }
    return [
        thread('visite', 'Organisation de la visite', 'publique', undefined, [
            ['etudiant', 'Bonjour à tous ! J’ai proposé une date pour la prochaine visite. Est-ce que ce créneau vous conviendrait ?', 46],
            ['tuteur-universitaire', 'Bonjour Léa. Merci pour la proposition ! Pourriez-vous nous confirmer le lieu de rendez-vous ?', 40],
            ['etudiant', 'Bien sûr, rendez-vous à l’accueil de l’Atelier Numérique Amiénois, rue des Jacobins.', 35],
            ['tuteur-entreprise', 'Parfait, je vous retrouverai à l’accueil. À bientôt !', 28],
        ]),
        thread('syntheses', 'Synthèses hebdomadaires', 'publique', 'tuteur-universitaire', [
            ['tuteur-universitaire', 'Pensez à joindre vos livrables à la prochaine synthèse.', 115],
            ['etudiant', 'Merci, je les ajouterai à mon prochain dépôt.', 95],
        ]),
        thread('infos', 'Informations Master MIAGE', 'publique', 'caracotte', [
            ['caracotte', 'Le calendrier de suivi de la promotion est à jour. Bonne semaine à tous !', 1500],
        ]),
        thread('bilan', 'Préparation du bilan', 'privée', 'tuteur-entreprise', [
            ['tuteur-entreprise', 'Bonjour, je prépare les points à aborder pour le bilan. Avez-vous des sujets à ajouter ?', 65],
            ['etudiant', 'Oui, j’aimerais faire le point sur les tests et les prochaines étapes.', 59],
        ]),
        thread('dossier', 'Point sur le dossier', 'privée', 'caracotte', [
            ['caracotte', 'Vous pouvez me transmettre vos questions sur le dossier dans cette conversation.', 1700],
        ]),
    ]
}

function ChatAvatar({ person, icon = 'message', compact = false }: { person?: ChatPerson; icon?: IconName; compact?: boolean }) {
    return <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full border border-soft bg-soft text-sm font-bold text-upjv ${compact ? 'size-8' : 'size-10'}`}>
        {person ? person.initials : <Icon name={icon} size={19} />}
    </span>
}

function NewConversation({ actor, onCreate }: { actor: ParticipantKey; onCreate: (title: string, visibility: Visibility, recipients: ChatKey[]) => void }) {
    const dialog = useRef<HTMLDialogElement>(null)
    const [visibility, setVisibility] = useState<Visibility>('publique')
    const [title, setTitle] = useState('')
    const [search, setSearch] = useState('')
    const [recipients, setRecipients] = useState<ChatKey[]>([])
    const matches = chatPeople.filter((person) => person.key !== actor && normalizeName(`${person.person} ${person.name}`).includes(normalizeName(search.trim())))
    const canCreate = visibility === 'publique' ? Boolean(title.trim()) : recipients.length > 0

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!canCreate) return
        onCreate(visibility === 'publique' ? title.trim() : recipients.map((key) => personFor(key).person).join(', '), visibility, recipients)
        dialog.current?.close()
    }

    return <>
        <button type="button" className={`${secondary} w-full`} onClick={() => {
            setVisibility('publique'); setTitle(''); setSearch(''); setRecipients([])
            dialog.current?.showModal()
        }}><Icon name="plus" size={18} />Nouvelle conversation</button>
        <dialog ref={dialog} className={`${dialogClass} max-w-lg`} aria-labelledby="titre-nouvelle-conversation">
            <h3 id="titre-nouvelle-conversation" className="text-xl font-bold text-upjv">Nouvelle conversation</h3>
            <form className="mt-5 grid gap-4" onSubmit={submit}>
                <fieldset className="grid gap-2">
                    <legend className="mb-2 text-sm font-semibold text-upjv">Visibilité</legend>
                    {([
                        ['publique', 'Publique (visible par tous les participants du suivi)'],
                        ['privée', 'Privée'],
                    ] as const).map(([value, label]) => <label key={value} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-soft p-3 text-sm font-semibold text-upjv ${visibility === value ? 'bg-soft' : 'bg-white'}`}>
                        <input type="radio" name="visibilite" value={value} checked={visibility === value} onChange={() => setVisibility(value)} className="size-4 shrink-0 accent-upjv" />
                        <Icon name={conversationIcon(value)} size={17} />{label}
                    </label>)}
                </fieldset>
                {visibility === 'publique' ? <Field title="Nom de la conversation"><input className={controlClass} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Ex. : Suivi de l’alternance" maxLength={80} required /></Field> : <fieldset className="min-w-0">
                    <legend className="mb-2 text-sm font-semibold text-upjv">Choisir les destinataires</legend>
                    {recipients.length > 0 && <ul aria-label="Destinataires sélectionnés" className="mb-2 flex flex-wrap gap-2">
                        {recipients.map((key) => <li key={key}><button type="button" onClick={(event) => {
                            setRecipients((current) => current.filter((item) => item !== key))
                            event.currentTarget.closest('fieldset')?.querySelector('input')?.focus()
                        }} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg bg-soft px-2 text-sm font-semibold text-upjv hover:underline" aria-label={`Retirer ${personFor(key).person}`}>
                            <ChatAvatar person={personFor(key)} compact />{personFor(key).person}<Icon name="close" size={15} />
                        </button></li>)}
                    </ul>}
                    <div className="relative">
                        <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-upjv"><Icon name="search" size={18} /></span>
                        <input className={`${controlClass} pl-10`} type="search" aria-label="Rechercher une personne" placeholder="Rechercher une personne…" value={search} onChange={(event) => setSearch(event.target.value)} />
                    </div>
                    <ul className="mt-2 max-h-48 divide-y divide-soft overflow-y-auto rounded-lg border border-soft" aria-label="Personnes disponibles">
                        {matches.map((person) => <li key={person.key}><label className="flex min-h-12 cursor-pointer items-center gap-3 px-3 py-2 text-sm hover:bg-page">
                            <ChatAvatar person={person} compact /><span className="min-w-0 flex-1"><strong className="block text-upjv">{person.person}</strong>{person.name}</span>
                            <input type="checkbox" className="size-4 shrink-0 accent-upjv" checked={recipients.includes(person.key)} onChange={() => {
                                setRecipients((current) => current.includes(person.key) ? current.filter((key) => key !== person.key) : [...current, person.key])
                            }} />
                        </label></li>)}
                        {!matches.length && <li className="p-3 text-sm">Aucun résultat pour cette recherche.</li>}
                    </ul>
                </fieldset>}
                <div className="flex flex-wrap justify-end gap-2 border-t border-soft pt-4">
                    <button type="button" className={secondary} onClick={() => dialog.current?.close()}>Annuler</button>
                    <button type="submit" className={`${primary} disabled:cursor-not-allowed disabled:bg-soft disabled:text-upjv disabled:no-underline`} disabled={!canCreate}>Créer</button>
                </div>
            </form>
        </dialog>
    </>
}

function FollowCommunication({ data, actor }: { data: FollowData; actor: ParticipantKey }) {
    const [visibility, setVisibility] = useState<Visibility>('publique')
    const [selected, setSelected] = useState<string | null>(null)
    const [drafts, setDrafts] = useState<Record<string, string>>({})
    const log = useRef<HTMLDivElement>(null)
    const recent = (item: Conversation) => item.messages.at(-1)?.at ?? item.created
    const threads = data.conversations.filter((item) => item.visibility === visibility && (visibility === 'publique' || item.members.includes(actor)))
        .sort((a, b) => recent(b).localeCompare(recent(a)))
    const thread = threads.find(({ id }) => id === selected) ?? threads[0]
    const draft = thread ? drafts[thread.id] ?? '' : ''
    const lastMessageId = thread?.messages.at(-1)?.id

    useEffect(() => {
        if (log.current) log.current.scrollTop = log.current.scrollHeight
    }, [thread?.id, lastMessageId])

    function create(title: string, type: Visibility, recipients: ChatKey[]) {
        const id = crypto.randomUUID()
        const next: Conversation = { id, title, visibility: type, members: type === 'privée' ? [actor, ...recipients] : chatPeople.map(({ key }) => key), avatar: type === 'privée' && recipients.length === 1 ? recipients[0] : undefined, created: new Date().toISOString(), messages: [] }
        data.setConversations((current) => [next, ...current])
        setVisibility(type)
        setSelected(id)
    }

    function send(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!thread || !draft.trim()) return
        const message: ChatMessage = { id: crypto.randomUUID(), author: actor, text: draft.trim(), at: new Date().toISOString() }
        data.setConversations((current) => current.map((item) => item.id === thread.id ? { ...item, messages: [...item.messages, message] } : item))
        setDrafts((current) => ({ ...current, [thread.id]: '' }))
    }

    return <section aria-labelledby="titre-communication">
        <h2 id="titre-communication" className="text-2xl font-bold tracking-tight text-upjv">Communication</h2>
        <p className="mt-1 text-sm leading-6">Échangez avec les participants de votre suivi.</p>
        <div className={`${panelClass} mt-4 grid min-w-0 md:h-[520px] md:grid-cols-[minmax(240px,0.8fr)_minmax(0,2fr)]`}>
            <aside aria-label="Conversations" className="flex min-h-0 min-w-0 flex-col border-b border-soft md:border-r md:border-b-0">
                <div className="px-4 pt-4">
                    <h3 className="text-base font-bold text-upjv">Conversations</h3>
                    <div role="group" aria-label="Filtrer les conversations" className="mt-3 grid grid-cols-2 gap-1 rounded-lg bg-page p-1">
                        {(['publique', 'privée'] as const).map((type) => <button key={type} type="button" aria-pressed={visibility === type} onClick={() => { setVisibility(type); setSelected(null) }} className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-2 text-sm font-semibold text-upjv ${visibility === type ? 'bg-soft' : 'hover:bg-white'}`}>
                            <Icon name={conversationIcon(type)} size={16} />{type === 'publique' ? 'Publiques' : 'Privées'}
                        </button>)}
                    </div>
                </div>
                <ul className="mt-2 max-h-60 min-h-0 flex-1 space-y-1 overflow-y-auto px-2 py-2 md:max-h-none">
                    {threads.map((item) => {
                        const latest = item.messages.at(-1)
                        const time = new Date(recent(item))
                        const recentLabel = time.toDateString() === new Date().toDateString() ? chatTime.format(time) : chatDay.format(time)
                        return <li key={item.id}><button type="button" aria-current={thread?.id === item.id ? 'true' : undefined} onClick={() => setSelected(item.id)} className={`grid min-h-16 w-full min-w-0 cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-center gap-2 rounded-lg px-2 py-2 text-left hover:bg-page focus-visible:-outline-offset-2 ${thread?.id === item.id ? 'bg-soft hover:bg-soft' : ''}`}>
                            <ChatAvatar icon={conversationIcon(item.visibility)} person={item.avatar ? personFor(item.avatar) : undefined} />
                            <span className="min-w-0">
                                <span className="flex min-w-0 items-center gap-1 text-sm font-semibold text-upjv"><Icon name={conversationIcon(item.visibility)} size={14} /><span className="truncate" title={item.title}>{item.title}</span></span>
                                <span className="mt-1 flex min-w-0 items-center justify-between gap-2 text-sm"><span className="truncate">{latest ? latest.text : 'Aucun message'}</span><time className="shrink-0" dateTime={recent(item)}>{recentLabel}</time></span>
                            </span>
                        </button></li>
                    })}
                    {!threads.length && <li className="px-3 py-4 text-sm">Aucune conversation dans cette catégorie.</li>}
                </ul>
                <div className="border-t border-soft p-4"><NewConversation actor={actor} onCreate={create} /></div>
            </aside>

            {thread ? <div className="flex min-h-[440px] min-w-0 flex-col md:min-h-0">
                <header className="flex items-center gap-3 border-b border-soft px-4 py-3 sm:px-5">
                    <ChatAvatar icon={conversationIcon(thread.visibility)} person={thread.avatar ? personFor(thread.avatar) : undefined} />
                    <div className="min-w-0">
                        <h3 className="break-words text-base font-bold text-upjv">{thread.title}</h3>
                        <p className="mt-1 flex items-start gap-2 text-sm"><Icon name={conversationIcon(thread.visibility)} size={16} /><span>{thread.visibility === 'publique' ? 'Publique · Tous les participants du suivi' : `Privée · ${thread.members.length} participants`}</span></p>
                    </div>
                </header>
                <div ref={log} role="log" aria-label={`Messages : ${thread.title}`} tabIndex={0} className="min-h-0 max-h-96 flex-1 space-y-3 overflow-y-auto p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-upjv sm:px-5 md:max-h-none">
                    {thread.messages.length > 0 && <p className="text-center text-sm font-medium">{chatDay.format(new Date(thread.messages[0].at))}</p>}
                    {thread.messages.map((message) => {
                        const author = personFor(message.author)
                        const own = message.author === actor
                        return <div key={message.id} className={`flex items-end gap-2 ${own ? 'justify-end' : ''}`}>
                            {!own && <ChatAvatar person={author} compact />}
                            <div className={`min-w-0 max-w-[86%] sm:max-w-[80%] ${own ? 'text-right' : ''}`}>
                                <p className="mb-1 text-sm"><span className="font-semibold text-upjv">{own ? 'Vous' : author.person}</span><span aria-hidden="true"> · </span><time dateTime={message.at}>{chatTime.format(new Date(message.at))}</time></p>
                                <p className={`inline-block rounded-lg px-3 py-2 text-left text-sm leading-6 break-words whitespace-pre-wrap ${own ? 'bg-upjv text-white' : 'bg-soft text-ink'}`}>{message.text}</p>
                            </div>
                        </div>
                    })}
                    {!thread.messages.length && <p className="py-8 text-center text-sm">Aucun message. Lancez la discussion en envoyant le premier.</p>}
                </div>
                <form onSubmit={send} className="flex items-center gap-2 border-t border-soft p-3 sm:px-5">
                    <input className={`${controlClass} flex-1 bg-page`} value={draft} onChange={(event) => setDrafts((current) => ({ ...current, [thread.id]: event.target.value }))} maxLength={2000} placeholder="Écrire un message…" aria-label="Écrire un message…" />
                    <button type="submit" aria-label="Envoyer le message" disabled={!draft.trim()} className={`${primary} shrink-0 disabled:cursor-not-allowed disabled:bg-soft disabled:text-upjv disabled:no-underline`}><Icon name="send" size={18} /><span className="hidden sm:inline">Envoyer</span></button>
                </form>
            </div> : <div className="grid min-h-52 place-items-center p-5 text-center text-sm">Créez une conversation pour commencer à échanger.</div>}
        </div>
    </section>
}

function FollowWorkspace({ data }: { data: FollowData }) {
    const { visit, sampleVisit, feasibility, summaries, activity, proposeVisit, approveVisit, submitSummary, setFeasibility, recordAction } = data
    const draft = visit ?? sampleVisit
    const [section, setSection] = useState<FollowSection>('Visites')
    const [fileName, setFileName] = useState('')
    const [startDate, setStartDate] = useState('')
    const submission = useRef<HTMLDialogElement>(null)

    function proposeFromForm(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const form = new FormData(event.currentTarget)
        proposeVisit({ company: readField(form, 'entreprise'), address: readField(form, 'adresse'), date: readField(form, 'date'), modality: readField(form, 'modalite') }, student.key)
    }

    function submitFeasibility(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const form = new FormData(event.currentTarget)
        const file = form.get('fichier')
        setFeasibility({
            company: readField(form, 'entreprise'), address: readField(form, 'adresse'), mission: readField(form, 'mission'),
            tutor: readField(form, 'tuteur'), contract: readField(form, 'contrat'), start: readField(form, 'debut'),
            end: readField(form, 'fin'), file: file instanceof File && file.name ? file : null,
        })
        recordAction('Fiche de faisabilité déposée', 'validé')
        submission.current?.close()
    }

    return <>
        <FollowShell person="Léa Martin" role="Étudiant" initials="LM" section={section} onSection={setSection} activity={activity}
            intro="Coordonnez le suivi des stages et de l’alternance."
            action={<button type="button" onClick={() => {
                setFileName('')
                setStartDate(feasibility?.start ?? '')
                submission.current?.showModal()
            }} className={secondary}><Icon name="upload" size={18} />Déposer la fiche de faisabilité</button>}>
            {section === 'Visites' && <>
                <h2 className="text-2xl font-bold tracking-tight text-upjv">Gérer la visite</h2>
                <p className="mt-1 text-sm leading-6">Planifiez la visite et suivez la validation de chaque participant.</p>
                <div className={visitGrid}>
                    <section className={`${panelClass} p-5 sm:p-6`}>
                        <PanelHeading icon="calendar" title="Proposer une date de visite" description="Renseignez le lieu, la date et la modalité de la visite." />
                        <form className="mt-5 grid gap-4" onSubmit={proposeFromForm}>
                            <Field title="Nom de l’entreprise"><input className={controlClass} name="entreprise" required defaultValue={draft.company} /></Field>
                            <Field title="Adresse réelle du lieu de la visite"><input className={controlClass} name="adresse" required defaultValue={draft.address} /></Field>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <Field title="Date de visite"><input className={controlClass} type="date" name="date" min={localDate()} required defaultValue={draft.date} /></Field>
                                <Field title="Modalité"><select className={controlClass} name="modalite" defaultValue={draft.modality}><option>Présentiel</option><option>À distance</option></select></Field>
                            </div>
                            <div className="mt-1 flex flex-wrap items-center justify-end gap-3 border-t border-soft pt-4">
                                <button type="submit" className={primary}>Proposer cette date <Icon name="arrow" size={18} /></button>
                            </div>
                        </form>
                    </section>
                    <ValidationPanel visit={visit} onApprove={visit && !visit.approvals.includes(student.key) ? () => approveVisit(visit, student.key) : undefined} />
                </div>
                {feasibility && <p role="status" className="mt-4 break-words text-sm font-semibold text-upjv">Fiche de faisabilité déposée{feasibility.file ? ` : ${feasibility.file.name}` : '.'}</p>}
            </>}

            {section === 'Synthèses' && <>
                <Summaries records={summaries} onSubmit={submitSummary} dialogClass={dialogClass} />
                <details className={`${panelClass} mt-4 px-5 sm:px-6`}>
                    <summary className="min-h-12 cursor-pointer py-3 text-sm font-semibold text-upjv">Récapitulatif de la visite et de la fiche de faisabilité</summary>
                    <div className="pb-5">
                        {visit ? <div className="mt-5 grid gap-4"><VisitStatus visit={visit} /><VisitDetails visit={visit} /></div> : <p className="mt-3 text-sm">Aucune date de visite n’a été proposée.</p>}
                        <h3 className="mt-6 text-base font-bold text-upjv">Fiche de faisabilité</h3>
                        {feasibility ? <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                            {[
                                ['Entreprise', feasibility.company], ['Adresse', feasibility.address], ['Mission', feasibility.mission], ['Tuteur entreprise', feasibility.tutor],
                                ['Type de contrat', feasibility.contract], ['Période', `Du ${fullDate(feasibility.start)} au ${fullDate(feasibility.end)}`],
                                ['Fichier', feasibility.file?.name ?? 'Aucun fichier joint'],
                            ].map(([label, value]) => <div className="min-w-0 break-words rounded-lg bg-page p-3" key={label}><dt className="font-semibold text-upjv">{label}</dt><dd className="mt-1 whitespace-pre-line">{value}</dd></div>)}
                        </dl> : <p className="mt-2 text-sm">Aucune fiche de faisabilité n’a été déposée.</p>}
                    </div>
                </details>
            </>}

            {section === 'Communication' && <FollowCommunication data={data} actor={student.key} />}
        </FollowShell>

        <dialog ref={submission} className={`${dialogClass} max-w-2xl`} aria-labelledby="titre-faisabilite" onClose={() => submission.current?.querySelector('form')?.reset()}>
            <h2 id="titre-faisabilite" className="text-xl font-bold text-upjv">Déposer la fiche de faisabilité</h2>
            <p className="mt-3 text-sm leading-6">Renseignez les informations sur la mission et joignez votre fiche.</p>
            <form onSubmit={submitFeasibility} className="mt-4 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                    <Field title="Entreprise"><input className={controlClass} name="entreprise" defaultValue={feasibility?.company ?? draft.company} required /></Field>
                    <Field title="Adresse"><input className={controlClass} name="adresse" defaultValue={feasibility?.address ?? draft.address} required /></Field>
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
                    <input type="file" id="fichier-faisabilite" name="fichier" accept=".pdf,.doc,.docx" className="peer sr-only" required onChange={(event) => setFileName(event.target.files?.[0]?.name ?? '')} />
                    <label htmlFor="fichier-faisabilite" className="flex min-h-12 cursor-pointer items-center gap-2 break-all rounded-lg border border-dashed border-upjv/40 bg-page px-3 py-2 text-sm font-semibold text-upjv hover:bg-soft peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-upjv"><Icon name="upload" size={18} />{fileName || 'Choisir un fichier (PDF, DOC ou DOCX)'}</label>
                </div>
                <div className="mt-1 flex flex-wrap justify-end gap-2 border-t border-soft pt-4">
                    <button type="button" className={secondary} onClick={() => submission.current?.close()}>Annuler</button>
                    <button type="submit" className={primary}>Déposer</button>
                </div>
            </form>
        </dialog>
    </>
}

function TutorVisit({ data, tutor }: { data: FollowData; tutor: TutorParticipant }) {
    const { sampleVisit, visit, approveVisit, proposeVisit } = data
    const proposal: VisitProposal = visit ?? { ...sampleVisit, proposer: student.key, approvals: [student.key] }
    const hasApproved = proposal.approvals.includes(tutor.key)
    const proposerName = participants.find(({ key }) => key === proposal.proposer)?.person
    const otherTutorRole = tutor.key === universityTutor.key ? 'le tuteur entreprise' : 'le tuteur universitaire'
    const dateDialog = useRef<HTMLDialogElement>(null)
    const [date, setDate] = useState('')
    const [dateError, setDateError] = useState(false)

    function submitDate(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (date === proposal.date) {
            setDateError(true)
            return
        }
        proposeVisit({ company: proposal.company, address: proposal.address, modality: proposal.modality, date }, tutor.key)
        dateDialog.current?.close()
    }

    return <>
        <h2 className="text-2xl font-bold tracking-tight text-upjv">Gérer la visite</h2>
        <p className="mt-1 text-sm leading-6">Consultez la proposition et suivez l’accord des trois participants.</p>
        <div className={visitGrid}>
            <section className={`${panelClass} p-5 sm:p-6`}>
                <PanelHeading icon="calendar" title="Proposition de visite" description={`Date proposée par ${proposerName}.`} />
                <div className="mt-5"><VisitDetails visit={proposal} /></div>
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-soft pt-4">
                    {hasApproved
                        ? <div role="status" className={`flex min-h-12 items-center gap-2 rounded-lg px-3 text-sm font-semibold ${badges.validé.color}`}><Icon name="check" size={18} />{proposal.proposer === tutor.key ? 'Vous avez proposé cette date' : 'Vous avez validé cette date'}</div>
                        : <button type="button" className={primary} onClick={() => approveVisit(proposal, tutor.key)}><Icon name="check" size={18} />Valider</button>}
                    <button type="button" className={secondary} onClick={() => { setDate(''); setDateError(false); dateDialog.current?.showModal() }}><Icon name="calendar" size={18} />Proposer une autre date</button>
                </div>
            </section>
            <ValidationPanel visit={proposal} />
        </div>
        <dialog ref={dateDialog} className={`${dialogClass} max-w-md`} aria-labelledby="titre-alternative">
            <h2 id="titre-alternative" className="text-xl font-bold text-upjv">Proposer une autre date</h2>
            <p className="mt-2 text-sm leading-6">L’étudiante et {otherTutorRole} devront valider la nouvelle date.</p>
            <form onSubmit={submitDate} className="mt-5 grid gap-4">
                <Field title="Nouvelle date de visite"><input type="date" value={date} onChange={(event) => { setDate(event.target.value); setDateError(false) }} min={localDate()} required className={controlClass} aria-invalid={dateError} aria-describedby={dateError ? 'erreur-alternative' : undefined} /></Field>
                {dateError && <p id="erreur-alternative" role="alert" className="text-sm font-semibold">Choisissez une date différente de la proposition actuelle.</p>}
                <div className="flex flex-wrap justify-end gap-2 border-t border-soft pt-4">
                    <button type="button" className={secondary} onClick={() => dateDialog.current?.close()}>Annuler</button>
                    <button type="submit" className={primary}>Proposer cette date</button>
                </div>
            </form>
        </dialog>
    </>
}

function TutorSummaries({ data }: { data: FollowData }) {
    const [target, setTarget] = useState<Summary | null>(null)
    const [comment, setComment] = useState('')
    const [interacted, setInteracted] = useState(false)
    const [feedback, setFeedback] = useState('')
    const correction = useRef<HTMLDialogElement>(null)
    const commentInput = useRef<HTMLTextAreaElement>(null)
    const valid = Boolean(comment.trim())
    const showError = interacted && !valid

    function openCorrection(summary: Summary) {
        setTarget(summary)
        setComment(summary.comment ?? '')
        setInteracted(false)
        correction.current?.showModal()
    }

    function submitCorrection(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!target || !valid) {
            setInteracted(true)
            commentInput.current?.focus()
            return
        }
        data.reviewSummary(target, 'urgent', comment.trim())
        setFeedback(`Correction de la synthèse de la semaine ${target.week} transmise à Léa Martin dans la démonstration.`)
        correction.current?.close()
    }

    return <section aria-labelledby="titre-syntheses-tuteur">
        <h2 id="titre-syntheses-tuteur" className="text-2xl font-bold tracking-tight text-upjv">Synthèses</h2>
        <p className="mt-1 text-sm leading-6">Consultez les bilans de l’étudiante et transmettez vos retours.</p>
        <div role="status" className={feedback ? 'mt-4 rounded-lg bg-soft px-4 py-3 text-sm font-semibold text-upjv' : 'sr-only'}>{feedback}</div>
        <ul className="mt-5 grid gap-3">
            {data.summaries.map((summary) => <li key={summary.id} className={`${panelClass} p-4 sm:p-5`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-[1_1_300px] items-start gap-3">
                        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-soft text-sm font-bold text-upjv">LM</span>
                        <div className="min-w-0">
                            <p className="text-sm">Léa Martin · Semaine {summary.week}</p>
                            <h3 className="mt-1 break-words text-base font-bold text-upjv">{summary.title}</h3>
                            <p className="mt-1 flex min-w-0 items-center gap-2 break-all text-sm"><Icon name="clip" size={16} /><SummaryAttachment file={summary.file} /></p>
                        </div>
                    </div>
                    <StatusBadge state={summary.state}>{summaryStates[summary.state]}</StatusBadge>
                </div>
                <div className="mt-3 flex flex-wrap items-start justify-between gap-3 border-t border-soft pt-3">
                    <details className="min-w-0 flex-[1_1_220px]">
                        <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-upjv">Lire la synthèse</summary>
                        <div className={`${richTextClass} rounded-lg bg-page p-3`}>{renderSummaryContent(summary.content)}</div>
                    </details>
                    {summary.state !== 'validé' && <div className="flex flex-wrap gap-2">
                        {summary.state === 'en-attente' && <button type="button" className={primary} onClick={() => { data.reviewSummary(summary, 'validé'); setFeedback(`Synthèse de la semaine ${summary.week} validée.`) }}><Icon name="check" size={17} />Valider</button>}
                        <button type="button" className={secondary} onClick={() => openCorrection(summary)}>Corriger</button>
                    </div>}
                </div>
                {summary.comment && <p className="mt-3 break-words rounded-lg bg-page px-3 py-2 text-sm"><strong className="text-upjv">Commentaire du tuteur :</strong> {summary.comment}</p>}
            </li>)}
        </ul>
        <dialog ref={correction} className={`${dialogClass} max-w-xl`} aria-labelledby="titre-correction">
            <h2 id="titre-correction" className="text-xl font-bold text-upjv">Corriger la synthèse</h2>
            {target && <p className="mt-2 break-words text-sm">{target.title} · Semaine {target.week}</p>}
            <form onSubmit={submitCorrection} noValidate className="mt-5 grid gap-4">
                <div>
                    <Field title="Précisez ce qui doit être corrigé"><textarea ref={commentInput} rows={5} value={comment} onBlur={() => setInteracted(true)} onChange={(event) => { setComment(event.target.value); setInteracted(true) }} required className={controlClass} aria-invalid={showError} aria-describedby="commentaire-obligatoire" /></Field>
                    <p id="commentaire-obligatoire" role={showError ? 'alert' : undefined} className={`mt-2 text-sm ${showError ? 'font-bold' : ''}`}>Le commentaire est obligatoire</p>
                </div>
                <div className="flex flex-wrap justify-end gap-2 border-t border-soft pt-4">
                    <button type="button" className={secondary} onClick={() => correction.current?.close()}>Annuler</button>
                    <button type="submit" disabled={!valid} className={`${primary} disabled:cursor-not-allowed disabled:bg-soft disabled:text-upjv disabled:no-underline`}>Envoyer la correction</button>
                </div>
            </form>
        </dialog>
    </section>
}

function TutorWorkspace({ data, tutor }: { data: FollowData; tutor: TutorParticipant }) {
    const [section, setSection] = useState<FollowSection>('Visites')
    return <FollowShell person={tutor.person} role={tutor.name} initials={tutor.initials} section={section} onSection={setSection} activity={data.activity}
        intro="Suivez les visites et évaluez les synthèses de votre étudiante.">
        {section === 'Visites' && <TutorVisit data={data} tutor={tutor} />}
        {section === 'Synthèses' && <TutorSummaries data={data} />}
        {section === 'Communication' && <FollowCommunication data={data} actor={tutor.key} />}
    </FollowShell>
}

const stageSections = [
    { title: 'Tableau de bord', icon: 'dashboard', intro: 'Suivez la situation de la promotion et repérez les dossiers à traiter.' },
    { title: 'Gestion des étudiants', icon: 'graduation', intro: 'Consultez les dossiers, les contrats et les affectations de la promotion.' },
    { title: 'Gestion des tuteurs', icon: 'users', intro: 'Répartissez le suivi des étudiants entre les tuteurs universitaires.' },
] as const
type StageSection = (typeof stageSections)[number]['title']
const stageTutors = [
    { id: 'lapujade', name: 'Mme Lapujade', initials: 'ML' },
    { id: 'caracotte', name: 'M. Caracotte', initials: 'MC' },
    { id: 'garnier', name: 'Mme Garnier', initials: 'MG' },
    { id: 'leclerc', name: 'M. Leclerc', initials: 'ML' },
] as const
const placement = {
    'en-entreprise': { label: 'En entreprise', color: 'validé' },
    'en-attente': { label: 'Convention en attente', color: 'en-attente' },
    'en-recherche': { label: 'En recherche', color: 'urgent' },
} as const
type StageStudent = {
    id: string; name: string; year: 'M1' | 'M2'; company: string; contract: string;
    state: keyof typeof placement; tutor: string; history: { text: string; date: string }[]
}
const stageSeeds = (): StageStudent[] => {
    const records: Omit<StageStudent, 'history'>[] = [
        { id: 'lea', name: 'Léa Martin', year: 'M1', company: 'Atelier Numérique Amiénois', contract: 'Stage', state: 'en-entreprise', tutor: 'lapujade' },
        { id: 'yanis', name: 'Yanis Bernard', year: 'M1', company: '', contract: '', state: 'en-recherche', tutor: '' },
        { id: 'lina', name: 'Lina Lefèvre', year: 'M2', company: 'Solutions Picardes', contract: 'Alternance', state: 'en-attente', tutor: 'caracotte' },
        { id: 'camille', name: 'Camille Moreau', year: 'M2', company: 'Horizon Données', contract: 'Alternance', state: 'en-entreprise', tutor: 'lapujade' },
        { id: 'ines', name: 'Inès Robert', year: 'M1', company: '', contract: '', state: 'en-recherche', tutor: 'garnier' },
        { id: 'adam', name: 'Adam Dubois', year: 'M2', company: 'Coopérative du Numérique', contract: 'Stage alterné', state: 'en-entreprise', tutor: '' },
        { id: 'nora', name: 'Nora Petit', year: 'M1', company: 'Studio des Hortillonnages', contract: 'Stage', state: 'en-entreprise', tutor: 'garnier' },
        { id: 'hugo', name: 'Hugo Laurent', year: 'M2', company: '', contract: '', state: 'en-recherche', tutor: 'caracotte' },
    ]
    return records.map((record, index) => ({ ...record, history: [{ text: `Dossier ajouté à la promotion ${record.year}.`, date: localDate(-26 - index) }] }))
}
const stageTutorName = (id: string) => stageTutors.find((tutor) => tutor.id === id)?.name ?? 'Non affecté'
const nameInitials = (name: string) => name.split(' ').map((part) => part[0]).slice(0, 2).join('')
const tableCell = 'px-4 py-3 text-sm'

function StageTable({ headings, label, children }: { headings: string[]; label: string; children: ReactNode }) {
    return <div className="overflow-x-auto rounded-lg border border-soft" role="region" aria-label={label} tabIndex={0}>
        <table className="w-full min-w-[640px] border-collapse text-left">
            <thead className="bg-soft text-upjv"><tr>{headings.map((title) => <th key={title} className={`${tableCell} font-semibold`} scope="col">{title}</th>)}</tr></thead>
            <tbody className="divide-y divide-soft">{children}</tbody>
        </table>
    </div>
}

function StageDashboard({ records, onFilter, onStudent }: {
    records: StageStudent[]; onFilter: (year: string, state: string, onlyUnassigned?: boolean) => void; onStudent: (record: StageStudent) => void
}) {
    const metrics = [
        { label: 'Étudiants M1', icon: 'graduation', count: records.filter(({ year }) => year === 'M1').length, select: () => onFilter('M1', '') },
        { label: 'Étudiants M2', icon: 'book', count: records.filter(({ year }) => year === 'M2').length, select: () => onFilter('M2', '') },
        { label: 'En recherche d’entreprise', icon: 'briefcase', count: records.filter(({ state }) => state === 'en-recherche').length, select: () => onFilter('', 'en-recherche') },
        { label: 'Sans tuteur', icon: 'users', count: records.filter(({ tutor }) => !tutor).length, select: () => onFilter('', '', true) },
    ] as const
    const alerts = records.flatMap((record) => {
        const issues = []
        if (record.state === 'en-recherche') issues.push({ label: 'Recherche d’entreprise', description: 'Aucune entreprise renseignée', badge: 'Urgent', state: 'urgent' } as const)
        if (!record.tutor) issues.push({ label: 'Tuteur à affecter', description: 'Aucun tuteur universitaire désigné', badge: 'En attente', state: 'en-attente' } as const)
        if (record.state === 'en-attente') issues.push({ label: 'Convention en attente', description: record.company, badge: 'En attente', state: 'en-attente' } as const)
        return issues.map((issue) => ({ ...issue, record }))
    }).sort((a, b) => Number(b.state === 'urgent') - Number(a.state === 'urgent'))
    return <>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map(({ label, icon, count, select }) => <button key={label} type="button" onClick={select} className={`${panelClass} flex min-h-36 cursor-pointer flex-col items-start gap-2 p-4 text-left hover:border-upjv sm:p-5`}>
                <span className="flex w-full items-center justify-between text-upjv"><span className="grid size-10 place-items-center rounded-lg bg-soft"><Icon name={icon} /></span><Icon name="arrow" size={17} /></span>
                <span className="text-[32px] leading-none font-bold tabular-nums text-upjv">{count}</span>
                <span className="text-sm font-semibold">{label}</span>
            </button>)}
        </div>
        <section className={`${panelClass} mt-6 p-4 sm:p-6`} aria-label="Alertes de la promotion">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <PanelHeading icon="bell" title="Alertes de la promotion" description="Dossiers nécessitant votre attention." />
                <span className="rounded-lg bg-soft px-3 py-2 text-sm font-semibold text-upjv">{alerts.length} {alerts.length === 1 ? 'alerte' : 'alertes'}</span>
            </div>
            {alerts.length ? <ul className="mt-4 divide-y divide-soft border-t border-soft">
                {alerts.map((alert) => <li key={`${alert.record.id}-${alert.label}`}><button type="button" onClick={() => onStudent(alert.record)} className="flex min-h-14 w-full cursor-pointer flex-wrap items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-page">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-soft text-upjv"><Icon name={alert.state === 'urgent' ? 'alert' : 'clock'} size={17} /></span>
                    <span className="min-w-36 flex-1 text-sm"><strong className="block text-upjv">{alert.label} · {alert.record.name}</strong><span>{alert.record.year} · {alert.description}</span></span>
                    <StatusBadge state={alert.state}>{alert.badge}</StatusBadge><span className="text-upjv"><Icon name="chevron" size={16} /></span>
                </button></li>)}
            </ul> : <p className="mt-4 rounded-lg bg-page p-4 text-sm">Aucune alerte pour la promotion.</p>}
        </section>
    </>
}

function StagesWorkspace({ records, setRecords }: { records: StageStudent[]; setRecords: (update: (current: StageStudent[]) => StageStudent[]) => void }) {
    const [section, setSection] = useState<StageSection>('Tableau de bord')
    const [search, setSearch] = useState('')
    const [year, setYear] = useState('')
    const [state, setState] = useState('')
    const [unassigned, setUnassigned] = useState(false)
    const [selectedId, setSelectedId] = useState('')
    const [showHistory, setShowHistory] = useState(false)
    const [assignment, setAssignment] = useState<{ mode: 'assigner' | 'changer'; student: string; tutor: string }>({ mode: 'assigner', student: '', tutor: '' })
    const [message, setMessage] = useState('')
    const [toast, setToast] = useState('')
    const heading = useRef<HTMLHeadingElement>(null)
    const drawer = useRef<HTMLDialogElement>(null)
    const drawerClose = useRef<HTMLButtonElement>(null)
    const removal = useRef<HTMLDialogElement>(null)
    const compose = useRef<HTMLDialogElement>(null)
    const assign = useRef<HTMLDialogElement>(null)
    const drawerTabs = useRef<(HTMLButtonElement | null)[]>([])
    const currentSection = stageSections.find(({ title }) => title === section)!
    const selected = records.find(({ id }) => id === selectedId)
    const shown = records.filter((record) => (!year || record.year === year) && (!state || record.state === state) && (!unassigned || !record.tutor)
        && normalizeName(`${record.name} ${record.company} ${stageTutorName(record.tutor)}`).includes(normalizeName(search.trim())))
    const assignable = records.filter((record) => assignment.mode === 'assigner' ? !record.tutor : Boolean(record.tutor))
    const currentTutor = assignable.find(({ id }) => id === assignment.student)?.tutor

    useEffect(() => { heading.current?.focus() }, [])
    useEffect(() => { if (drawer.current?.open) drawerClose.current?.focus() }, [selectedId])
    useEffect(() => {
        if (!toast) return
        const timer = window.setTimeout(() => setToast(''), 4500)
        return () => window.clearTimeout(timer)
    }, [toast])

    function openStudent(record: StageStudent) {
        setSelectedId(record.id)
        setShowHistory(false)
        drawer.current?.showModal()
    }

    function updateStudent(id: string, fields: Partial<StageStudent>, text: string) {
        setRecords((current) => current.map((record) => record.id === id ? { ...record, ...fields, history: [{ text, date: localDate() }, ...record.history] } : record))
    }

    function openAssignment(mode: 'assigner' | 'changer', student = '') {
        setAssignment({ mode, student, tutor: '' })
        assign.current?.showModal()
    }

    function confirmAssignment(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!assignment.student || !assignment.tutor || currentTutor === assignment.tutor) return
        updateStudent(assignment.student, { tutor: assignment.tutor }, `Affectation à ${stageTutorName(assignment.tutor)}.`)
        assign.current?.close()
        setToast('Affectation enregistrée')
    }

    function exportPromotion() {
        const cell = (value: string) => `"${value.replaceAll('"', '""')}"`
        const rows = [
            ['Étudiant', 'Année', 'Entreprise', 'Contrat', 'Statut', 'Tuteur universitaire'],
            ...records.map((record) => [record.name, record.year, record.company, record.contract, placement[record.state].label, stageTutorName(record.tutor)]),
        ]
        const url = URL.createObjectURL(new Blob(['\uFEFF', rows.map((row) => row.map(cell).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }))
        const link = document.createElement('a')
        link.href = url
        link.download = 'mon-master-promotion.csv'
        link.click()
        window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    }

    return <div className="min-h-dvh bg-page text-ink">
        <header className="flex flex-wrap items-center justify-between gap-4 bg-upjv px-4 py-3 text-white sm:px-8">
            <div className="flex items-center gap-4">
                <div className="flex items-center justify-center gap-4 sm:gap-6">
                    <img
                        src={upjvLogo}
                        alt="Université de Picardie Jules Verne (UPJV)"
                        width={802}
                        height={929}
                        className="h-14 w-auto shrink-0 sm:h-[72px]"
                    />
                    <div aria-hidden="true" className="h-10 w-px shrink-0 bg-soft" />
                    <img
                        src={miageLogo}
                        alt="MIAGE Amiens – Réseau des MIAGE de France"
                        width={1024}
                        height={235}
                        className="h-auto min-w-0 w-40 object-contain sm:w-52"
                    />
                </div>
                <p className="hidden text-sm leading-5 font-semibold sm:block">Suivi des étudiants<br /><span className="font-normal text-soft">Master MIAGE</span></p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-soft text-sm font-bold text-upjv">MB</span>
                <p className="text-sm leading-5 font-semibold">Mme Barry <span className="font-normal text-soft">– Responsable des stages et de l’alternance</span></p>
                <a href="#connexion" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/40 px-3 text-sm font-semibold hover:bg-white/15"><Icon name="exit" size={17} />Se déconnecter</a>
            </div>
        </header>
        <div className="grid min-h-[calc(100dvh-80px)] lg:grid-cols-[240px_minmax(0,1fr)]">
            <aside className="flex flex-col bg-upjv p-4 text-white lg:border-t lg:border-white/20 lg:pt-8">
                <p className="mb-3 hidden px-3 text-sm font-semibold text-soft lg:block">Navigation</p>
                <nav aria-label="Navigation de gestion" className="flex flex-wrap gap-2 lg:flex-col">
                    {stageSections.map(({ title, icon }) => <button key={title} type="button" aria-current={section === title ? 'page' : undefined} onClick={() => setSection(title)}
                        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold ${section === title ? 'bg-soft text-upjv focus-visible:outline-white' : 'text-white hover:bg-white/15'}`}>
                        <Icon name={icon} />{title}{section === title && <span className="ml-auto hidden lg:block"><Icon name="chevron" size={16} /></span>}
                    </button>)}
                </nav>
                <p className="mt-auto hidden items-center gap-2 border-t border-white/20 px-3 pt-4 text-sm text-soft lg:flex"><Icon name="shield" size={16} />Mode démonstration</p>
            </aside>
            <main className="mx-auto w-full max-w-[1360px] min-w-0 p-4 sm:p-8 xl:px-10">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <p className="flex items-center gap-2 text-sm"><Icon name="graduation" size={17} />Master MIAGE <Icon name="chevron" size={14} /><span className="font-semibold text-upjv">Responsable des stages – Gestion</span></p>
                        <h1 ref={heading} tabIndex={-1} className="mt-4 text-[32px] leading-tight font-bold tracking-[-0.035em] text-upjv sm:text-[36px]">{section}</h1>
                        <p className="mt-2 text-sm leading-6 sm:text-base">{currentSection.intro}</p>
                    </div>
                    <button type="button" className={primary} onClick={exportPromotion}><Icon name="download" size={18} />Télécharger le fichier Mon Master</button>
                </div>
                <div className="mt-6 border-t border-soft pt-6">
                    {section === 'Tableau de bord' && <StageDashboard records={records} onStudent={openStudent} onFilter={(nextYear, nextState, withoutTutor = false) => {
                        setSearch(''); setYear(nextYear); setState(nextState); setUnassigned(withoutTutor); setSection('Gestion des étudiants')
                    }} />}
                    {section === 'Gestion des étudiants' && <section className={`${panelClass} p-4 sm:p-6`} aria-label="Liste des étudiants">
                        <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(120px,0.75fr)_minmax(170px,1fr)]">
                            <Field title="Rechercher un étudiant"><span className="relative block"><span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-upjv"><Icon name="search" size={18} /></span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} className={`${controlClass} pl-10`} placeholder="Nom, entreprise ou tuteur…" /></span></Field>
                            <Field title="Année"><select className={controlClass} value={year} onChange={(event) => setYear(event.target.value)}><option value="">Toutes les années</option><option>M1</option><option>M2</option></select></Field>
                            <Field title="Statut"><select className={controlClass} value={state} onChange={(event) => setState(event.target.value)}><option value="">Tous les statuts</option>{Object.entries(placement).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}</select></Field>
                        </div>
                        <div className="my-3 flex min-h-11 flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-upjv" role="status">{shown.length} {shown.length === 1 ? 'étudiant' : 'étudiants'}</p>
                            {unassigned && <button type="button" className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg bg-soft px-3 text-sm font-semibold text-upjv" onClick={() => setUnassigned(false)}>Sans tuteur <Icon name="close" size={16} /><span className="sr-only"> : retirer le filtre</span></button>}
                        </div>
                        <StageTable label="Étudiants de la promotion" headings={['Étudiant', 'Année', 'Entreprise', 'Contrat', 'Statut', 'Tuteur universitaire']}>
                            {shown.map((record) => <tr key={record.id} onClick={(event) => {
                                if (!(event.target instanceof Element) || !event.target.closest('button')) {
                                    event.currentTarget.querySelector('button')?.focus()
                                    openStudent(record)
                                }
                            }} className="cursor-pointer hover:bg-page">
                                <th scope="row" className="px-4"><button type="button" onClick={() => openStudent(record)} className="flex min-h-12 items-center gap-2 rounded-lg text-left text-sm font-semibold text-upjv hover:underline">
                                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-lg bg-soft">{nameInitials(record.name)}</span>{record.name}
                                </button></th>
                                <td className={tableCell}>{record.year}</td><td className={tableCell}>{record.company || 'Non renseignée'}</td><td className={tableCell}>{record.contract || 'Non renseigné'}</td>
                                <td className={tableCell}><StatusBadge state={placement[record.state].color}>{placement[record.state].label}</StatusBadge></td>
                                <td className={tableCell}>{stageTutorName(record.tutor)}</td>
                            </tr>)}
                            {!shown.length && <tr><td className="p-5 text-center text-sm" colSpan={6}>Aucun étudiant ne correspond aux filtres.</td></tr>}
                        </StageTable>
                    </section>}
                    {section === 'Gestion des tuteurs' && <section className={`${panelClass} p-4 sm:p-6`} aria-label="Affectations des tuteurs">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                            <PanelHeading icon="users" title="Tuteurs universitaires" description={`${records.filter((record) => !record.tutor).length} dossier(s) sans tuteur universitaire.`} />
                            <div className="flex flex-wrap gap-2">
                                <button type="button" className={primary} onClick={() => openAssignment('assigner')}><Icon name="plus" size={18} />Affecter un étudiant</button>
                                <button type="button" className={secondary} onClick={() => openAssignment('changer')}>Changer le tuteur</button>
                            </div>
                        </div>
                        <StageTable label="Liste des tuteurs universitaires" headings={['Tuteur', 'Nombre d’étudiants', 'Étudiants suivis']}>
                            {stageTutors.map((tutor) => {
                                const students = records.filter((record) => record.tutor === tutor.id)
                                return <tr key={tutor.id}>
                                    <th scope="row" className={tableCell}><div className="flex items-center gap-2 text-upjv"><span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-soft">{tutor.initials}</span>{tutor.name}</div></th>
                                    <td className={tableCell}>{students.length}</td>
                                    <td className={tableCell}>{students.length ? <div className="flex flex-wrap gap-2">{students.map((record) => <button type="button" key={record.id} className="min-h-11 cursor-pointer rounded-lg bg-soft px-2 text-left font-semibold text-upjv hover:underline" onClick={() => openAssignment('changer', record.id)} aria-label={`Changer le tuteur de ${record.name}`}>{record.name}</button>)}</div> : 'Aucun étudiant affecté'}</td>
                                </tr>
                            })}
                        </StageTable>
                    </section>}
                </div>
                <p className="mt-6 text-sm">Données de démonstration · Modifications conservées dans cet onglet jusqu’à son actualisation.</p>
            </main>
        </div>
        <div role="status" className={toast ? 'fixed right-4 bottom-4 z-20 flex max-w-[calc(100%-32px)] items-center gap-2 rounded-lg bg-upjv px-4 py-3 text-sm font-semibold text-white shadow-lg' : 'sr-only'}>
            {toast && <><Icon name="check" size={18} />{toast}</>}
        </div>

        <dialog ref={drawer} aria-labelledby="titre-dossier-stages" className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[464px] overflow-y-auto rounded-l-lg border border-soft bg-white p-5 text-ink backdrop:bg-upjv/40 sm:p-6">
            {selected && <>
                <div className="flex items-start justify-between gap-3">
                    <div><p className="text-sm font-semibold">Dossier étudiant</p><h2 id="titre-dossier-stages" className="mt-1 text-2xl font-bold text-upjv">{selected.name}</h2></div>
                    <form method="dialog"><button ref={drawerClose} type="submit" aria-label="Fermer le dossier" className={`${secondary} w-12 px-0`}><Icon name="close" /></button></form>
                </div>
                <div role="tablist" aria-label="Dossier étudiant" className="mt-5 flex gap-2 border-b border-soft pb-2">
                    {['Informations', 'Historique'].map((label, index) => <button key={label} ref={(node) => { drawerTabs.current[index] = node }} id={`dossier-onglet-${index}`} role="tab" type="button" tabIndex={Number(showHistory) === index ? 0 : -1} aria-selected={Number(showHistory) === index} aria-controls="dossier-contenu"
                        onClick={() => setShowHistory(Boolean(index))} onKeyDown={(event) => {
                            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
                            event.preventDefault()
                            const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1 - index
                            setShowHistory(Boolean(next)); drawerTabs.current[next]?.focus()
                        }}
                        className={`min-h-11 cursor-pointer rounded-lg px-3 text-sm font-semibold text-upjv ${Number(showHistory) === index ? 'bg-soft' : 'hover:bg-page'}`}>{label}</button>)}
                </div>
                <div id="dossier-contenu" role="tabpanel" aria-labelledby={`dossier-onglet-${Number(showHistory)}`} tabIndex={0} className="mt-4 rounded-lg">
                    {showHistory ? <ul className="divide-y divide-soft rounded-lg border border-soft px-3">
                        {selected.history.map(({ text, date }, index) => <li key={`${index}-${text}`} className="flex gap-3 py-3 text-sm"><span className="mt-1 text-upjv"><Icon name="clock" size={17} /></span><div className="min-w-0 break-words"><p className="whitespace-pre-wrap">{text}</p><time dateTime={date} className="mt-1 block font-semibold text-upjv">{fullDate(date)}</time></div></li>)}
                    </ul> : <>
                        <dl className="grid gap-3 rounded-lg bg-page p-4 text-sm">
                            {[['Année', selected.year], ['Entreprise', selected.company || 'Non renseignée'], ['Contrat', selected.contract || 'Non renseigné'], ['Tuteur universitaire', stageTutorName(selected.tutor)]].map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-2"><dt>{label}</dt><dd className="font-semibold text-upjv">{value}</dd></div>)}
                            <div className="flex flex-wrap items-center justify-between gap-2"><dt>Statut</dt><dd><StatusBadge state={placement[selected.state].color}>{placement[selected.state].label}</StatusBadge></dd></div>
                        </dl>
                        <div className="mt-5 grid gap-2">
                            <button type="button" className={`${primary} disabled:cursor-not-allowed disabled:bg-soft disabled:text-upjv disabled:no-underline`} disabled={selected.year === 'M2'} onClick={() => {
                                updateStudent(selected.id, { year: 'M2' }, 'Passage en Master 2.'); setToast('Passage en Master 2 enregistré')
                            }}><Icon name="graduation" size={18} />{selected.year === 'M2' ? 'Déjà en Master 2' : 'Passer en Master 2'}</button>
                            <button type="button" className={secondary} onClick={() => { setMessage(''); compose.current?.showModal() }}><Icon name="message" size={18} />Envoyer un message</button>
                            <button type="button" className={secondary} onClick={() => removal.current?.showModal()}>Retirer de la promotion</button>
                        </div>
                    </>}
                </div>
            </>}
        </dialog>

        <dialog ref={removal} className={`${dialogClass} max-w-md`} aria-labelledby="titre-retrait">
            <h2 id="titre-retrait" className="text-xl font-bold text-upjv">Confirmer la suppression ?</h2>
            <p className="mt-2 text-sm leading-6">{selected?.name} ne figurera plus dans la promotion ni dans les affectations.</p>
            <form className="mt-5 flex flex-wrap justify-end gap-2" onSubmit={(event) => {
                event.preventDefault()
                if (!selected) return
                setRecords((current) => current.filter(({ id }) => id !== selected.id))
                removal.current?.close(); drawer.current?.close(); setToast('Étudiant retiré de la promotion')
            }}>
                <button type="button" className={secondary} onClick={() => removal.current?.close()}>Annuler</button>
                <button type="submit" className={primary}>Confirmer la suppression</button>
            </form>
        </dialog>

        <dialog ref={compose} className={`${dialogClass} max-w-lg`} aria-labelledby="titre-message-responsable">
            <h2 id="titre-message-responsable" className="text-xl font-bold text-upjv">Envoyer un message</h2>
            <p className="mt-2 text-sm">Destinataire : <strong>{selected?.name}</strong></p>
            <p className="mt-2 text-sm">En mode démonstration, le message est consigné dans l’historique du dossier et n’est pas envoyé au destinataire.</p>
            <form className="mt-4 grid gap-4" onSubmit={(event) => {
                event.preventDefault()
                if (!selected || !message.trim()) return
                updateStudent(selected.id, {}, `Message de Mme Barry : ${message.trim()}`)
                compose.current?.close(); setShowHistory(true)
                requestAnimationFrame(() => drawerTabs.current[1]?.focus())
            }}>
                <Field title="Message"><textarea className={controlClass} rows={4} value={message} onChange={(event) => setMessage(event.target.value)} maxLength={2000} required /></Field>
                <div className="flex flex-wrap justify-end gap-2"><button type="button" className={secondary} onClick={() => compose.current?.close()}>Annuler</button><button type="submit" disabled={!message.trim()} className={`${primary} disabled:cursor-not-allowed disabled:bg-soft disabled:text-upjv disabled:no-underline`}>Envoyer</button></div>
            </form>
        </dialog>

        <dialog ref={assign} className={`${dialogClass} max-w-md`} aria-labelledby="titre-affectation">
            <h2 id="titre-affectation" className="text-xl font-bold text-upjv">{assignment.mode === 'assigner' ? 'Affecter un étudiant' : 'Changer le tuteur'}</h2>
            <form className="mt-5 grid gap-4" onSubmit={confirmAssignment}>
                <Field title="Étudiant"><select className={controlClass} value={assignment.student} onChange={(event) => {
                    const nextId = event.target.value
                    setAssignment((current) => ({ ...current, student: nextId, tutor: '' }))
                }} required><option value="">{assignable.length ? 'Choisir un étudiant' : 'Aucun étudiant disponible'}</option>{assignable.map((record) => <option key={record.id} value={record.id}>{record.name} · {record.year}</option>)}</select></Field>
                <Field title="Nouveau tuteur"><select className={controlClass} value={assignment.tutor} onChange={(event) => {
                    const nextTutor = event.target.value
                    setAssignment((current) => ({ ...current, tutor: nextTutor }))
                }} required><option value="">Choisir un tuteur</option>{stageTutors.filter((tutor) => tutor.id !== currentTutor).map((tutor) => <option key={tutor.id} value={tutor.id}>{tutor.name}</option>)}</select></Field>
                <div className="flex flex-wrap justify-end gap-2 border-t border-soft pt-4"><button type="button" className={secondary} onClick={() => assign.current?.close()}>Annuler</button><button type="submit" disabled={!assignment.student || !assignment.tutor} className={`${primary} disabled:cursor-not-allowed disabled:bg-soft disabled:text-upjv disabled:no-underline`}>Confirmer l’affectation</button></div>
            </form>
        </dialog>
    </div>
}

const yearSections = [
    { title: 'Tableau de bord', icon: 'dashboard' },
    { title: 'Étudiants', icon: 'graduation' },
] as const
const yearColumns = ['Étudiant', 'Entreprise', 'Contrat', 'Statut', 'Tuteur']

function YearWorkspace({ records }: { records: readonly StageStudent[] }) {
    const [view, setView] = useState<(typeof yearSections)[number]['title']>('Tableau de bord')
    const heading = useRef<HTMLHeadingElement>(null)
    const students = records.filter(({ year }) => year === 'M2')
    const indicators = [
        { title: 'Étudiants avec entreprise', icon: 'briefcase', value: students.filter(({ company }) => Boolean(company)).length, note: 'Entreprise renseignée' },
        { title: 'En recherche d’entreprise', icon: 'search', value: students.filter(({ state }) => state === 'en-recherche').length, note: 'Recherche en cours' },
        { title: 'Sans tuteur', icon: 'users', value: students.filter(({ tutor }) => !tutor).length, note: 'Tuteur universitaire non renseigné' },
    ] as const

    useEffect(() => { heading.current?.focus() }, [])

    function exportYear() {
        const rows = students.map((record) => [
            record.name, record.company || 'Non renseignée', record.contract || 'Non renseigné', placement[record.state].label, stageTutorName(record.tutor),
        ])
        const url = URL.createObjectURL(spreadsheet([yearColumns, ...rows]))
        const link = document.createElement('a')
        link.href = url
        link.download = 'suivi-promotion-miage-m2.xlsx'
        link.click()
        window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    }

    return <div className="min-h-dvh bg-page text-ink">
        <header className="flex flex-wrap items-center justify-between gap-4 bg-upjv px-4 py-3 text-white sm:px-8">
            <div className="flex min-w-0 items-center gap-4">
                <div className="flex items-center justify-center gap-4 sm:gap-6">
                    <img
                        src={upjvLogo}
                        alt="Université de Picardie Jules Verne (UPJV)"
                        width={802}
                        height={929}
                        className="h-14 w-auto shrink-0 sm:h-[72px]"
                    />
                    <div aria-hidden="true" className="h-10 w-px shrink-0 bg-soft" />
                    <img
                        src={miageLogo}
                        alt="MIAGE Amiens – Réseau des MIAGE de France"
                        width={1024}
                        height={235}
                        className="h-auto min-w-0 w-40 object-contain sm:w-52"
                    />
                </div>
                <p className="hidden text-sm leading-5 font-semibold sm:block">Suivi des étudiants<br /><span className="font-normal text-soft">Master MIAGE</span></p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-soft text-sm font-bold text-upjv">ML</span>
                <p className="text-sm leading-5 font-semibold">Mme Lapujade <span className="font-normal text-soft">– Responsable d’année M2</span></p>
                <a href="#connexion" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/40 px-3 text-sm font-semibold hover:bg-white/15"><Icon name="exit" size={17} />Se déconnecter</a>
            </div>
        </header>
        <div className="grid min-h-[calc(100dvh-80px)] lg:grid-cols-[240px_minmax(0,1fr)]">
            <aside className="flex flex-col bg-upjv p-4 text-white lg:border-t lg:border-white/20 lg:pt-8">
                <p className="mb-3 hidden px-3 text-sm font-semibold text-soft lg:block">Navigation</p>
                <nav aria-label="Navigation de consultation" className="flex flex-wrap gap-2 lg:flex-col">
                    {yearSections.map(({ title, icon }) => <button key={title} type="button" aria-current={view === title ? 'page' : undefined} onClick={() => setView(title)}
                        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold ${view === title ? 'bg-soft text-upjv focus-visible:outline-white' : 'text-white hover:bg-white/15'}`}>
                        <Icon name={icon} />{title}{view === title && <span className="ml-auto hidden lg:block"><Icon name="chevron" size={16} /></span>}
                    </button>)}
                </nav>
                <p className="mt-auto hidden items-center gap-2 border-t border-white/20 px-3 pt-4 text-sm text-soft lg:flex"><Icon name="shield" size={16} />Mode démonstration</p>
            </aside>
            <main className="mx-auto w-full max-w-[1360px] min-w-0 p-4 sm:p-8 xl:px-10">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                    <Icon name="graduation" size={17} />Master MIAGE <Icon name="chevron" size={14} /><span className="font-semibold text-upjv">Promotion M2</span>
                </div>
                <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                        <h1 ref={heading} tabIndex={-1} className="text-[30px] leading-tight font-bold tracking-[-0.035em] text-upjv sm:text-[36px]">Responsable d’année – Consultation</h1>
                        <p className="mt-2 text-sm leading-6 sm:text-base">Consultez les stages, les contrats et les affectations de la promotion M2.</p>
                    </div>
                    <button type="button" className={primary} onClick={exportYear}><Icon name="download" size={18} />Exporter vers Excel</button>
                </div>
                <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-soft px-3 py-2 text-sm font-semibold text-upjv"><Icon name="lock" size={16} />Consultation uniquement</div>

                <div className="mt-6 border-t border-soft pt-6">
                    {view === 'Tableau de bord' && <section aria-labelledby="titre-tableau-m2">
                        <h2 id="titre-tableau-m2" className="text-xl font-bold text-upjv">Tableau de bord</h2>
                        <div className="mt-4 grid gap-4 sm:grid-cols-3">
                            {indicators.map(({ title, icon, value, note }) => <article key={title} className={`${panelClass} flex min-w-0 items-start gap-3 p-4 sm:flex-col xl:flex-row xl:gap-4 xl:p-5`}>
                                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-soft text-upjv"><Icon name={icon} /></span>
                                <div className="min-w-0">
                                    <h3 className="text-sm font-semibold text-upjv">{title}</h3>
                                    <p className="mt-2 text-[32px] leading-none font-bold tabular-nums text-upjv">{value}</p>
                                    <p className="mt-2 text-sm leading-5">{note}</p>
                                </div>
                            </article>)}
                        </div>
                    </section>}

                    <section className={`${panelClass} p-4 sm:p-6 ${view === 'Tableau de bord' ? 'mt-6' : ''}`} aria-labelledby="titre-etudiants-m2">
                        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                            <div><h2 id="titre-etudiants-m2" className="text-xl font-bold text-upjv">Étudiants de Master 2</h2><p className="mt-1 text-sm leading-6">Situation en entreprise et tutorat universitaire.</p></div>
                            <span className="rounded-lg bg-soft px-3 py-2 text-sm font-semibold text-upjv">{students.length} {students.length === 1 ? 'étudiant' : 'étudiants'}</span>
                        </div>
                        <StageTable headings={yearColumns} label="Situation des étudiants de Master 2">
                            {students.map((record) => <tr key={record.id}>
                                <th scope="row" className={tableCell}><div className="flex items-center gap-2 font-semibold text-upjv"><span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-lg bg-soft">{nameInitials(record.name)}</span>{record.name}</div></th>
                                <td className={tableCell}>{record.company || 'Non renseignée'}</td>
                                <td className={tableCell}>{record.contract || 'Non renseigné'}</td>
                                <td className={tableCell}><StatusBadge state={placement[record.state].color}>{placement[record.state].label}</StatusBadge></td>
                                <td className={tableCell}>{stageTutorName(record.tutor)}</td>
                            </tr>)}
                            {!students.length && <tr><td colSpan={5} className="p-5 text-center text-sm">Aucun étudiant dans la promotion M2.</td></tr>}
                        </StageTable>
                    </section>
                </div>
                <p className="mt-6 text-sm">Données de démonstration · Consultation de la promotion M2 dans cet onglet.</p>
            </main>
        </div>
    </div>
}

export default function App() {
    const [profile, setProfile] = useState<Profile | null>(null)
    const [stageRecords, setStageRecords] = useState(stageSeeds)
    const [accounts, setAccounts] = useState(accountSeeds)
    const followData = useFollowData()
    const main = useRef<HTMLElement>(null)

    useEffect(() => {
        const exit = () => {
            setProfile(null)
            requestAnimationFrame(() => main.current?.focus())
        }
        window.addEventListener('hashchange', exit)
        return () => window.removeEventListener('hashchange', exit)
    }, [])

    function selectProfile(next: Profile) {
        window.history.replaceState(null, '', profileLink(next))
        setProfile(next)
    }

    if (profile?.frame === 2) return <FollowWorkspace data={followData} />
    if (profile?.frame === 5) return <TutorWorkspace key={profile.key} data={followData} tutor={participants[1]} />
    if (profile?.frame === 6) return <TutorWorkspace key={profile.key} data={followData} tutor={participants[2]} />
    if (profile?.key === 'responsable-stages') return <StagesWorkspace records={stageRecords} setRecords={setStageRecords} />
    if (profile?.frame === 7) return <YearWorkspace records={stageRecords} />

    return <main ref={main} tabIndex={-1} className="relative isolate grid min-h-dvh place-items-center bg-page px-4 py-6 text-ink sm:px-8">
        <Background />
        <div className="relative flex w-full flex-col items-center gap-4">
            {profile ? <Workspace profile={profile} accounts={accounts} setAccounts={setAccounts} /> : <Login onSelect={selectProfile} />}
            <p className="flex items-center justify-center gap-2 text-center text-sm leading-6"><Icon name="shield" size={16} />Prototype de démonstration · Aucune donnée enregistrée</p>
        </div>
    </main>
}
