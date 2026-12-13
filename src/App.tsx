import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

type Screen =
  | 'home'
  | 'register'
  | 'registered'
  | 'entrance-intro'
  | 'entrance-exam'
  | 'entrance-result'
  | 'notifications'
  | 'course-application'
  | 'course-intro'
  | 'course-exam'
  | 'course-result'
  | 'enrollment'
  | 'receipt'
  | 'dashboard'
  | 'login'
  | 'admin'

type IconName =
  | 'arrow'
  | 'bell'
  | 'book'
  | 'camera'
  | 'calendar'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'document'
  | 'eye'
  | 'grid'
  | 'home'
  | 'lock'
  | 'mail'
  | 'menu'
  | 'search'
  | 'shield'
  | 'upload'
  | 'user'
  | 'x'

type Student = {
  applicationNumber: string
  firstName: string
  middleName: string
  lastName: string
  gender: string
  birthdate: string
  age: string
  civilStatus: string
  religion: string
  nationality: string
  email: string
  mobile: string
  countryCode: string
  street: string
  province: string
  city: string
  barangay: string
  school: string
  yearGraduated: string
  strand: string
  course: string
  secondChoice: string
 campus: string
}

type Payment = {
  paid: boolean
  method: 'GCash' | 'Maya'
  sender: string
  reference: string
  receiptNumber: string
  paidAt: string
}

type UploadedFile = { url: string; name: string }

const defaultStudent: Student = {
  applicationNumber: '',
  firstName: '',
  middleName: '',
  lastName: '',
  gender: '',
  birthdate: '',
  age: '',
  civilStatus: '',
  religion: '',
  nationality: '',
  email: '',
  mobile: '',
  countryCode: '+63',
  street: '',
  province: '',
  city: '',
  barangay: '',
  school: '',
  yearGraduated: '',
  strand: '',
  course: '',
  secondChoice: '',
  campus: '',
}

const fullName = (student: Student) => [student.firstName, student.middleName, student.lastName].filter(Boolean).join(' ')
const StudentContext = createContext<Student>(defaultStudent)
const useStudent = () => useContext(StudentContext)

const Icon = ({ name, size = 20 }: { name: IconName; size?: number }) => {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z" /><path d="M8 7h8M8 11h6" /></>,
    camera: <><path d="M14.5 5 13 3h-2L9.5 5H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="4" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    document: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h6" /></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12" /><circle cx="12" cy="12" r="2.5" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    shield: <><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10" /><path d="m9 12 2 2 4-5" /></>,
    upload: <><path d="M12 16V4M7 9l5-5 5 5" /><path d="M4 16v4h16v-4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    x: <><path d="M18 6 6 18M6 6l12 12" /></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const Logo = ({ compact = false }: { compact?: boolean }) => (
  <div className="logo-wrap" aria-label="CHMSU">
    <div className="seal"><span>CH</span><i /></div>
    {!compact && <div className="logo-copy"><b>CHMSU</b><span>Carlos Hilado Memorial State University</span></div>}
  </div>
)

const Button = ({
  children,
  variant = 'primary',
  onClick,
  type = 'button',
  disabled = false,
  icon,
  className = '',
}: {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  icon?: React.ReactNode
  className?: string
}) => (
  <button className={`btn btn-${variant} ${className}`} onClick={onClick} type={type} disabled={disabled}>
    {children}{icon}
  </button>
)

const Badge = ({ children, tone = 'green' }: { children: React.ReactNode; tone?: 'green' | 'blue' | 'red' | 'gold' | 'gray' }) => (
  <span className={`badge badge-${tone}`}>{children}</span>
)

const Header = ({
  go,
  loggedIn = false,
  onMenu,
}: {
  go: (s: Screen) => void
  loggedIn?: boolean
  onMenu?: () => void
}) => {
  const student = useStudent()
  return (
  <header className={loggedIn ? 'app-header' : 'site-header'}>
    <div className="header-inner">
      <button className="logo-button" onClick={() => go('home')}><Logo /></button>
      {!loggedIn ? (
        <>
          <nav className="main-nav">
            <button onClick={() => go('home')}>Home</button>
            <button onClick={() => { go('home'); setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 50) }}>About</button>
            <button onClick={() => { go('home'); setTimeout(() => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' }), 50) }}>Admission Process</button>
          </nav>
          <div className="nav-actions">
            <Button onClick={() => go('register')}>Register now <Icon name="arrow" size={17} /></Button>
          </div>
          <button className="mobile-menu" onClick={onMenu}><Icon name="menu" /></button>
        </>
      ) : (
        <div className="app-actions">
          <button className="icon-button notification-button" onClick={() => go('notifications')} aria-label="Notifications"><Icon name="bell" /><span /></button>
          <div className="mini-profile"><div>{student.firstName && student.lastName ? `${student.firstName[0]}${student.lastName[0]}` : <Icon name="user" size={16} />}</div><span><b>{student.applicationNumber ? `${student.firstName} ${student.lastName}` : 'Applicant'}</b><small>{student.applicationNumber || 'Not registered'}</small></span></div>
        </div>
      )}
    </div>
  </header>
  )
}

const Input = ({
  label,
  required,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  readOnly = false,
  name,
  error
}: {
  label: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  name?: string;
  error?: string;
}) => (
  <label className={`field ${readOnly ? 'read-only' : ''} ${error ? 'field-error' : ''}`}>
    <span>{label}{required && <b> *</b>}</span>
    <div className="input-wrap">
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value ?? ''}
        onChange={e => onChange?.(e.target.value)}
        readOnly={readOnly}
      />
      {readOnly && <Icon name="lock" size={13} />}
    </div>
    {error && <small className="error-message">{error}</small>}
  </label>
)

const Select = ({
  label,
  options,
  required,
  value,
  name,
  onChange,
  disabled = false,
  error
}: {
  label: string;
  options: string[];
  required?: boolean;
  value?: string;
  name?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  error?: string;
}) => (
  <label className={`field ${disabled ? 'read-only' : ''} ${error ? 'field-error' : ''}`}>
    <span>{label}{required && <b> *</b>}</span>
    <div className="input-wrap">
      <select
        name={name}
        value={value ?? ''}
        onChange={e => onChange?.(e.target.value)}
        disabled={disabled}
      >
        <option value="" disabled>Select {label.toLowerCase()}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      {disabled && <Icon name="lock" size={13} />}
    </div>
    {error && <small className="error-message">{error}</small>}
  </label>
)

const PageTitle = ({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) => (
  <div className="page-title">{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h1>{title}</h1>{text && <p>{text}</p>}</div>
)

const StudentRecordBar = ({ student }: { student: Student }) => (
  <div className="student-record-bar">
    <div className="record-avatar">{student.firstName && student.lastName ? `${student.firstName[0]}${student.lastName[0]}` : <Icon name="user" size={15} />}</div>
    <div><small>STUDENT RECORD</small><b>{fullName(student) || 'No application yet'}</b></div>
    <span><small>APPLICATION NO.</small><b>{student.applicationNumber || '—'}</b></span>
    <span><small>EMAIL</small><b>{student.email || '—'}</b></span>
    <span><small>COURSE</small><b>{student.course || 'Not selected'}</b></span>
    <i><Icon name="lock" size={12} /> {student.applicationNumber ? 'Synced' : 'Not registered'}</i>
  </div>
)

const HomePage = ({ go }: { go: (s: Screen) => void }) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  return <div className="home-page">
    <Header go={go} onMenu={() => setMobileOpen(!mobileOpen)} />
    {mobileOpen && <div className="mobile-nav"><button onClick={() => go('home')}>Home</button><button onClick={() => go('register')}>Register now</button></div>}
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-kicker"><i /> Admissions for A.Y. 2026–2027 are now open</span>
          <h1>Start your journey<br />with <em>CHMSU.</em></h1>
          <p>Take the first step toward your future. Apply online, complete your examinations, and enroll—all in one seamless experience.</p>
          <div className="hero-actions"><Button onClick={() => go('register')}>Begin your application <Icon name="arrow" size={18} /></Button><button className="text-link" onClick={() => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' })}>See how it works <span>↓</span></button></div>
          <div className="trust-row"><div className="avatar-stack"><i><Icon name="user" size={13} /></i><i><Icon name="user" size={13} /></i><i><Icon name="user" size={13} /></i><i>+2k</i></div><span><b>2,000+ applicants</b><small>joined CHMSU this year</small></span></div>
        </div>
        <div className="hero-visual" aria-label="University application overview">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="campus-mark"><div className="building-roof" /><div className="building-body"><i /><i /><i /><i /><i /></div><span>CHMSU</span></div>
          <div className="float-card fc-one"><span><Icon name="document" /></span><div><small>Application</small><b>100% Online</b></div></div>
          <div className="float-card fc-two"><span><Icon name="shield" /></span><div><small>Your information</small><b>Safe & Secure</b></div></div>
          <div className="float-card fc-three"><span><Icon name="check" /></span><div><b>Application ready!</b><small>Continue to your exam</small></div></div>
        </div>
      </section>
      <section className="process-section" id="process">
        <div className="section-heading"><span className="eyebrow">YOUR PATH TO CHMSU</span><h2>Five simple steps to your future</h2><p>Our streamlined enrollment process makes joining the CHMSU community easier than ever.</p></div>
        <div className="process-grid">
          {[
            ['01', 'user', 'Register', 'Create your account and complete your personal information.'],
            ['02', 'document', 'Entrance Exam', 'Take the online university entrance examination.'],
            ['03', 'book', 'Choose Course', 'Select a program that matches your goals and score.'],
            ['04', 'clock', 'Course Exam', 'Complete your chosen program’s qualifying exam.'],
            ['05', 'check', 'Enrollment', 'Submit requirements and confirm your enrollment.'],
          ].map(([n, icon, title, text], i) => <div className="process-card" key={title}><span className="step-number">{n}</span><div className="process-icon"><Icon name={icon as IconName} size={25} /></div><h3>{title}</h3><p>{text}</p>{i < 4 && <i className="process-line" />}</div>)}
        </div>
      </section>
      <section className="about-strip" id="about"><div><span className="eyebrow">WHY CHMSU</span><h2>Education that moves communities forward.</h2></div><p>At Carlos Hilado Memorial State University, we nurture capable, compassionate graduates ready to lead and serve. Your future starts here.</p><Button onClick={() => go('register')}>Apply today <Icon name="arrow" size={18} /></Button></section>
    </main>
    <footer><Logo /><span>© 2026 CHMSU Admissions. All rights reserved.</span></footer>
  </div>
}

const provinceCities: Record<string, string[]> = {
  'Negros Occidental': ['Bacolod City', 'Talisay City', 'Silay City', 'Bago City', 'Victorias City', 'Cadiz City', 'Sagay City', 'San Carlos City', 'Kabankalan City', 'Himamaylan City', 'Sipalay City', 'La Carlota City', 'Escalante City', 'Sara'],
  'Negros Oriental': ['Dumaguete City', 'Bais City', 'Bayawan City', 'Canlaon City', 'Guihulngan City', 'Tanjay City'],
  Iloilo: ['Iloilo City', 'Passi City', 'Oton', 'Pavia', 'Santa Barbara', 'Miagao'],
  Capiz: ['Roxas City', 'Panay', 'Pontevedra', 'Mambusao', 'Sigma', 'Tapaz'],
  Aklan: ['Kalibo', 'Malay', 'New Washington', 'Banga', 'Ibajay', 'Numancia'],
  Antique: ['San Jose de Buenavista', 'Sibalom', 'Hamtic', 'Culasi', 'Pandan', 'Tobias Fornier'],
  Guimaras: ['Jordan', 'Buenavista', 'Nueva Valencia', 'San Lorenzo', 'Sibunag'],
  Cebu: ['Cebu City', 'Mandaue City', 'Lapu-Lapu City', 'Talisay City', 'Danao City', 'Carcar City'],
  'Metro Manila': ['Manila', 'Quezon City', 'Makati', 'Pasig', 'Taguig', 'Caloocan', 'Mandaluyong'],
  Bohol: ['Tagbilaran City', 'Panglao', 'Dauis', 'Tubigon', 'Talibon', 'Ubay'],
  Leyte: ['Tacloban City', 'Ormoc City', 'Baybay City', 'Palo', 'Tanauan', 'Carigara'],
  'Davao del Sur': ['Davao City', 'Digos City', 'Bansalan', 'Hagonoy', 'Magsaysay', 'Santa Cruz'],
  Pampanga: ['Angeles City', 'San Fernando City', 'Mabalacat City', 'Apalit', 'Guagua', 'Mexico'],
  Cavite: ['Bacoor City', 'Cavite City', 'Dasmariñas City', 'General Trias City', 'Imus City', 'Tagaytay City'],
  Laguna: ['Calamba City', 'Santa Rosa City', 'Biñan City', 'San Pablo City', 'Cabuyao City', 'Los Baños'],
  Batangas: ['Batangas City', 'Lipa City', 'Tanauan City', 'Santo Tomas City', 'Nasugbu', 'Lemery'],
  Bulacan: ['Malolos City', 'Meycauayan City', 'San Jose del Monte City', 'Baliwag City', 'Marilao', 'Bocaue'],
  Pangasinan: ['Dagupan City', 'Alaminos City', 'San Carlos City', 'Urdaneta City', 'Lingayen', 'Mangaldan'],
}

const cityBarangays: Record<string, string[]> = {
  'Bacolod City': ['Alijis', 'Mandalagan', 'Taculing', 'Villamonte', 'Sum-ag', 'Tangub'],
  'Talisay City': ['Zone 1', 'Zone 2', 'Zone 3', 'Zone 4', 'Zone 5', 'Zone 6'],
  'Iloilo City': ['Jaro', 'La Paz', 'Mandurriao', 'Molo', 'Villa Arevalo', 'City Proper'],
  'Cebu City': ['Banilad', 'Guadalupe', 'Lahug', 'Mabolo', 'Talamban', 'Tisa'],
  Manila: ['Ermita', 'Intramuros', 'Malate', 'Paco', 'Pandacan', 'Sampaloc'],
  'Quezon City': ['Batasan Hills', 'Commonwealth', 'Cubao', 'Diliman', 'Fairview', 'Novaliches'],
  'Davao City': ['Buhangin', 'Bunawan', 'Matina', 'Poblacion', 'Talomo', 'Toril'],
}
const barangaysFor = (city: string) => cityBarangays[city] || ['Poblacion', 'Barangay 1', 'Barangay 2', 'Barangay 3', 'Barangay 4', 'Barangay 5']

const countryCodes = [
  ['🇵🇭', '+63', 'Philippines'], ['🇺🇸', '+1', 'USA'], ['🇬🇧', '+44', 'UK'], ['🇦🇺', '+61', 'Australia'],
  ['🇸🇬', '+65', 'Singapore'], ['🇦🇪', '+971', 'UAE'], ['🇸🇦', '+966', 'Saudi Arabia'], ['🇯🇵', '+81', 'Japan'],
  ['🇰🇷', '+82', 'South Korea'], ['🇭🇰', '+852', 'Hong Kong'],
]

const SearchableSelect = ({ label, name, value, options, onChange, required, disabled, error }: { label: string; name: string; value: string; options: string[]; onChange: (value: string) => void; required?: boolean; disabled?: boolean; error?: string }) => {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const filtered = options.filter(option => option.toLowerCase().includes(query.toLowerCase()))
  return <label className={`field searchable-select ${error ? 'field-error' : ''}`}><span>{label}{required && <b> *</b>}</span><input type="hidden" name={name} value={value} /><button type="button" className="search-select-trigger" disabled={disabled} onClick={() => setOpen(!open)}><span>{value || `Select ${label.toLowerCase()}`}</span><span>⌄</span></button>{open && <div className="search-select-menu"><div><Icon name="search" size={14} /><input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder={`Search ${label.toLowerCase()}...`} /></div><section>{filtered.map(option => <button type="button" key={option} onClick={() => { onChange(option); setOpen(false); setQuery('') }}>{option}{value === option && <Icon name="check" size={14} />}</button>)}<button type="button" onClick={() => { onChange('Other (please specify)'); setOpen(false); setQuery('') }}>Other (please specify)</button></section></div>}{error && <small className="error-message">{error}</small>}</label>
}

const Registration = ({ go, student, onSave }: { go: (s: Screen) => void; student: Student; onSave: (student: Student) => void }) => {

  const updateStudent = (field: keyof Student, value: string) => {
    onSave({
      ...student,
      [field]: value,
    })
  }

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [accepted, setAccepted] = useState(false)
  const [province, setProvince] = useState(student.province)
  const [city, setCity] = useState(student.city)
  const [barangay, setBarangay] = useState(student.barangay)
  const [birthdate, setBirthdate] = useState(student.birthdate)
  const [countryCode, setCountryCode] = useState(student.countryCode || '+63')
  const [mobileNumber, setMobileNumber] = useState(student.mobile.replace(student.countryCode || '+63', '').replace(/\D/g, ''))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const calculatedAge = birthdate ? String(Math.max(0, new Date().getFullYear() - new Date(birthdate).getFullYear() - (new Date() < new Date(new Date().getFullYear(), new Date(birthdate).getMonth(), new Date(birthdate).getDate()) ? 1 : 0))) : ''
  
const submit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()

  const values = Object.fromEntries(
    new FormData(e.currentTarget).entries()
  )

  const labels: Record<string, string> = {
    firstName: 'First name',
    lastName: 'Last name',
    gender: 'Gender',
    civilStatus: 'Civil status',
    religion: 'Religion',
    nationality: 'Nationality',
    email: 'Email address',
    street: 'Street address',
    school: 'Last school attended',
    yearGraduated: 'Year graduated',
    strand: 'Strand or course',
    password: 'Password',
    confirmPassword: 'Password confirmation',
  }

  const nextErrors: Record<string, string> = {}

  Object.entries(labels).forEach(([key, label]) => {
    if (!String(values[key] || '').trim()) {
      nextErrors[key] = `${label} is required.`
    }
  })

  if (!birthdate) nextErrors.birthdate = 'Birthdate is required.'
  if (!province) nextErrors.province = 'Province is required.'
  if (!city) nextErrors.city = 'City or municipality is required.'
  if (!barangay) nextErrors.barangay = 'Barangay is required.'

  if (city === 'Other (please specify)' && !String(values.otherCity || '').trim()) {
    nextErrors.city = 'Please specify your city or municipality.'
  }

  if (barangay === 'Other (please specify)' && !String(values.otherBarangay || '').trim()) {
    nextErrors.barangay = 'Please specify your barangay.'
  }

  const mobileValid =
    countryCode === '+63'
      ? /^\d{10}$/.test(mobileNumber)
      : /^\d{7,15}$/.test(mobileNumber)

  if (!mobileValid) nextErrors.mobile = 'Please enter a valid mobile number.'

  if (values.password && String(values.password).length < 8) {
    nextErrors.password = 'Password must be at least 8 characters.'
  }

  if (values.password !== values.confirmPassword) {
    nextErrors.confirmPassword = 'Passwords do not match.'
  }

  if (!accepted) {
    nextErrors.consent = 'Please confirm that your information is true and correct.'
  }

  setErrors(nextErrors)

  if (Object.keys(nextErrors).length > 0) {
    e.currentTarget.querySelector('.field-error')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })
    return
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        first_name: String(values.firstName || ''),
        middle_name: String(values.middleName || ''),
        last_name: String(values.lastName || ''),
        email: String(values.email || ''),
        password: String(values.password || ''),
        gender: String(values.gender || ''),
        birthdate,
        civil_status: String(values.civilStatus || ''),
        religion: String(values.religion || ''),
        nationality: String(values.nationality || ''),
        mobile: mobileNumber,
        country_code: countryCode,
        street: String(values.street || ''),
        province,
        city: city === 'Other (please specify)'
          ? String(values.otherCity || '')
          : city,
        barangay: barangay === 'Other (please specify)'
          ? String(values.otherBarangay || '')
          : barangay,
        school: String(values.school || ''),
        year_graduated: String(values.yearGraduated || ''),
        strand: String(values.strand || ''),
      }),
    })

    const data = await response.json()

    if (!response.ok || !data.success) {
      if (data.errors) {
        const apiErrors: Record<string, string> = {}

        Object.entries(data.errors).forEach(([key, messages]) => {
          apiErrors[key] = Array.isArray(messages)
            ? String(messages[0])
            : String(messages)
        })

        setErrors(apiErrors)
      } else {
        alert(data.message || 'Registration failed. Please try again.')
      }

      return
    }

    const savedStudent = {
      ...student,
      applicationNumber: data.student.application_number,
      firstName: String(values.firstName || ''),
      middleName: String(values.middleName || ''),
      lastName: String(values.lastName || ''),
      gender: String(values.gender || ''),
      birthdate,
      age: calculatedAge,
      civilStatus: String(values.civilStatus || ''),
      religion: String(values.religion || ''),
      nationality: String(values.nationality || ''),
      email: String(values.email || ''),
      mobile: `${countryCode} ${mobileNumber}`,
      countryCode,
      street: String(values.street || ''),
      province,
      city: city === 'Other (please specify)'
        ? String(values.otherCity || '')
        : city,
      barangay: barangay === 'Other (please specify)'
        ? String(values.otherBarangay || '')
        : barangay,
      school: String(values.school || ''),
      yearGraduated: String(values.yearGraduated || ''),
      strand: String(values.strand || ''),
    }

    onSave(savedStudent)
    go('registered')
    window.scrollTo(0, 0)

  } catch (error) {
    console.error('Registration error:', error)
    alert('Cannot connect to the server. Please make sure Laravel is running.')
  }
}

  const years = Array.from({ length: 15 }, (_, i) => String(2026 - i))
  const schools = ['Talisay City National High School', 'Ramon Torres National High School', 'Negros Occidental High School', 'University of St. La Salle', 'STI West Negros University', 'Other']
  return <div><Header go={go} /><main className="page-shell">
    <PageTitle eyebrow="ONLINE ADMISSIONS" title="Student Registration" text="Tell us about yourself to begin your application. Fields marked with * are required." />
    <div className="form-layout">
      <aside className="form-aside"><div className="aside-sticky"><b>Application sections</b>{['Personal Information', 'Contact Details', 'Educational Background', 'Account Security'].map((x, i) => <a href={`#form-${i}`} key={x}><span>{i + 1}</span>{x}</a>)}<div className="help-box"><Icon name="shield" /><div><b>Your data is protected</b><p>We use secure systems to keep your information private.</p></div></div></div></aside>
      <form className="registration-form" onSubmit={submit} noValidate>
        
<FormSection id="form-0" number="01" title="Personal Information" subtitle="Enter your name as it appears on your birth certificate.">
  <div className="grid-3">
    <Input
  name="firstName"
  label="First Name"
  required
  placeholder="Enter your first name"
  value={student.firstName}
  onChange={value => updateStudent('firstName', value)}
  error={errors.firstName}
/>

   <Input
  name="middleName"
  label="Middle Name"
  placeholder="Enter your middle name (optional)"
  value={student.middleName}
  onChange={value => updateStudent('middleName', value)}
/>

    <Input
  name="lastName"
  label="Last Name"
  required
  placeholder="Enter your last name"
  value={student.lastName}
  onChange={value => updateStudent('lastName', value)}
  error={errors.lastName}
/>

    <Select
      name="gender"
      label="Gender"
      required
      value={student.gender}
      options={['Male', 'Female', 'Prefer not to say']}
      onChange={value => updateStudent('gender', value)}
      error={errors.gender}
    />

    <label className={`field ${errors.birthdate ? 'field-error' : ''}`}>
      <span>Birthdate <b>*</b></span>
      <div className="input-wrap">
        <input
          type="date"
          value={birthdate}
          onChange={e => setBirthdate(e.target.value)}
          aria-label="DD/MM/YYYY"
        />
      </div>
      {errors.birthdate && <small className="error-message">{errors.birthdate}</small>}
    </label>

    <Input
      label="Age (automatically calculated)"
      placeholder="Calculated after birthdate"
      value={calculatedAge}
      readOnly
    />

    <Select
  name="civilStatus"
  label="Civil Status"
  required
  value={student.civilStatus}
  options={['Single', 'Married', 'Widowed', 'Separated']}
  onChange={value => updateStudent('civilStatus', value)}
  error={errors.civilStatus}
/>

    <Select
      name="religion"
      label="Religion"
      required
      value={student.religion}
      options={['Roman Catholic', 'Islam', 'Iglesia ni Cristo', 'Born Again Christian', 'Protestant', 'Aglipayan', 'Other']}
      onChange={value => updateStudent('religion', value)}
      error={errors.religion}
    />

    <Select
      name="nationality"
      label="Nationality"
      required
      value={student.nationality}
      options={['Filipino', 'Other']}
      onChange={value => updateStudent('nationality', value)}
      error={errors.nationality}
    />
  </div>
</FormSection>

        <FormSection id="form-1" number="02" title="Contact Details" subtitle="We'll use these details for important application updates.">
          <div className="grid-2"><Input
  name="email"
  label="Email Address"
  required
  type="email"
  placeholder="Enter your email address"
  value={student.email}
  onChange={value => updateStudent('email', value)}
  error={errors.email}
/><label className={`field ${errors.mobile ? 'field-error' : ''}`}><span>Mobile Number <b>*</b></span><div className="mobile-control"><select value={countryCode} onChange={e => { setCountryCode(e.target.value); setMobileNumber('') }}>{countryCodes.map(([flag, code, country]) => <option key={code} value={code}>{flag} {code} {country}</option>)}</select><input name="mobile" inputMode="numeric" value={mobileNumber} maxLength={countryCode === '+63' ? 10 : 15} onChange={e => setMobileNumber(e.target.value.replace(/\D/g, ''))} placeholder="9XX XXX XXXX" /></div>{errors.mobile && <small className="error-message">{errors.mobile}</small>}</label><div className="span-2"><Input
  name="street"
  label="Street Address"
  required
  placeholder="House No., Street, Subdivision"
  value={student.street}
  onChange={value => updateStudent('street', value)}
  error={errors.street}
/></div><Select label="Province" required value={province} options={Object.keys(provinceCities)} onChange={value => { setProvince(value); setCity(''); setBarangay('') }} error={errors.province} /><SearchableSelect key={province} name="city" label="City / Municipality" required value={city} options={provinceCities[province] || []} onChange={value => { setCity(value); setBarangay('') }} disabled={!province} error={errors.city} />{city === 'Other (please specify)' && <Input label="Specify City / Municipality" placeholder="Enter your city or municipality" name="otherCity" />}<SearchableSelect key={`${province}-${city}`} name="barangay" label="Barangay" required value={barangay} options={city && city !== 'Other (please specify)' ? barangaysFor(city) : []} onChange={setBarangay} disabled={!city} error={errors.barangay} />{barangay === 'Other (please specify)' && <Input label="Specify Barangay" placeholder="Enter your barangay" name="otherBarangay" />}</div>
        </FormSection>
        <FormSection
  id="form-2"
  number="03"
  title="Educational Background"
  subtitle="Provide details about your most recent school."
>
  <div className="grid-2">
    <Select
      name="school"
      label="Last School Attended"
      required
      value={student.school}
      options={schools}
      onChange={value => updateStudent('school', value)}
      error={errors.school}
    />

    <Select
      name="yearGraduated"
      label="Year Graduated"
      required
      value={student.yearGraduated}
      options={years}
      onChange={value => updateStudent('yearGraduated', value)}
      error={errors.yearGraduated}
    />

    <div className="span-2">
      <Select
        name="strand"
        label="Strand or Course Completed"
        required
        value={student.strand}
        options={['STEM', 'ABM', 'HUMSS', 'GAS', 'TVL', 'Other']}
        onChange={value => updateStudent('strand', value)}
        error={errors.strand}
      />
    </div>
  </div>
</FormSection>
       <FormSection id="form-3" number="04" title="Account Security" subtitle="Create a strong password for your application account.">
  <div className="grid-2">
    <Input
      name="password"
      label="Password"
      required
      type="password"
      placeholder="Create a password"
      value={password}
      onChange={setPassword}
      error={errors.password}
    />

    <Input
      name="confirmPassword"
      label="Confirm Password"
      required
      type="password"
      placeholder="Confirm your password"
      value={confirmPassword}
      onChange={setConfirmPassword}
      error={errors.confirmPassword}
    />
  </div>
</FormSection>
        <label className="consent"><input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)} /><span>I certify that the information provided is true and correct. I agree to the <u>Privacy Policy</u> and <u>Terms of Use</u>.{errors.consent && <small className="error-message">{errors.consent}</small>}</span></label>
        <div className="form-actions"><Button variant="secondary" onClick={() => go('home')}>Cancel</Button><Button type="submit">Submit Application <Icon name="arrow" size={17} /></Button></div>
      </form>
    </div>
  </main></div>
}

const FormSection = ({ id, number, title, subtitle, children }: { id: string; number: string; title: string; subtitle: string; children: React.ReactNode }) => (
  <section className="form-card" id={id}><div className="form-card-head"><span>{number}</span><div><h2>{title}</h2><p>{subtitle}</p></div></div>{children}</section>
)

const SuccessPage = ({ go }: { go: (s: Screen) => void }) => {
  const student = useStudent()
  return <div><Header go={go} /><StudentRecordBar student={student} /><main className="center-page"><div className="success-card"><div className="success-icon"><Icon name="check" size={34} /></div><span className="eyebrow">APPLICATION SUBMITTED</span><h1>You're officially on your way!</h1><p>Your application has been received. Save your application number—you’ll use it to sign in and track your progress.</p><div className="application-number"><small>YOUR APPLICATION NUMBER</small><b>{student.applicationNumber}</b><button onClick={() => navigator.clipboard?.writeText(student.applicationNumber)}>Copy</button></div><div className="success-note"><Icon name="mail" /><span>Your registration details are saved. You can continue to your entrance exam.</span></div><Button onClick={() => go('entrance-intro')}>Proceed to Entrance Exam <Icon name="arrow" size={18} /></Button><button className="text-link" onClick={() => go('dashboard')}>Go to dashboard</button></div></main></div>
}

const ExamIntro = ({ go, course = false }: { go: (s: Screen) => void; course?: boolean }) => {
  const student = useStudent()
  return (
  <AppFrame go={go} active="Examinations">
    <div className="content-wrap narrow">
      <div className="breadcrumb">Dashboard <span>/</span> Examinations <span>/</span> {course ? 'Course Exam' : 'Entrance Exam'}</div>
      <div className="exam-intro-card">
        <div className="exam-intro-top"><div className="exam-icon"><Icon name={course ? 'book' : 'document'} size={28} /></div><Badge tone={course ? 'blue' : 'green'}>{course ? 'COURSE QUALIFYING EXAM' : 'ENTRANCE EXAMINATION'}</Badge><h1>{course ? `${student.course} Exam` : 'CHMSU Entrance Examination'}</h1><p>{course ? 'This assessment covers program fundamentals, logical thinking, and basic skills.' : 'This examination evaluates your foundational knowledge and readiness for university studies.'}</p></div>
        <div className="exam-stats"><div><Icon name="document" /><span><small>Questions</small><b>20 items</b></span></div><div><Icon name="clock" /><span><small>Time limit</small><b>30 minutes</b></span></div><div><Icon name="check" /><span><small>Passing score</small><b>12 out of 20</b></span></div></div>
        <div className="instructions"><h3>Before you begin</h3><ul><li>Find a quiet place with a stable internet connection.</li><li>Read each question carefully before choosing your answer.</li><li>You may move between questions using the question navigator.</li><li>The exam will submit automatically when the timer ends.</li><li>Once submitted, your answers can no longer be changed.</li></ul></div>
        <label className="consent exam-consent"><input type="checkbox" defaultChecked /><span>I have read and understood the instructions. I am ready to begin.</span></label>
        <Button onClick={() => go(course ? 'course-exam' : 'entrance-exam')}>Start Examination <Icon name="arrow" size={18} /></Button>
      </div>
    </div>
  </AppFrame>
  )
}

const entranceQuestions = [
  ['English', 'Which sentence uses the correct subject–verb agreement?', ['The group of students are waiting.', 'The group of students is waiting.', 'The group of student are waiting.', 'The groups of student is waiting.'], 1],
  ['Mathematics', 'If 3x + 5 = 20, what is the value of x?', ['3', '5', '7', '15'], 1],
  ['Science', 'Which organelle is known as the powerhouse of the cell?', ['Nucleus', 'Ribosome', 'Mitochondrion', 'Golgi apparatus'], 2],
  ['General Knowledge', 'What is the capital city of the Philippines?', ['Cebu City', 'Davao City', 'Quezon City', 'Manila'], 3],
  ['English', 'Choose the word closest in meaning to “diligent.”', ['Careless', 'Hardworking', 'Uncertain', 'Joyful'], 1],
  ['Mathematics', 'What is 25% of 240?', ['50', '60', '70', '80'], 1],
  ['Science', 'What gas do plants absorb during photosynthesis?', ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], 2],
  ['General Knowledge', 'Who wrote Noli Me Tangere?', ['Andres Bonifacio', 'José Rizal', 'Emilio Aguinaldo', 'Apolinario Mabini'], 1],
]

const courseQuestions = [
  ['IT Fundamentals', 'Which component is considered the “brain” of a computer?', ['RAM', 'CPU', 'SSD', 'Monitor'], 1],
  ['Logic', 'What comes next: 2, 4, 8, 16, __?', ['18', '24', '30', '32'], 3],
  ['Computer Skills', 'Which keyboard shortcut is commonly used to copy text?', ['Ctrl + C', 'Ctrl + X', 'Ctrl + V', 'Ctrl + Z'], 0],
  ['IT Fundamentals', 'Which of these is an operating system?', ['Microsoft Word', 'Google Chrome', 'Windows', 'Adobe Photoshop'], 2],
]

const ExamPage = ({ go, course = false }: { go: (s: Screen) => void; course?: boolean }) => {
  const student = useStudent()
  const questions = course ? courseQuestions : entranceQuestions
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [seconds, setSeconds] = useState(29 * 60 + 14)
  const [modal, setModal] = useState(false)
  useEffect(() => { const timer = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000); return () => clearInterval(timer) }, [])
  const q = questions[current] 

 
const submit = async () => {
  const score = questions.filter(
    (q, i) => answers[i] === q[3]
  ).length

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/save-exam-result`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          application_number: student.applicationNumber,
          exam_type: course ? 'course' : 'entrance',
          score: score,
          total_questions: questions.length,
        }),
      }
    )

    const data = await response.json()

    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Unable to save exam result.')
    }

    localStorage.setItem(
      course ? 'courseScore' : 'entranceScore',
      String(score)
    )

    setModal(false)
    go(course ? 'course-result' : 'entrance-result')
    window.scrollTo(0, 0)

  } catch (error) {
    alert(
      error instanceof Error
        ? error.message
        : 'Something went wrong while saving your exam.'
    )
  }
}

  return <AppFrame go={go} active="Examinations">
    <div className="exam-page-wrap">
      <div className="exam-bar"><div><span className="eyebrow">{course ? 'COURSE EXAMINATION' : 'ENTRANCE EXAMINATION'}</span><h2>{course ? student.course : 'General Admission Test'}</h2></div><div className="timer"><Icon name="clock" /><span><small>TIME REMAINING</small><b>{String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}</b></span></div></div>
      <div className="exam-progress"><div><span>Question {current + 1} of {questions.length}</span><b>{Math.round(((current + 1) / 20) * 100)}% complete</b></div><i><span style={{ width: `${((current + 1) / 20) * 100}%` }} /></i></div>
      <div className="exam-layout"><div className="question-card"><div className="question-meta"><Badge tone="blue">{q[0]}</Badge><span>Choose one answer</span></div><h1><span>{current + 1}.</span> {q[1]}</h1><div className="answers">{(q[2] as string[]).map((a, i) => <button key={a} className={answers[current] === i ? 'selected' : ''} onClick={() => setAnswers({ ...answers, [current]: i })}><span>{String.fromCharCode(65 + i)}</span><b>{a}</b>{answers[current] === i && <i><Icon name="check" size={15} /></i>}</button>)}</div><div className="question-actions"><Button variant="secondary" disabled={current === 0} onClick={() => setCurrent(Math.max(0, current - 1))}>← Previous</Button>{current < questions.length - 1
  ? <Button onClick={() => setCurrent(current + 1)}>Next Question <Icon name="arrow" size={17} /></Button>
  : <Button onClick={() => setModal(true)}>Submit Exam</Button>}</div></div>
        <aside className="question-nav"><h3>Question Navigator</h3><div className="nav-legend"><span><i className="done" /> Answered</span><span><i className="now" /> Current</span></div><div className="number-grid">{Array.from({ length: questions.length }, (_, i) => <button key={i} className={`${i === current ? 'current' : ''} ${answers[i] !== undefined ? 'answered' : ''}`} onClick={() => setCurrent(i)}>{i + 1}</button>)}</div><div className="answered-count"><span><b>{Object.keys(answers).length}</b> answered</span><span><b>{questions.length - Object.keys(answers).length}</b> remaining</span></div><Button variant="secondary" onClick={() => setModal(true)}>Submit Exam</Button></aside>
      </div>
    </div>
    {modal && <Modal title="Submit your examination?" onClose={() => setModal(false)}><p>You have answered <b>{Object.keys(answers).length} of {questions.length} questions</b>. Once submitted, you will not be able to change your answers.</p><div className="modal-warning">Please review any unanswered questions before submitting.</div><div className="modal-actions"><Button variant="secondary" onClick={() => setModal(false)}>Review Answers</Button><Button onClick={submit}>Yes, Submit Exam</Button></div></Modal>}
  </AppFrame>
}

const Modal = ({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) => <div className="modal-backdrop"><div className="modal"><button className="modal-close" onClick={onClose}><Icon name="x" /></button><div className="modal-icon"><Icon name="document" /></div><h2>{title}</h2>{children}</div></div>

const ResultPage = ({ go }: { go: (s: Screen) => void }) => {
  const student = useStudent()
  const [score] = useState(
  Number(localStorage.getItem('entranceScore') || 0)
)
  const result = score < 5 ? 'failed' : score < 7 ? 'low' : 'high'
  return <AppFrame go={go} active="Examinations"><main className="center-page result-page"><div className={`result-card result-${result}`}><div className="result-ring"><div><b>{score}</b><span>/ 8</span></div></div><Badge tone={result === 'failed' ? 'red' : result === 'low' ? 'green' : 'gold'}>{result === 'failed' ? 'FAILED' : result === 'low' ? 'PASSED' : 'PASSED — HIGH SCORE'}</Badge><h1>{result === 'failed' ? 'Keep moving forward.' : result === 'low' ? 'Congratulations, you passed!' : `Excellent work${student.firstName ? `, ${student.firstName}` : ''}!`}</h1><p>{result === 'failed' ? 'Sorry, you did not reach the passing score. You cannot proceed with your application.' : result === 'low' ? 'Congratulations! You passed. You can apply for Non-Board Courses only.' : 'Excellent! You can apply for any course, including Board Courses and Non-Board Courses.'}</p><div className="result-metrics"><div><small>YOUR SCORE</small><b>{score}/8</b></div><div><small>PERCENTAGE</small><b>{Math.round((score / 8) * 100)}%</b></div><div><small>PASSING SCORE</small><b>5/8</b></div></div>{result === 'failed' ? <Button variant="secondary" onClick={() => go('home')}><Icon name="home" size={18} /> Back to Home</Button> : <Button onClick={() => go('notifications')}>Continue <Icon name="arrow" size={18} /></Button>}</div></main></AppFrame>
}

const Notifications = ({ go }: { go: (s: Screen) => void }) => {
  const student = useStudent()
  const score = Number(localStorage.getItem('entranceScore') || 0)
  const passed = score >= 5
  const highScore = score >= 7

return (
    <AppFrame go={go} active="Notifications">
      <div className="content-wrap">
        <PageTitle title="Notifications" text="Stay updated on your application progress." />

        <div className="notification-list">
          <div className="notification-item unread">
            <div className="notification-symbol">
              <Icon name={passed ? 'check' : 'clock'} />
            </div>
            <div>
              <h3>{passed ? 'You passed the Entrance Examination!' : 'Entrance Examination Result'}</h3>
              <Badge tone={passed ? 'green' : 'red'}>
                {passed ? 'PASSED' : 'FAILED'}
              </Badge>
              <p>
                Your score is {score}/8.
                {passed
                  ? highScore
                    ? ' You can apply for Board and Non-Board Courses.'
                    : ' You can apply for Non-Board Courses only.'
                  : ' You cannot proceed to course application.'}
              </p>

              {passed && (
                <Button onClick={() => go('course-application')}>
                  Go to Course Application
                  <Icon name="arrow" size={17} />
                </Button>
              )}
            </div>
          </div>

          <div className="notification-item">
            <div className="notification-symbol neutral">
              <Icon name="document" />
            </div>
            <div>
              <h3>Application received</h3>
              <p>Your student application {student.applicationNumber || '—'} was successfully submitted.</p>
            </div>
          </div>
        </div>
      </div>
    </AppFrame>
  )
}

const boardCourses = ['BS Nursing', 'BS Education', 'BS Civil Engineering', 'BS Accountancy']
const nonBoardCourses = ['BS Information Technology', 'BS Business Administration', 'BS Hospitality Management', 'BS Criminology']

const CourseApplication = ({ go, onCourse }: { go: (s: Screen) => void; onCourse: (course: string, secondChoice: string, campus: string) => Promise<void>}) => {
  const student = useStudent()
  const score = Number(localStorage.getItem('entranceScore') || 0)
  const highScore = score >= 7
  const passed = score >= 5
  const [selected, setSelected] = useState(student.course || '')
  const [secondChoice, setSecondChoice] = useState('')
  const [campus, setCampus] = useState(student.campus)
  const submitCourse = async () => {
  if (!passed || !selected || !secondChoice || !campus) {
    alert('Please check your eligibility and complete your course selection.')
    return
  }

  await onCourse(selected, secondChoice, campus)
go('course-intro')
}
  return <AppFrame go={go} active="Course Application"><div className="content-wrap">
    <div className="course-heading"><PageTitle eyebrow="STEP 3 OF 5" title="Course Application" text="Choose the program that best fits your goals and future." /><div className="qualification"><Icon name="shield" /><span><small>ENTRANCE EXAM</small><b>{highScore ? 'High Score · All courses available' : 'Passed · Non-Board only'}</b></span></div></div>
    <div className="course-form">
      <section className="form-card"><div className="form-card-head"><span>01</span><div><h2>Applicant Details</h2><p>Your details are filled in from your registration.</p></div></div><div className="grid-3"><Input label="Student Name" value={fullName(student)} readOnly /><Input label="Application Number" value={student.applicationNumber} readOnly /><Select label="Campus" required options={['Talisay Campus', 'Alijis Campus', 'Fortune Towne Campus', 'Binalbagan Campus']} value={campus} onChange={setCampus} /></div></section>
      <section className="form-card"><div className="form-card-head"><span>02</span><div><h2>Select Your Preferred Courses</h2><p>Choose your first and second course choices.</p></div></div>
        <h3 className="course-group-title">Board Courses <Badge tone="gold">LICENSURE PROGRAMS</Badge></h3><div className="course-grid">{boardCourses.map(c => <CourseOption key={c} name={c} board locked={!highScore} selected={selected === c} onClick={() => highScore && setSelected(c)} />)}</div>
        <h3 className="course-group-title">Non-Board Courses <Badge tone="green">OPEN</Badge></h3><div className="course-grid">{nonBoardCourses.map(c => <CourseOption key={c} name={c} selected={selected === c} onClick={() => setSelected(c)} />)}</div>
        <div className="grid-2 course-selects"><Select label="First Course Choice" required options={[...boardCourses, ...nonBoardCourses]} value={selected} onChange={setSelected} /><Select label="Second Course Choice"
  required
  options={[...nonBoardCourses, ...(highScore ? boardCourses : [])].filter(c => c !== selected)}
  value={secondChoice}
  onChange={setSecondChoice}
/></div>
        <label className="field"><span>Why did you choose this course? <b>*</b></span><textarea placeholder="Tell us about your interest, goals, and what inspired your choice..." /></label>
      </section>
      <div className="form-actions"><Button variant="secondary" onClick={() => go('dashboard')}>Save as Draft</Button><Button onClick={submitCourse}>Submit Course Application <Icon name="arrow" size={17} /></Button></div>
    </div>
  </div></AppFrame>
}

const CourseOption = ({ name, board, locked, selected, onClick }: { name: string; board?: boolean; locked?: boolean; selected?: boolean; onClick: () => void }) => <button className={`course-option ${locked ? 'locked' : ''} ${selected ? 'selected' : ''}`} onClick={onClick}><div className="course-option-icon">{locked ? <Icon name="lock" /> : <Icon name="book" />}</div><span><b>{name}</b><small>{locked ? 'Not available for your score' : board ? 'Board Course' : 'Non-Board Course'}</small></span>{selected && <i><Icon name="check" size={14} /></i>}</button>

const CourseResult = ({ go }: { go: (s: Screen) => void }) => {
  const student = useStudent()
  const [passed, setPassed] = useState(true)
  return <AppFrame go={go} active="Examinations"><main className="center-page result-page"><div className={`result-card ${passed ? 'result-high' : 'result-failed'}`}><div className="result-ring small"><div>{passed ? <Icon name="check" size={45} /> : <Icon name="x" size={45} />}</div></div><Badge tone={passed ? 'green' : 'red'}>{passed ? 'COURSE EXAM PASSED' : 'COURSE EXAM FAILED'}</Badge><h1>{passed ? 'You’re ready for enrollment!' : 'You did not pass the course exam.'}</h1><p>{passed ? `You passed the ${student.course} course exam. Complete your enrollment requirements to secure your place.` : 'Your score did not reach the required passing mark. You may return to your dashboard or choose another eligible course.'}</p><div className="result-metrics"><div><small>YOUR SCORE</small><b>{passed ? '18/20' : '10/20'}</b></div><div><small>COURSE</small><b className="small-text">{student.course}</b></div></div>{passed ? <Button onClick={() => go('enrollment')}>Proceed to Enrollment <Icon name="arrow" size={18} /></Button> : <div className="button-row"><Button variant="secondary" onClick={() => go('dashboard')}>Back to Dashboard</Button><Button onClick={() => go('course-application')}>Choose Another Course</Button></div>}<button className="scenario-switch" onClick={() => setPassed(!passed)}>Preview {passed ? 'failed' : 'passed'} result</button></div></main></AppFrame>
}

const enrollmentSteps = ['Student Information', 'Scholarship', 'Clinic', 'OSAS', 'Confirmation']

const NoApplication = ({ go }: { go: (s: Screen) => void }) => <div className="empty-application"><div><Icon name="document" size={30} /></div><h2>No application yet</h2><p>Please register first to create your student record and begin the enrollment process.</p><Button onClick={() => go('register')}>Register Now <Icon name="arrow" size={17} /></Button></div>

const Enrollment = ({ go, payment, onPayment, initialStep = 0, profilePhoto, onProfilePhoto }: { go: (s: Screen) => void; payment: Payment; onPayment: (payment: Payment) => void; initialStep?: number; profilePhoto: UploadedFile | null; onProfilePhoto: (file: UploadedFile | null) => void }) => {
  const student = useStudent()
  const [step, setStep] = useState(initialStep)
  const [confirmed, setConfirmed] = useState(false)
  const [xrayUploaded, setXrayUploaded] = useState(false)
  const [method, setMethod] = useState<'GCash' | 'Maya'>(payment.method)
  const [sender, setSender] = useState(payment.sender || student.mobile)
  const [reference, setReference] = useState(payment.reference)
  const [processing, setProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(payment.paid)
  const [scholarshipType, setScholarshipType] = useState('None')
  const [height, setHeight] = useState('')
const [weight, setWeight] = useState('')
const [bloodType, setBloodType] = useState('')
const [medicalConditions, setMedicalConditions] = useState('')
const [allergies, setAllergies] = useState('')
const [emergencyContact, setEmergencyContact] = useState(student.mobile)
const [xrayDate, setXrayDate] = useState('')
const [clinicName, setClinicName] = useState('')
const [xrayResult, setXrayResult] = useState('Normal')
  
const next = async () => {
  if (step === 0 && !profilePhoto) return

  if (step === 3 && !payment.paid) return

  if (step < 4) {
    setStep(step + 1)
    window.scrollTo(0, 0)
    return
  }

  if (step === 4 && confirmed) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/submit-enrollment`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
  application_number: student.applicationNumber,
  scholarship_type: scholarshipType,
  payment_status: 'pending',

  // Clinic information
  height: height,
  weight: weight,
  blood_type: bloodType,
  medical_conditions: medicalConditions,
  allergies: allergies,
  emergency_contact: emergencyContact,
  xray_date: xrayDate,
  clinic_name: clinicName,
  xray_result: xrayResult,
}),
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Enrollment submission failed.')
      }

      alert(data.message)
      go('dashboard')
      window.scrollTo(0, 0)

    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'Something went wrong.'
      )
    }
  }
}

  const pay = () => {
    setProcessing(true)
    window.setTimeout(() => {
      const completed: Payment = {
        paid: true,
        method,
        sender: sender || student.mobile,
        reference: reference || `${method === 'GCash' ? 'GC' : 'MY'}-841029176`,
        receiptNumber: 'CHMSU-OR-2026-00001',
        paidAt: new Date().toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' }),
      }
      onPayment(completed)
      setProcessing(false)
      setPaymentSuccess(true)
    }, 1200)
  }
  if (!student.applicationNumber) return <AppFrame go={go} active="Enrollment"><div className="content-wrap"><NoApplication go={go} /></div></AppFrame>
  return <AppFrame go={go} active="Enrollment"><div className="content-wrap enrollment-wrap"><div className="enrollment-heading"><PageTitle title="Enrollment" text={`Enrolling: ${fullName(student)} — ${student.applicationNumber}`} /><Badge tone="blue">A.Y. 2026–2027</Badge></div>
    <div className="stepper">{enrollmentSteps.map((name, i) => <div className={`step ${i === step ? 'active' : ''} ${i < step ? 'complete' : ''}`} key={name}><div>{i < step ? <Icon name="check" size={18} /> : i + 1}</div><span><small>STEP {String(i + 1).padStart(2, '0')}</small><b>{name}</b></span>{i < 4 && <i />}</div>)}</div>
    <section className="enrollment-card"><div className="enrollment-card-head"><div><span>STEP {String(step + 1).padStart(2, '0')} OF 05</span><h2>{enrollmentSteps[step]}</h2><p>{['Review your personal and contact information before proceeding.', 'Select a scholarship and provide supporting documentation.', 'Complete your health profile for the university clinic.', 'Complete your student affairs clearance and agreement.', 'Review your enrollment details and submit your application.'][step]}</p></div><div className="large-step-number">0{step + 1}</div></div>
      {step === 0 && <div><div className="subheading-row"><h3 className="subheading">Personal Details <Badge tone="green">VERIFIED</Badge></h3><button onClick={() => go('register')}>Edit Information</button></div><div className="sync-label"><Icon name="lock" size={13} /> Information synced from your registration</div><div className="student-info-layout"><div><div className="review-grid">{[['Full Name', fullName(student)], ['Application Number', student.applicationNumber], ['Date of Birth', student.birthdate], ['Gender', student.gender], ['Email', student.email], ['Mobile Number', student.mobile], ['Complete Address', `${student.street}, Brgy. ${student.barangay}, ${student.city}, ${student.province}`], ['Nationality', student.nationality], ['Civil Status', student.civilStatus], ['Religion', student.religion]].map(([a, b]) => <div key={a}><small>{a}</small><b><Icon name="lock" size={11} /> {b}</b></div>)}</div><div className="info-message"><Icon name="check" /><span>Your information is complete and connected to this enrollment record.</span></div></div><aside className="id-photo-panel"><h3>2×2 ID Photo <b>*</b></h3><FileUpload title="2×2 ID Photo" subtitle="JPG or PNG · Maximum 2MB" imageOnly value={profilePhoto} onChange={onProfilePhoto} /><p>Use a clear photo with a plain background. No cap, no sunglasses.</p></aside></div></div>}
      {step === 1 && <div><h3 className="subheading">Scholarship Type</h3><div className="choice-grid">{['None', 'Academic', 'Government', 'Local'].map((x, i) => <label className="choice-card" key={x}><input
  type="radio"
  name="scholarship"
  value={x}
  checked={scholarshipType === x}
  onChange={() => setScholarshipType(x)}
/><span><b>{x}</b><small>{i === 0 ? 'I am not applying for a scholarship' : `${x} scholarship or grant`}</small></span></label>)}</div><FileUpload title="Upload scholarship document" optional /></div>}
     
{step === 2 && <div>
  <div className="synced-mini">
    <Icon name="lock" size={13} />
    <span>
      <b>{fullName(student)}</b>
      <small>{student.applicationNumber} · {student.course}</small>
    </span>
  </div>

  <div className="grid-3">
    <Input
      label="Height (cm)"
      required
      placeholder="160"
      value={height}
      onChange={setHeight}
    />

    <Input
      label="Weight (kg)"
      required
      placeholder="52"
      value={weight}
      onChange={setWeight}
    />

    <Select
      label="Blood Type"
      required
      options={['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−']}
      value={bloodType}
      onChange={setBloodType}
    />
  </div>

  <div className="grid-2 health-row">
    <Input
      label="Medical Conditions"
      placeholder="Type None if not applicable"
      value={medicalConditions}
      onChange={setMedicalConditions}
    />

    <Input
      label="Allergies"
      placeholder="Type None if not applicable"
      value={allergies}
      onChange={setAllergies}
    />
  </div>

  <div className="grid-2 health-row">
    <Input
      label="Emergency Contact Number"
      value={emergencyContact}
      onChange={setEmergencyContact}
    />
    <div />
  </div>

  <FileUpload title="Upload Medical Certificate" />

  <div className="xray-section">
    <div className="section-line">
      <div>
        <h3>Chest X-ray</h3>
        <p>Please upload a clear copy of your chest X-ray.</p>
      </div>

      <Badge tone={xrayUploaded ? 'green' : 'gold'}>
        {xrayUploaded ? 'UPLOADED' : 'PENDING'}
      </Badge>
    </div>

    <div className="grid-3">
      <Input
        label="X-ray Date"
        type="date"
        required
        value={xrayDate}
        onChange={setXrayDate}
      />

      <Input
        label="Clinic or Hospital Name"
        required
        placeholder="Clinic or hospital"
        value={clinicName}
        onChange={setClinicName}
      />

      <Select
        label="Result"
        required
        options={['Normal', 'With Findings']}
        value={xrayResult}
        onChange={setXrayResult}
      />
    </div>

    <FileUpload
      title="Upload Chest X-ray Result"
      subtitle="JPG, PNG or PDF · Maximum 5MB"
      onChange={file => setXrayUploaded(Boolean(file))}
    />

    {xrayUploaded && (
      <div className="verified-note">
        <Icon name="check" size={15} />
        File received and ready for clinic verification.
      </div>
    )}
  </div>
</div>}

      {step === 3 && <div><div className="synced-mini"><Icon name="lock" size={13} /><span><b>{fullName(student)}</b><small>{student.applicationNumber} · {student.course}</small></span></div><div className="clearance-box"><div><Icon name="shield" /><span><b>OSAS Clearance</b><small>No outstanding student affairs requirements found.</small></span></div><Badge tone="green">CLEARED</Badge></div><FileUpload title="Upload OSAS ID Photo" subtitle="JPG or PNG · Maximum 2MB" imageOnly /><label className="consent osas-agreement"><input type="checkbox" defaultChecked /><span>I have read and agree to the CHMSU Student Code of Conduct and university policies.</span></label><section className="payment-card"><div className="payment-heading"><div><span className="eyebrow">REQUIRED PAYMENT</span><h3>Student Insurance Fee</h3><p>One-time student protection coverage for A.Y. 2026–2027.</p></div><strong>₱150.00</strong></div>{processing ? <div className="payment-processing"><i /><h3>Processing payment...</h3><p>Please do not close or refresh this page.</p></div> : paymentSuccess ? <div className="payment-success"><div><Icon name="check" size={30} /></div><h3>Payment Successful</h3><p>Your ₱150.00 student insurance fee has been paid through {payment.method}.</p><b>{payment.receiptNumber}</b><Button onClick={() => go('receipt')}>View Official Receipt <Icon name="arrow" size={17} /></Button></div> : <><div className="payment-methods"><button className={method === 'GCash' ? 'selected' : ''} onClick={() => setMethod('GCash')}><span className="pay-logo gcash">G</span><span><b>GCash</b><small>Pay using your GCash wallet</small></span>{method === 'GCash' && <i><Icon name="check" size={13} /></i>}</button><button className={method === 'Maya' ? 'selected' : ''} onClick={() => setMethod('Maya')}><span className="pay-logo maya">M</span><span><b>Maya</b><small>Pay using your Maya wallet</small></span>{method === 'Maya' && <i><Icon name="check" size={13} /></i>}</button></div><div className="payment-details"><div className={`qr-code ${method.toLowerCase()}`}><span>{method}</span></div><div><span className="pay-to">SEND ₱150.00 TO</span><h3>{method === 'GCash' ? '0917 825 4100' : '0928 611 9372'}</h3><p>CHMSU Student Services</p><div className="grid-2"><label className="field"><span>Sender's Mobile Number <b>*</b></span><div className="input-wrap"><input value={sender} onChange={e => setSender(e.target.value)} placeholder={student.mobile || 'Enter sender mobile number'} /></div></label><label className="field"><span>Reference Number <b>*</b></span><div className="input-wrap"><input value={reference} onChange={e => setReference(e.target.value)} placeholder="Enter transaction ref." /></div></label></div></div></div><Button onClick={pay} disabled={!sender || !reference}>Pay ₱150.00</Button></>}</section></div>}
      {step === 4 && <div><div className="summary-list">{enrollmentSteps.slice(0, 4).map((x, i) => <div key={x}><span><i><Icon name="check" size={14} /></i><b>{x}</b></span><small>{['Information synced from registration', 'Scholarship information completed', 'Health profile complete · X-ray uploaded', `Insurance Fee Paid ₱150.00 · ${payment.receiptNumber}`][i]}</small><button onClick={() => setStep(i)}>View</button></div>)}</div><div className="confirmation-box"><label className="consent"><input type="checkbox" checked={confirmed} onChange={e => setConfirmed(e.target.checked)} /><span><b>I confirm that all information is true and correct.</b><small>I understand that providing false information may result in the cancellation of my enrollment.</small></span></label></div></div>}
      <div className="enrollment-actions"><Button variant="secondary" onClick={() => step === 0 ? go('course-result') : setStep(step - 1)}>← Back</Button><div><span>Step {step + 1} of 5</span><Button onClick={next} disabled={(step === 0 && !profilePhoto) || (step === 3 && !payment.paid) || (step === 4 && !confirmed)}>{step === 0 && !profilePhoto ? 'Upload 2×2 photo to continue' : step === 3 && !payment.paid ? 'Please pay the insurance fee first' : step === 4 ? 'Submit Enrollment' : 'Save & Continue'} {!(step === 0 && !profilePhoto) && !(step === 3 && !payment.paid) && <Icon name={step === 4 ? 'check' : 'arrow'} size={17} />}</Button></div></div>
    </section>
  </div></AppFrame>
}

const FileUpload = ({ title, subtitle = 'PDF, JPG or PNG · Maximum 5MB', optional = false, imageOnly = false, value, onChange }: { title: string; subtitle?: string; optional?: boolean; imageOnly?: boolean; value?: UploadedFile | null; onChange?: (file: UploadedFile | null) => void }) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [ownFile, setOwnFile] = useState<UploadedFile | null>(null)
  const [error, setError] = useState('')
  const file = value === undefined ? ownFile : value
  const update = (next: UploadedFile | null) => { setOwnFile(next); onChange?.(next) }
  const selectFile = (selected?: File) => {
    if (!selected) return
    const validType = imageOnly ? ['image/jpeg', 'image/png'].includes(selected.type) : ['image/jpeg', 'image/png', 'application/pdf'].includes(selected.type)
    const maxSize = imageOnly ? 2 : 5
    if (!validType || selected.size > maxSize * 1024 * 1024) {
      setError(imageOnly ? 'Only JPG or PNG up to 2MB is allowed.' : `Only JPG, PNG or PDF up to ${maxSize}MB is allowed.`)
      return
    }
    setError('')
    const reader = new FileReader()
    reader.onload = () => update({ url: String(reader.result), name: selected.name })
    reader.readAsDataURL(selected)
  }
  return <div className={`file-upload ${imageOnly ? 'image-upload' : ''} ${error ? 'upload-error' : ''}`}><input ref={inputRef} type="file" hidden accept={imageOnly ? '.jpg,.jpeg,.png' : '.jpg,.jpeg,.png,.pdf'} onChange={e => selectFile(e.target.files?.[0])} />{file ? <><div className="file-preview">{file.url.startsWith('data:image') ? <img src={file.url} alt="Upload preview" /> : <Icon name="document" size={30} />}</div><span><b>{title}</b><small>{file.name}</small></span><div className="file-actions"><button type="button" onClick={() => inputRef.current?.click()}>Change {imageOnly ? 'Photo' : 'File'}</button><button type="button" onClick={() => update(null)}>Remove</button></div></> : <><div className="upload-placeholder"><Icon name={imageOnly ? 'camera' : 'upload'} /></div><span><b>{title} {optional && <small>(Optional)</small>}</b><small>{imageOnly ? 'No photo yet' : subtitle}</small></span><Button variant="secondary" onClick={() => inputRef.current?.click()}>Choose File</Button></>}{error && <small className="upload-error-text">{error}</small>}</div>
}

const ReceiptPage = ({ go, payment }: { go: (s: Screen) => void; payment: Payment }) => {
  const student = useStudent()
  const printReceipt = () => window.print()
  if (!student.applicationNumber || !payment.paid) return <AppFrame go={go} active="Enrollment"><div className="content-wrap"><NoApplication go={go} /></div></AppFrame>
  return <AppFrame go={go} active="Enrollment" hideRecord><div className="receipt-page"><div className="receipt-toolbar"><button onClick={() => go('enrollment')}>← Back to Enrollment</button><div><Button variant="secondary" onClick={printReceipt}><Icon name="document" size={17} /> Download PDF</Button><Button onClick={printReceipt}><Icon name="document" size={17} /> Print Receipt</Button></div></div><article className="official-receipt"><header><Logo /><div><span>OFFICIAL RECEIPT</span><b>{payment.receiptNumber}</b></div></header><div className="receipt-rule"><span>CARLOS HILADO MEMORIAL STATE UNIVERSITY</span><small>Talisay City, Negros Occidental · TIN 000-123-456-000</small></div><div className="receipt-meta"><div><small>DATE & TIME</small><b>{payment.paidAt}</b></div><div><small>ACADEMIC YEAR</small><b>2026–2027</b></div></div><section className="receipt-student"><h3>RECEIVED FROM</h3><div><span><small>STUDENT NAME</small><b>{fullName(student)}</b></span><span><small>APPLICATION NUMBER</small><b>{student.applicationNumber}</b></span><span><small>COURSE</small><b>{student.course}</b></span></div></section><table><thead><tr><th>PAYMENT DESCRIPTION</th><th>PAYMENT METHOD</th><th>REFERENCE NUMBER</th><th>AMOUNT</th></tr></thead><tbody><tr><td><b>Student Insurance Fee</b><small>Student protection coverage</small></td><td>{payment.method}</td><td>{payment.reference}</td><td><b>₱150.00</b></td></tr></tbody></table><div className="receipt-total"><div className="paid-stamp"><Icon name="check" size={19} /> PAID</div><div><span>TOTAL AMOUNT PAID</span><strong>₱150.00</strong></div></div><footer><p>This is a system-generated official receipt. No signature is required.</p><div><span>CHMSU Enrollment System</span><span>admissions@chmsu.edu.ph</span></div></footer></article><div className="receipt-continue"><p>A copy of this receipt is available anytime from your Student Dashboard.</p><Button onClick={() => go('enrollment')}>Continue to Confirmation <Icon name="arrow" size={17} /></Button></div></div></AppFrame>
}

const AppFrame = ({ go, active, children, hideRecord = false }: { go: (s: Screen) => void; active: string; children: React.ReactNode; hideRecord?: boolean }) => {
  const student = useStudent()
  return <div className="app-frame"><Header go={go} loggedIn />{!hideRecord && <StudentRecordBar student={student} />}<div className="app-body"><aside className="sidebar"><nav>{[['grid', 'Dashboard', 'dashboard'], ['document', 'My Application', 'register'], ['book', 'Course Application', 'course-application'], ['clock', 'Examinations', 'entrance-intro'], ['check', 'Enrollment', 'enrollment'], ['bell', 'Notifications', 'notifications']].map(([icon, label, screen]) => <button key={label} className={active === label ? 'active' : ''} onClick={() => go(screen as Screen)}><Icon name={icon as IconName} /><span>{label}</span>{label === 'Notifications' && <i />}</button>)}</nav><div className="sidebar-help"><Icon name="mail" /><b>Need help?</b><span>Contact Admissions</span></div></aside><main className="app-main">{children}</main></div></div>
}

const Dashboard = ({ go, payment, profilePhoto }: { go: (s: Screen) => void; payment: Payment; profilePhoto: UploadedFile | null }) => {
  const student = useStudent()
  const journey = [
    ['Entrance Examination Application', 'Submitted March 17, 2026', 'Submitted'],
    ['Entrance Examination', 'Score: 17/20 · Passing: 12/20', 'Passed'],
    ['Course Application', student.course, 'Submitted'],
    ['Course Examination', 'Score: 18/20 · Passing: 12/20', 'Passed'],
    ['Enrollment', 'Clinic: X-ray Verified · Confirmation No. CHMSU-ENR-2026-00001', 'Completed'],
  ]
  if (!student.applicationNumber) return <AppFrame go={go} active="Dashboard"><div className="content-wrap"><PageTitle title="Student Dashboard" text="Track your application and enrollment status at a glance." /><NoApplication go={go} /></div></AppFrame>
  return <AppFrame go={go} active="Dashboard"><div className="content-wrap dashboard"><div className="dashboard-title"><PageTitle title="Student Dashboard" text="Track your application and enrollment status at a glance." /><label>Viewing <select><option>{student.firstName} {student.lastName} — {student.applicationNumber}</option></select></label></div>
    <section className="profile-card"><div className={`profile-avatar ${profilePhoto ? 'has-photo' : ''}`}>{profilePhoto ? <img src={profilePhoto.url} alt={fullName(student)} /> : `${student.firstName[0]}${student.lastName[0]}`}</div><div className="profile-main"><span><h2>{fullName(student)}</h2><Badge tone="green">ENROLLED</Badge></span><p>{student.applicationNumber} · {student.course}</p><div><span><Icon name="mail" size={16} /> {student.email}</span><span><Icon name="home" size={16} /> {student.city}, {student.nationality}</span></div></div><div className="submitted"><small>SUBMITTED</small><b>March 17, 2026</b></div></section>
    <div className="dashboard-grid"><section className="journey-card"><div className="card-title"><div><span className="eyebrow">YOUR PROGRESS</span><h2>Application Journey</h2></div><Badge tone="green">5 OF 5 COMPLETE</Badge></div><div className="timeline">{journey.map(([title, detail, status], i) => <div className="timeline-item" key={title}><div className="timeline-marker"><Icon name="check" size={16} />{i < 4 && <i />}</div><div><h3>{title}</h3><p>{detail}</p></div><Badge tone="green">{status}</Badge></div>)}</div></section>
      <aside className="dashboard-side"><section className="complete-card"><div className="complete-icon"><Icon name="check" size={26} /></div><span className="eyebrow">ENROLLMENT COMPLETED</span><h2>You're officially a CHMSU student!</h2><p>Your enrollment application has been submitted successfully.</p><div><small>CONFIRMATION NUMBER</small><b>CHMSU-ENR-2026-00001</b></div></section><section className="payment-info-card"><div className="card-title"><div><span className="eyebrow">PAYMENT INFORMATION</span><h2>Student Insurance Fee</h2></div><Badge tone={payment.paid ? 'green' : 'gold'}>{payment.paid ? 'PAID' : 'PENDING'}</Badge></div><strong>₱150.00</strong><div><span>Payment Method</span><b>{payment.paid ? payment.method : '—'}</b></div><div><span>Receipt Number</span><b>{payment.receiptNumber || '—'}</b></div><Button variant="secondary" disabled={!payment.paid} onClick={() => go('receipt')}>View / Print Receipt</Button></section><section className="quick-card"><div className="card-title"><h2>Quick Information</h2></div>{[['Gender', student.gender], ['Age', `${student.age} years old`], ['Civil Status', student.civilStatus], ['Religion', student.religion]].map(([a, b]) => <div key={a}><span>{a}</span><b>{b}</b></div>)}</section></aside>
    </div>
  </div></AppFrame>
}

const Login = ({ go }: { go: (s: Screen) => void }) => <div className="auth-page"><div className="auth-brand"><Logo /><div><span className="eyebrow">WELCOME BACK</span><h1>Your future is<br />waiting for you.</h1><p>Sign in to continue your CHMSU application and track every step of your enrollment journey.</p></div><small>© 2026 Carlos Hilado Memorial State University</small></div><div className="auth-form-wrap"><button className="back-link" onClick={() => go('home')}>← Back to home</button><form className="auth-form" onSubmit={e => { e.preventDefault(); go('dashboard') }}><h2>Sign in to your account</h2><p>Enter the credentials you used during registration.</p><Input label="Application Number or Email" required placeholder="Enter your application number or email" /><Input label="Password" required type="password" placeholder="Enter your password" /><div className="auth-options"><label><input type="checkbox" /> Remember me</label><button type="button">Forgot password?</button></div><Button type="submit">Sign In <Icon name="arrow" size={18} /></Button><div className="divider"><span>New to CHMSU?</span></div><Button variant="secondary" onClick={() => go('register')}>Create an application</Button><button type="button" className="admin-link" onClick={() => go('admin')}>Registrar / Admin access</button></form></div></div>

const Admin = ({ go }: { go: (s: Screen) => void }) => {
  const data = [
    ['MS', 'Maria Santos', 'CHMSU-2026-001', '17/20', '18/20', 'Enrolled'],
    ['JR', 'Juan Dela Cruz', 'CHMSU-2026-002', '14/20', '—', 'Passed'],
    ['AL', 'Andrea Lim', 'CHMSU-2026-003', '10/20', '—', 'Failed'],
    ['PC', 'Paolo Cruz', 'CHMSU-2026-004', '19/20', '16/20', 'Enrolled'],
    ['SB', 'Sofia Bautista', 'CHMSU-2026-005', '15/20', '13/20', 'Passed'],
  ]
  return <div className="admin-page"><aside className="admin-sidebar"><Logo /><nav><button className="active"><Icon name="grid" /> Overview</button><button><Icon name="user" /> Applicants</button><button><Icon name="document" /> Examinations</button><button><Icon name="book" /> Programs</button></nav><button onClick={() => go('login')}>← Sign out</button></aside><main className="admin-main"><header><div><span className="eyebrow">REGISTRAR PORTAL</span><h1>Applicants <Badge tone="gray">SAMPLE DATA</Badge></h1></div><div className="mini-profile"><div>RA</div><span><b>Registrar Admin</b><small>Admissions Office</small></span></div></header><div className="admin-stats">{[['Total Applicants', '1,284', '+12%'], ['Passed Entrance Exam', '946', '74%'], ['For Enrollment', '318', '25%'], ['Enrolled', '672', '52%']].map(([a, b, c], i) => <div key={a}><span className={`admin-stat-icon s${i}`}><Icon name={i === 0 ? 'user' : i === 1 ? 'check' : i === 2 ? 'document' : 'book'} /></span><p>{a}</p><b>{b}</b><small>{c}</small></div>)}</div><section className="applicants-card"><div className="table-head"><div><h2>All Applicants</h2><p>Sample data for registrar demonstration only.</p></div><label className="search"><Icon name="search" /><input placeholder="Search name or application no." /></label><select><option>All Status</option><option>Passed</option><option>Failed</option><option>Enrolled</option></select></div><div className="table-scroll"><table><thead><tr><th>APPLICANT</th><th>APPLICATION NO.</th><th>ENTRANCE EXAM</th><th>COURSE EXAM</th><th>STATUS</th><th /></tr></thead><tbody>{data.map(([initials, name, no, e, c, status]) => <tr key={no}><td><span className="table-avatar">{initials}</span><b>{name}</b></td><td>{no}</td><td>{e}</td><td>{c}</td><td><Badge tone={status === 'Failed' ? 'red' : status === 'Passed' ? 'blue' : 'green'}>{status}</Badge></td><td><button><Icon name="eye" /></button></td></tr>)}</tbody></table></div></section></main></div>
}


export default function App() {
  const [screen, setScreen] = useState<Screen>('home')

  const [student, setStudent] = useState<Student>(() => {
    try {
      const savedStudent = JSON.parse(
        localStorage.getItem('chmsu-student-v2') || '{}'
      )

      return {
        ...defaultStudent,
        ...savedStudent,
      }
    } catch {
      return defaultStudent
    }
  })


  const [password, setPassword] = useState('')
const [confirmPassword, setConfirmPassword] = useState('')

  // Keep the rest of your existing App component below this line.

  const [payment, setPayment] = useState<Payment>(() => {
    const fallback: Payment = { paid: false, method: 'GCash', sender: '', reference: '', receiptNumber: '', paidAt: '' }
    try { return JSON.parse(localStorage.getItem('chmsu-payment-v2') || '') || fallback } catch { return fallback }
  })
  const saveStudent = (next: Student) => { setStudent(next); localStorage.setItem('chmsu-student-v2', JSON.stringify(next)) }
  const savePayment = (next: Payment) => { setPayment(next); localStorage.setItem('chmsu-payment-v2', JSON.stringify(next)) }
  const [profilePhoto, setProfilePhoto] = useState<UploadedFile | null>(() => {
    try { return JSON.parse(localStorage.getItem('chmsu-profile-photo') || 'null') } catch { return null }
  })
  const saveProfilePhoto = (file: UploadedFile | null) => {
    setProfilePhoto(file)
    try {
      if (file) localStorage.setItem('chmsu-profile-photo', JSON.stringify(file))
      else localStorage.removeItem('chmsu-profile-photo')
    } catch { /* Keep the current-session preview if browser storage is full. */ }
  }
  const go = (s: Screen) => { setScreen(s); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const pages = useMemo<Record<Screen, React.ReactNode>>(() => ({
    home: <HomePage go={go} />,
    register: <Registration go={go} student={student} onSave={saveStudent} />,
    registered: <SuccessPage go={go} />,
    'entrance-intro': <ExamIntro go={go} />,
    'entrance-exam': <ExamPage go={go} />,
    'entrance-result': <ResultPage go={go} />,
    notifications: <Notifications go={go} />,
    'course-application': <CourseApplication
  go={go}
  onCourse={async (course, secondChoice, campus) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/submit-course`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        application_number: student.applicationNumber,
        course,
        second_choice: secondChoice,
        campus,
      }),
    })

    const data = await response.json()

    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Unable to save course application.')
    }

    saveStudent({ ...student, course, secondChoice, campus })
  } catch (error) {
    alert(error instanceof Error ? error.message : 'Something went wrong.')
    throw error
  }
}}
/>,
    'course-intro': <ExamIntro go={go} course />,
    'course-exam': <ExamPage go={go} course />,
    'course-result': <CourseResult go={go} />,
    enrollment: <Enrollment go={go} payment={payment} onPayment={savePayment} initialStep={payment.paid ? 4 : 0} profilePhoto={profilePhoto} onProfilePhoto={saveProfilePhoto} />,
    receipt: <ReceiptPage go={go} payment={payment} />,
    dashboard: <Dashboard go={go} payment={payment} profilePhoto={profilePhoto} />,
    login: <Login go={go} />,
    admin: <Admin go={go} />,
  }), [screen, student, payment, profilePhoto])
  return <StudentContext.Provider value={student}>{pages[screen]}</StudentContext.Provider>
}
