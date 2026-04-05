'use client'

import { useState, useEffect } from 'react'
import { 
  Users, 
  UserCheck, 
  GraduationCap, 
  BookOpen, 
  FileText, 
  UserCircle, 
  BarChart3, 
  ArrowRightLeft,
  Mail, 
  MessageCircle,
  School,
  Sparkles,
  ChevronDown,
  Menu,
  X,
  Loader2,
  ExternalLink,
  Building2,
  LogIn,
  Save,
  CheckCircle,
  Download,
  FileDown,
  Search
} from 'lucide-react'

// Types
interface StudentData {
  kelas: string
  lakiLaki: number
  perempuan: number
  total: number
}

interface RekapResponse {
  success: boolean
  data: StudentData[]
  totals: StudentData
  lastUpdate: string
}

interface JurusanKelasData {
  jurusan: string
  tingkat: string
  rombel: number
  lakiLaki: number
  perempuan: number
  total: number
}

interface TingkatData {
  tingkat: string
  jurusanList: JurusanKelasData[]
  totalRombel: number
  totalLakiLaki: number
  totalPerempuan: number
  totalSiswa: number
}

interface JurusanResponse {
  success: boolean
  type: string
  data: TingkatData[]
  lastUpdate: string
}

interface KGBUserData {
  nip: string
  nama: string
}

// Daftar Rombel untuk Absen Siswa
const rombelList = [
  '10 AKL 1', '10 AKL 2', '10 AKL 3',
  '10 Kuliner 1', '10 Kuliner 2',
  '10 MPLB 1', '10 MPLB 2', '10 MPLB 3',
  '10 PMS 1', '10 PMS 2', '10 PMS 3',
  '10 TJKT 1', '10 TJKT 2', '10 TJKT 3',
  '10 ULP',
  '11 AKL 1', '11 AKL 2', '11 AKL 3', '11 AKL 4',
  '11 Kuliner 1', '11 Kuliner 2',
  '11 MPLB 1', '11 MPLB 2', '11 MPLB 3', '11 MPLB 4',
  '11 PMS 1', '11 PMS 2', '11 PMS 3',
  '11 TJKT 1', '11 TJKT 2', '11 TJKT 3', '11 TJKT 4',
  '11 ULP',
  '12 AKL 1', '12 AKL 2', '12 AKL 3',
  '12 Kuliner 1', '12 Kuliner 2',
  '12 MPLB 1', '12 MPLB 2', '12 MPLB 3',
  '12 PMS 1', '12 PMS 2',
  '12 TJKT 1', '12 TJKT 2', '12 TJKT 3',
  '12 ULP'
]

// Daftar Golongan PNS dan PPPK
const golonganList = [
  // Golongan PNS
  { value: 'I/a', label: 'I/a', group: 'PNS' },
  { value: 'I/b', label: 'I/b', group: 'PNS' },
  { value: 'I/c', label: 'I/c', group: 'PNS' },
  { value: 'I/d', label: 'I/d', group: 'PNS' },
  { value: 'II/a', label: 'II/a', group: 'PNS' },
  { value: 'II/b', label: 'II/b', group: 'PNS' },
  { value: 'II/c', label: 'II/c', group: 'PNS' },
  { value: 'II/d', label: 'II/d', group: 'PNS' },
  { value: 'III/a', label: 'III/a', group: 'PNS' },
  { value: 'III/b', label: 'III/b', group: 'PNS' },
  { value: 'III/c', label: 'III/c', group: 'PNS' },
  { value: 'III/d', label: 'III/d', group: 'PNS' },
  { value: 'IV/a', label: 'IV/a', group: 'PNS' },
  { value: 'IV/b', label: 'IV/b', group: 'PNS' },
  { value: 'IV/c', label: 'IV/c', group: 'PNS' },
  { value: 'IV/d', label: 'IV/d', group: 'PNS' },
  { value: 'IV/e', label: 'IV/e', group: 'PNS' },
  // Golongan PPPK
  { value: 'I', label: 'I', group: 'PPPK' },
  { value: 'II', label: 'II', group: 'PPPK' },
  { value: 'III', label: 'III', group: 'PPPK' },
  { value: 'IV', label: 'IV', group: 'PPPK' },
  { value: 'V', label: 'V', group: 'PPPK' },
  { value: 'VI', label: 'VI', group: 'PPPK' },
  { value: 'VII', label: 'VII', group: 'PPPK' },
  { value: 'VIII', label: 'VIII', group: 'PPPK' },
  { value: 'IX', label: 'IX', group: 'PPPK' },
  { value: 'X', label: 'X', group: 'PPPK' },
  { value: 'XI', label: 'XI', group: 'PPPK' },
  { value: 'XII', label: 'XII', group: 'PPPK' },
  { value: 'XIII', label: 'XIII', group: 'PPPK' },
  { value: 'XIV', label: 'XIV', group: 'PPPK' },
  { value: 'XV', label: 'XV', group: 'PPPK' },
]

// Data statistik default
const defaultStats = [
  { 
    label: 'Guru', 
    value: 85, 
    suffix: '',
    icon: Users, 
    gradient: 'from-emerald-400 to-green-500',
    bgGradient: 'from-emerald-500/20 to-green-500/10',
    description: 'Tenaga Pendidik',
    href: 'https://rekap-gtk.vercel.app/'
  },
  { 
    label: 'Tendik', 
    value: 32, 
    suffix: '',
    icon: UserCheck, 
    gradient: 'from-cyan-400 to-teal-500',
    bgGradient: 'from-cyan-500/20 to-teal-500/10',
    description: 'Tenaga Kependidikan',
    href: null
  },
  { 
    label: 'Siswa', 
    value: 0, 
    suffix: '',
    icon: GraduationCap, 
    gradient: 'from-amber-400 to-orange-500',
    bgGradient: 'from-amber-500/20 to-orange-500/10',
    description: 'Peserta Didik',
    href: null
  },
  { 
    label: 'Rombel', 
    value: 0, 
    suffix: '',
    icon: BookOpen, 
    gradient: 'from-violet-400 to-purple-500',
    bgGradient: 'from-violet-500/20 to-purple-500/10',
    description: 'Rombongan Belajar',
    href: null
  },
]

// Data layanan
const services = [
  {
    title: 'Input KGB/Kenaikan Pangkat',
    description: 'Layanan input dan pengelolaan data Kenaikan Gaji Berkala dan Kenaikan Pangkat untuk Guru dan Tendik',
    icon: FileText,
    gradient: 'from-emerald-400 to-green-500',
    features: ['Lihat Data'],
    href: null,
    clickableFeatures: ['Lihat Data'],
    showModal: true,
    isKGB: true
  },
  {
    title: 'Absen Siswa',
    description: 'Download file absensi siswa per rombongan belajar dalam format digital',
    icon: FileDown,
    gradient: 'from-rose-400 to-pink-500',
    features: ['47 Rombel', 'Download Excel', 'Siap Cetak'],
    href: null,
    clickableFeatures: [],
    showModal: true,
    isAbsen: true
  },
  {
    title: 'Profil Dapodik',
    description: 'Download file profil Dapodik berdasarkan NIP dari Google Drive',
    icon: UserCircle,
    gradient: 'from-cyan-400 to-teal-500',
    features: ['Input NIP', 'Download File', 'Data Akurat'],
    href: null,
    clickableFeatures: [],
    showModal: true,
    isKGB: false,
    isProfil: true
  },
  {
    title: 'Rekap Siswa',
    description: 'Rekapitulasi data siswa per kelas, jurusan, dan tahun ajaran',
    icon: BarChart3,
    gradient: 'from-amber-400 to-orange-500',
    features: ['Per Kelas', 'Per Jurusan'],
    href: null,
    clickableFeatures: ['Per Kelas', 'Per Jurusan'],
    showModal: true,
    isKGB: false
  },
]

export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [stats, setStats] = useState(defaultStats)
  const [counters, setCounters] = useState(defaultStats.map(() => 0))
  const [statsLoaded, setStatsLoaded] = useState(false)
  
  // Initial Login Screen
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [checkingAuth, setCheckingAuth] = useState(true)
  const [initialLoginNip, setInitialLoginNip] = useState('')
  const [initialLoginLoading, setInitialLoginLoading] = useState(false)
  const [initialLoginError, setInitialLoginError] = useState<string | null>(null)
  
  // Siswa detail data
  const [siswaDetail, setSiswaDetail] = useState({ lakiLaki: 0, perempuan: 0, total: 0 })
  const [modalSiswaOpen, setModalSiswaOpen] = useState(false)
  
  // Modal Per Kelas
  const [modalOpen, setModalOpen] = useState(false)
  const [rekapData, setRekapData] = useState<RekapResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  // Modal Per Jurusan
  const [modalJurusanOpen, setModalJurusanOpen] = useState(false)
  const [jurusanData, setJurusanData] = useState<JurusanResponse | null>(null)
  const [loadingJurusan, setLoadingJurusan] = useState(false)
  const [errorJurusan, setErrorJurusan] = useState<string | null>(null)

  // KGB User Data (set after initial login)
  const [kgbUser, setKgbUser] = useState<KGBUserData | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)

  // KGB Form Modal
  const [modalKGBFormOpen, setModalKGBFormOpen] = useState(false)
  const [kgbFormLoading, setKgbFormLoading] = useState(false)
  const [kgbFormError, setKgbFormError] = useState<string | null>(null)
  const [kgbFormSuccess, setKgbFormSuccess] = useState(false)
  const [kgbForm, setKgbForm] = useState({
    gol: '',
    no_sk: '',
    tgl_sk: '',
    TMT_kgb: '',
    masa_kerja_tahun: '',
    masa_kerja_bln: '',
    gaji_pokok: ''
  })

  // Modal Pilihan KGB atau Pangkat
  const [modalPilihanOpen, setModalPilihanOpen] = useState(false)
  const [selectedType, setSelectedType] = useState<'kgb' | 'pangkat' | null>(null)

  // KGB Login Modal (for input mode)
  const [modalKGBLoginOpen, setModalKGBLoginOpen] = useState(false)
  const [kgbLoginNip, setKgbLoginNip] = useState('')
  const [kgbLoginLoading, setKgbLoginLoading] = useState(false)
  const [kgbLoginError, setKgbLoginError] = useState<string | null>(null)

  // Kenaikan Pangkat Form Modal
  const [modalPangkatFormOpen, setModalPangkatFormOpen] = useState(false)
  const [pangkatFormLoading, setPangkatFormLoading] = useState(false)
  const [pangkatFormError, setPangkatFormError] = useState<string | null>(null)
  const [pangkatFormSuccess, setPangkatFormSuccess] = useState(false)
  const [pangkatForm, setPangkatForm] = useState({
    gol: '',
    no_sk: '',
    tgl_sk: '',
    tmt: '',
    masa_kerja_thn: '',
    masa_kerja_bln: ''
  })

  // Lihat Data Modal
  const [modalLihatDataOpen, setModalLihatDataOpen] = useState(false)
  const [lihatDataLoading, setLihatDataLoading] = useState(false)
  const [lihatDataError, setLihatDataError] = useState<string | null>(null)
  const [isFetchingData, setIsFetchingData] = useState(false) // Loading saat fetch data setelah login
  const [lihatDataKGB, setLihatDataKGB] = useState<any[]>([])
  const [lihatDataPangkat, setLihatDataPangkat] = useState<any[]>([])
  const [viewMode, setViewMode] = useState<'input' | 'view'>('input')
  const [dataCached, setDataCached] = useState(false)

  // Edit KGB Modal
  const [modalEditKGBOpen, setModalEditKGBOpen] = useState(false)
  const [editKGBData, setEditKGBData] = useState<any>(null)
  const [editKGBLoading, setEditKGBLoading] = useState(false)
  const [editKGBError, setEditKGBError] = useState<string | null>(null)
  const [editKGBSuccess, setEditKGBSuccess] = useState(false)

  // Edit Pangkat Modal
  const [modalEditPangkatOpen, setModalEditPangkatOpen] = useState(false)
  const [editPangkatData, setEditPangkatData] = useState<any>(null)
  const [editPangkatLoading, setEditPangkatLoading] = useState(false)
  const [editPangkatError, setEditPangkatError] = useState<string | null>(null)
  const [editPangkatSuccess, setEditPangkatSuccess] = useState(false)

  // Absen Siswa Modal
  const [modalAbsenOpen, setModalAbsenOpen] = useState(false)
  const [absenSearch, setAbsenSearch] = useState('')
  const [absenLoading, setAbsenLoading] = useState(false)
  const [absenFileIds, setAbsenFileIds] = useState<Record<string, string>>({})

  // Absen Not Available Modal
  const [modalAbsenNotif, setModalAbsenNotif] = useState(false)
  const [selectedRombel, setSelectedRombel] = useState('')

  // Profil Dapodik Modal
  const [modalProfilOpen, setModalProfilOpen] = useState(false)
  const [profilNip, setProfilNip] = useState('')
  const [profilLoading, setProfilLoading] = useState(false)
  const [profilError, setProfilError] = useState<string | null>(null)

  // Profil Not Available Modal
  const [modalProfilNotif, setModalProfilNotif] = useState(false)

  // Safe localStorage helpers (for sandbox compatibility)
  const safeGetItem = (key: string): string | null => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return localStorage.getItem(key)
      }
    } catch {
      // localStorage not available in sandbox
    }
    return null
  }

  const safeSetItem = (key: string, value: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(key, value)
      }
    } catch {
      // localStorage not available in sandbox
    }
  }

  const safeRemoveItem = (key: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem(key)
      }
    } catch {
      // localStorage not available in sandbox
    }
  }

  // Check localStorage for existing login on mount
  useEffect(() => {
    const checkAuth = () => {
      try {
        const savedUser = safeGetItem('dapodik_user')
        if (savedUser) {
          const userData = JSON.parse(savedUser)
          setKgbUser(userData)
          setIsAdmin(String(userData.kelas) === '2')
          setIsLoggedIn(true)
        }
      } catch (err) {
        console.error('Failed to check auth:', err)
      } finally {
        setCheckingAuth(false)
      }
    }
    checkAuth()
  }, [])

  // Handle Initial Login
  const handleInitialLogin = async () => {
    if (!initialLoginNip.trim()) {
      setInitialLoginError('NIP harus diisi')
      return
    }

    setInitialLoginLoading(true)
    setInitialLoginError(null)

    try {
      const response = await fetch('/api/kgb-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nip: initialLoginNip.trim() })
      })
      const data = await response.json()

      if (data.success) {
        const userData = data.data
        setKgbUser(userData)
        setIsAdmin(String(userData.kelas) === '2')
        setIsLoggedIn(true)
        safeSetItem('dapodik_user', JSON.stringify(userData))
        setInitialLoginNip('')
      } else {
        setInitialLoginError(data.error || 'NIP tidak ditemukan')
      }
    } catch (err) {
      setInitialLoginError('Gagal menghubungi server')
    } finally {
      setInitialLoginLoading(false)
    }
  }

  // Handle Logout
  const handleLogout = () => {
    safeRemoveItem('dapodik_user')
    setKgbUser(null)
    setIsAdmin(false)
    setIsLoggedIn(false)
    setLihatDataKGB([])
    setLihatDataPangkat([])
    setDataCached(false)
  }

  // Fetch stats on mount
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch siswa and guru/tendik data in parallel
        const [siswaRes, guruRes] = await Promise.all([
          fetch('/api/rekap-siswa?type=jurusan'),
          fetch('/api/rekap-guru') // Returns both guru and tendik
        ])
        
        const siswaData = await siswaRes.json()
        const guruData = await guruRes.json()
        
        let newStats = [...defaultStats]
        
        if (siswaData.success) {
          const totalSiswa = siswaData.data.reduce((sum: number, t: TingkatData) => sum + t.totalSiswa, 0)
          const totalRombel = siswaData.data.reduce((sum: number, t: TingkatData) => sum + t.totalRombel, 0)
          const totalLakiLaki = siswaData.data.reduce((sum: number, t: TingkatData) => sum + t.totalLakiLaki, 0)
          const totalPerempuan = siswaData.data.reduce((sum: number, t: TingkatData) => sum + t.totalPerempuan, 0)
          
          // Store siswa detail
          setSiswaDetail({
            lakiLaki: totalLakiLaki,
            perempuan: totalPerempuan,
            total: totalSiswa
          })
          
          newStats = newStats.map(s => {
            if (s.label === 'Siswa') return { ...s, value: totalSiswa }
            if (s.label === 'Rombel') return { ...s, value: totalRombel }
            return s
          })
        }
        
        if (guruData.success) {
          newStats = newStats.map(s => {
            if (s.label === 'Guru') return { ...s, value: guruData.guru?.total || guruData.total || 0 }
            if (s.label === 'Tendik') return { ...s, value: guruData.tendik?.total || 0 }
            return s
          })
        }
        
        setStats(newStats)
        setStatsLoaded(true)
      } catch (err) {
        console.error('Failed to fetch stats:', err)
        // Use default values if fetch fails
        setStats(prev => prev.map(s => {
          if (s.label === 'Siswa') return { ...s, value: 1459 }
          if (s.label === 'Rombel') return { ...s, value: 47 }
          return s
        }))
        setStatsLoaded(true)
      }
    }
    fetchStats()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Animate counters when stats are loaded
  useEffect(() => {
    if (!statsLoaded) return
    
    const duration = 2000
    const steps = 60
    const interval = duration / steps
    
    stats.forEach((stat, index) => {
      let step = 0
      const increment = stat.value / steps
      const timer = setInterval(() => {
        step++
        setCounters(prev => {
          const newCounters = [...prev]
          newCounters[index] = Math.min(Math.round(increment * step), stat.value)
          return newCounters
        })
        if (step >= steps) clearInterval(timer)
      }, interval)
    })
  }, [statsLoaded, stats])

  // Fetch rekap data per kelas
  const fetchRekapData = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/rekap-siswa')
      const data = await response.json()
      if (data.success) {
        setRekapData(data)
      } else {
        setError(data.error || 'Gagal memuat data')
      }
    } catch (err) {
      setError('Gagal mengambil data dari server')
    } finally {
      setLoading(false)
    }
  }

  // Fetch rekap data per jurusan
  const fetchJurusanData = async () => {
    setLoadingJurusan(true)
    setErrorJurusan(null)
    try {
      const response = await fetch('/api/rekap-siswa?type=jurusan')
      const data = await response.json()
      if (data.success) {
        setJurusanData(data)
      } else {
        setErrorJurusan(data.error || 'Gagal memuat data')
      }
    } catch (err) {
      setErrorJurusan('Gagal mengambil data dari server')
    } finally {
      setLoadingJurusan(false)
    }
  }

  // Format date helper - hanya tanggal tanpa waktu
  const formatDate = (dateValue: string | Date) => {
    if (!dateValue) return '-'
    try {
      let date: Date
      if (typeof dateValue === 'string') {
        // Handle various date formats
        if (dateValue.includes('T')) {
          // ISO format: 2024-01-15T00:00:00.000Z
          date = new Date(dateValue)
        } else if (dateValue.includes('-')) {
          // Date string: 2024-01-15
          date = new Date(dateValue + 'T00:00:00')
        } else {
          return dateValue // Return as is if unknown format
        }
      } else {
        date = dateValue
      }
      
      if (isNaN(date.getTime())) return dateValue.toString()
      
      const day = date.getDate().toString().padStart(2, '0')
      const month = (date.getMonth() + 1).toString().padStart(2, '0')
      const year = date.getFullYear()
      
      return `${day}/${month}/${year}`
    } catch {
      return dateValue?.toString() || '-'
    }
  }

  // Format date for input field (YYYY-MM-DD) - handles timezone correctly
  const formatDateForInput = (dateValue: string | Date) => {
    if (!dateValue) return ''
    try {
      if (typeof dateValue === 'string') {
        // Jika sudah dalam format YYYY-MM-DD, langsung kembalikan
        if (/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
          return dateValue
        }
        // Jika format ISO dengan waktu, ambil bagian tanggalnya dengan hati-hati
        if (dateValue.includes('T')) {
          // Ambil bagian tanggal saja (tanpa waktu) untuk menghindari timezone offset
          // Format: 2026-04-01T00:00:00.000Z -> 2026-04-01
          const datePart = dateValue.split('T')[0]
          return datePart
        }
      }
      // Jika Date object, gunakan UTC methods untuk menghindari timezone
      const date = new Date(dateValue)
      if (isNaN(date.getTime())) return ''
      
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      
      return `${year}-${month}-${day}`
    } catch {
      return ''
    }
  }

  // Handle feature click
  const handleFeatureClick = (feature: string) => {
    if (feature === 'Per Kelas') {
      setModalOpen(true)
      fetchRekapData()
    } else if (feature === 'Per Jurusan') {
      setModalJurusanOpen(true)
      fetchJurusanData()
    } else if (feature === 'Lihat Data') {
      // Set view mode
      setViewMode('view')
      setSelectedType(null)
      
      // Jika user sudah login, langsung buka modal dan fetch data
      if (kgbUser) {
        setLihatDataLoading(true)
        setModalLihatDataOpen(true)
        fetchLihatData(kgbUser.nip)
      } else {
        // Jika belum login, tampilkan login modal
        setModalKGBLoginOpen(true)
      }
    }
  }

  // Fetch Lihat Data
  const fetchLihatData = async (nip: string, adminMode?: boolean) => {
    setLihatDataError(null)
    try {
      // Use passed adminMode or check from kgbUser
      const isAdminUser = adminMode !== undefined ? adminMode : (kgbUser?.kelas === '2' || String(kgbUser?.kelas) === '2')
      setIsAdmin(isAdminUser) // Set admin state
      const response = await fetch(`/api/lihat-data?nip=${encodeURIComponent(nip)}${isAdminUser ? '&admin=true' : ''}`)
      const data = await response.json()
      
      if (data.success) {
        setLihatDataKGB(data.data.kgb || [])
        setLihatDataPangkat(data.data.pangkat || [])
      } else {
        setLihatDataError(data.error || 'Gagal mengambil data')
      }
    } catch (err) {
      setLihatDataError('Gagal menghubungi server')
    } finally {
      setLihatDataLoading(false)
      setIsFetchingData(false)
    }
  }

  // Handle Edit KGB
  const handleEditKGB = (item: any) => {
    setEditKGBData({
      ...item,
      tgl_sk: formatDateForInput(item.tgl_sk),
      TMT_kgb: formatDateForInput(item.TMT_kgb)
    })
    setEditKGBError(null)
    setEditKGBSuccess(false)
    setModalEditKGBOpen(true)
  }

  // Handle Edit Pangkat
  const handleEditPangkat = (item: any) => {
    setEditPangkatData({
      ...item,
      tgl_sk: formatDateForInput(item.tgl_sk),
      tmt: formatDateForInput(item.tmt)
    })
    setEditPangkatError(null)
    setEditPangkatSuccess(false)
    setModalEditPangkatOpen(true)
  }

  // Handle Save Edit KGB
  const handleSaveEditKGB = async () => {
    if (!editKGBData) return

    setEditKGBLoading(true)
    setEditKGBError(null)

    try {
      const response = await fetch('/api/edit-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'kgb',
          data: {
            no: editKGBData.no,
            nip: editKGBData.nip,
            nama: editKGBData.nama,
            gol: editKGBData.gol,
            no_sk: editKGBData.no_sk,
            tgl_sk: editKGBData.tgl_sk,
            TMT_kgb: editKGBData.TMT_kgb,
            masa_kerja_tahun: editKGBData.masa_kerja_tahun,
            masa_kerja_bln: editKGBData.masa_kerja_bln,
            gaji_pokok: editKGBData.gaji_pokok,
            status: editKGBData.status
          }
        })
      })
      const data = await response.json()

      if (data.success) {
        setEditKGBSuccess(true)
        // Refresh data
        if (kgbUser?.nip) {
          const refreshResponse = await fetch(`/api/lihat-data?nip=${encodeURIComponent(kgbUser.nip)}${isAdmin ? '&admin=true' : ''}`)
          const refreshData = await refreshResponse.json()
          if (refreshData.success) {
            setLihatDataKGB(refreshData.data.kgb || [])
            setLihatDataPangkat(refreshData.data.pangkat || [])
          }
        }
        setTimeout(() => {
          setModalEditKGBOpen(false)
          setEditKGBSuccess(false)
        }, 1500)
      } else {
        setEditKGBError(data.error || 'Gagal menyimpan perubahan')
      }
    } catch (err) {
      setEditKGBError('Gagal menghubungi server')
    } finally {
      setEditKGBLoading(false)
    }
  }

  // Handle Save Edit Pangkat
  const handleSaveEditPangkat = async () => {
    if (!editPangkatData) return

    setEditPangkatLoading(true)
    setEditPangkatError(null)

    try {
      const response = await fetch('/api/edit-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'pangkat',
          data: {
            no: editPangkatData.no,
            nip: editPangkatData.nip,
            nama: editPangkatData.nama,
            gol: editPangkatData.gol,
            no_sk: editPangkatData.no_sk,
            tgl_sk: editPangkatData.tgl_sk,
            tmt: editPangkatData.tmt,
            masa_kerja_thn: editPangkatData.masa_kerja_thn,
            masa_kerja_bln: editPangkatData.masa_kerja_bln,
            status: editPangkatData.status
          }
        })
      })
      const data = await response.json()

      if (data.success) {
        setEditPangkatSuccess(true)
        // Refresh data
        if (kgbUser?.nip) {
          const refreshResponse = await fetch(`/api/lihat-data?nip=${encodeURIComponent(kgbUser.nip)}${isAdmin ? '&admin=true' : ''}`)
          const refreshData = await refreshResponse.json()
          if (refreshData.success) {
            setLihatDataKGB(refreshData.data.kgb || [])
            setLihatDataPangkat(refreshData.data.pangkat || [])
          }
        }
        setTimeout(() => {
          setModalEditPangkatOpen(false)
          setEditPangkatSuccess(false)
        }, 1500)
      } else {
        setEditPangkatError(data.error || 'Gagal menyimpan perubahan')
      }
    } catch (err) {
      setEditPangkatError('Gagal menghubungi server')
    } finally {
      setEditPangkatLoading(false)
    }
  }

  // Handle KGB Login
  const handleKGBLogin = async () => {
    if (!kgbLoginNip.trim()) {
      setKgbLoginError('NIP harus diisi')
      return
    }

    setKgbLoginLoading(true)
    setKgbLoginError(null)

    try {
      const response = await fetch('/api/kgb-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nip: kgbLoginNip.trim() })
      })
      const data = await response.json()

      if (data.success) {
        setKgbUser(data.data)
        const isAdminUser = data.data.kelas === '2' || String(data.data.kelas) === '2'
        setIsAdmin(isAdminUser)
        
        // Check if view mode or input mode
        if (viewMode === 'view') {
          // Set fetching state and update loading text
          setIsFetchingData(true)
          // Fetch data first, keep login modal open with loading state
          await fetchLihatData(kgbLoginNip.trim(), isAdminUser)
          // Now close login modal and clear input
          setModalKGBLoginOpen(false)
          setKgbLoginNip('')
        } else {
          // Close login modal and open the correct form
          setModalKGBLoginOpen(false)
          setKgbLoginNip('')
          if (selectedType === 'pangkat') {
            setModalPangkatFormOpen(true)
          } else {
            setModalKGBFormOpen(true)
          }
        }
      } else {
        setKgbLoginError(data.error || 'NIP tidak ditemukan')
      }
    } catch (err) {
      setKgbLoginError('Gagal menghubungi server')
    } finally {
      setKgbLoginLoading(false)
    }
  }

  // Handle Pilihan (KGB or Pangkat)
  const handlePilihan = (type: 'kgb' | 'pangkat') => {
    setSelectedType(type)
    setViewMode('input')
    setModalPilihanOpen(false)
    
    // Jika user sudah login, langsung buka form tanpa login lagi
    if (kgbUser) {
      if (type === 'pangkat') {
        setModalPangkatFormOpen(true)
      } else {
        setModalKGBFormOpen(true)
      }
    } else {
      // Jika belum login, tampilkan login modal
      setModalKGBLoginOpen(true)
    }
  }

  // Handle Kenaikan Pangkat Form Submit
  const handlePangkatSubmit = async () => {
    if (!kgbUser) return

    const requiredFields = ['gol', 'no_sk', 'tgl_sk', 'tmt', 'masa_kerja_thn', 'masa_kerja_bln']
    const emptyFields = requiredFields.filter(field => !pangkatForm[field as keyof typeof pangkatForm])
    
    if (emptyFields.length > 0) {
      setPangkatFormError(`Field berikut harus diisi: ${emptyFields.join(', ')}`)
      return
    }

    setPangkatFormLoading(true)
    setPangkatFormError(null)

    try {
      const response = await fetch('/api/kenaikan-pangkat-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nip: kgbUser.nip,
          nama: kgbUser.nama,
          ...pangkatForm
        })
      })
      const data = await response.json()

      if (data.success) {
        setPangkatFormSuccess(true)
        setDataCached(false) // Reset cache so fresh data will be fetched
        setTimeout(() => {
          setModalPangkatFormOpen(false)
          setPangkatFormSuccess(false)
          // JANGAN hapus kgbUser agar tetap login
          setSelectedType(null)
          setPangkatForm({
            gol: '',
            no_sk: '',
            tgl_sk: '',
            tmt: '',
            masa_kerja_thn: '',
            masa_kerja_bln: ''
          })
        }, 2000)
      } else {
        setPangkatFormError(data.error || 'Gagal menyimpan data')
      }
    } catch (err) {
      setPangkatFormError('Gagal menghubungi server')
    } finally {
      setPangkatFormLoading(false)
    }
  }

  // Handle KGB Form Submit
  const handleKGBSubmit = async () => {
    if (!kgbUser) return

    const requiredFields = ['gol', 'no_sk', 'tgl_sk', 'TMT_kgb', 'masa_kerja_tahun', 'masa_kerja_bln', 'gaji_pokok']
    const emptyFields = requiredFields.filter(field => !kgbForm[field as keyof typeof kgbForm])
    
    if (emptyFields.length > 0) {
      setKgbFormError(`Field berikut harus diisi: ${emptyFields.join(', ')}`)
      return
    }

    setKgbFormLoading(true)
    setKgbFormError(null)

    try {
      const response = await fetch('/api/kgb-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nip: kgbUser.nip,
          nama: kgbUser.nama,
          ...kgbForm
        })
      })
      const data = await response.json()

      if (data.success) {
        setKgbFormSuccess(true)
        setDataCached(false) // Reset cache so fresh data will be fetched
        setTimeout(() => {
          setModalKGBFormOpen(false)
          setKgbFormSuccess(false)
          // JANGAN hapus kgbUser agar tetap login
          setKgbForm({
            gol: '',
            no_sk: '',
            tgl_sk: '',
            TMT_kgb: '',
            masa_kerja_tahun: '',
            masa_kerja_bln: '',
            gaji_pokok: ''
          })
        }, 2000)
      } else {
        setKgbFormError(data.error || 'Gagal menyimpan data')
      }
    } catch (err) {
      setKgbFormError('Gagal menghubungi server')
    } finally {
      setKgbFormLoading(false)
    }
  }

  // Fetch absen file IDs from Google Drive
  const fetchAbsenFiles = async (forceRefresh = false) => {
    setAbsenLoading(true)
    try {
      const url = forceRefresh ? '/api/absen-files?refresh=true' : '/api/absen-files'
      const response = await fetch(url)
      const data = await response.json()
      if (data.success) {
        setAbsenFileIds(data.files)
      }
    } catch (err) {
      console.error('Failed to fetch absen files:', err)
    } finally {
      setAbsenLoading(false)
    }
  }

  // Refresh absen files (force reload)
  const refreshAbsenFiles = async () => {
    await fetchAbsenFiles(true)
  }

  // Handle download absen
  const handleDownloadAbsen = (rombel: string) => {
    const fileId = absenFileIds[rombel]
    if (fileId) {
      window.open(`https://drive.google.com/uc?export=download&id=${fileId}`, '_blank')
    } else {
      setSelectedRombel(rombel)
      setModalAbsenNotif(true)
    }
  }

  // Handle download profil dapodik
  const handleDownloadProfil = async () => {
    // Gunakan NIP dari user yang sudah login
    const nip = kgbUser?.nip || profilNip.trim()
    
    if (!nip) {
      setProfilError('NIP tidak ditemukan')
      return
    }

    setProfilLoading(true)
    setProfilError(null)

    try {
      const response = await fetch(`/api/profil-dapodik?nip=${encodeURIComponent(nip)}`)
      const data = await response.json()

      if (data.success && data.fileId) {
        window.open(`https://drive.google.com/uc?export=download&id=${data.fileId}`, '_blank')
        setModalProfilOpen(false)
      } else {
        setModalProfilNotif(true)
      }
    } catch (err) {
      setProfilError('Gagal menghubungi server')
    } finally {
      setProfilLoading(false)
    }
  }

  // Filter rombel based on search
  const filteredRombel = rombelList.filter(rombel => 
    rombel.toLowerCase().includes(absenSearch.toLowerCase())
  )

  // Calculate grand total for jurusan
  const calculateJurusanTotals = (data: TingkatData[]) => {
    return {
      lakiLaki: data.reduce((sum, t) => sum + t.totalLakiLaki, 0),
      perempuan: data.reduce((sum, t) => sum + t.totalPerempuan, 0),
      total: data.reduce((sum, t) => sum + t.totalSiswa, 0)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" />
      </div>

      {/* Floating Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-[10%] left-[20%] w-[350px] h-[350px] bg-teal-500/10 rounded-full blur-[90px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Initial Login Screen */}
      {checkingAuth ? (
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-12 h-12 text-emerald-400 animate-spin" />
        </div>
      ) : !isLoggedIn ? (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="relative w-full max-w-md overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex flex-col items-center p-8 border-b border-white/10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center mb-4">
                  <School className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">SMKN 1 Palopo</h2>
                <p className="text-white/50 text-sm">Sistem Informasi Dapodik</p>
              </div>

              <div className="p-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-white mb-2">Selamat Datang</h3>
                  <p className="text-white/50 text-sm">Masukkan NIP Anda untuk mengakses layanan</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">NIP</label>
                    <input
                      type="text"
                      value={initialLoginNip}
                      onChange={(e) => setInitialLoginNip(e.target.value)}
                      placeholder="Masukkan NIP Anda"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-emerald-500/50"
                      onKeyDown={(e) => e.key === 'Enter' && handleInitialLogin()}
                    />
                  </div>

                  {initialLoginError && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                      <p className="text-red-400 text-sm">{initialLoginError}</p>
                    </div>
                  )}

                  <button
                    onClick={handleInitialLogin}
                    disabled={initialLoginLoading}
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {initialLoginLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Memproses...</span>
                      </>
                    ) : (
                      <>
                        <LogIn className="w-5 h-5" />
                        <span>Masuk</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
      {/* Modal Pilihan KGB atau Kenaikan Pangkat */}
      {modalPilihanOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setModalPilihanOpen(false)}
          />
          <div className="relative w-full max-w-md overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Pilih Layanan</h3>
                    <p className="text-white/50 text-sm">Input KGB/Kenaikan Pangkat</p>
                  </div>
                </div>
                <button
                  onClick={() => setModalPilihanOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  {/* Pilihan KGB */}
                  <button
                    onClick={() => handlePilihan('kgb')}
                    className="w-full p-4 bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/30 rounded-2xl hover:border-emerald-400 hover:from-emerald-500/20 hover:to-green-500/20 transition-all flex items-center gap-4"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-white font-bold text-lg">Input KGB</h4>
                      <p className="text-white/50 text-sm">Kenaikan Gaji Berkala</p>
                    </div>
                  </button>

                  {/* Pilihan Kenaikan Pangkat */}
                  <button
                    onClick={() => handlePilihan('pangkat')}
                    className="w-full p-4 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/30 rounded-2xl hover:border-cyan-400 hover:from-cyan-500/20 hover:to-teal-500/20 transition-all flex items-center gap-4"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center flex-shrink-0">
                      <ArrowRightLeft className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-white font-bold text-lg">Input Kenaikan Pangkat</h4>
                      <p className="text-white/50 text-sm">Promosi Jabatan/Golongan</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal KGB Login */}
      {modalKGBLoginOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => !kgbLoginLoading && !isFetchingData && setModalKGBLoginOpen(false)}
          />
          <div className="relative w-full max-w-md overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center">
                    <LogIn className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {viewMode === 'view' ? 'Lihat Data' : 'Masukkan NIP'}
                    </h3>
                    <p className="text-white/50 text-sm">
                      {viewMode === 'view' ? 'Masukkan NIP untuk melihat data' : selectedType === 'pangkat' ? 'Input Kenaikan Pangkat' : 'Input KGB'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => !kgbLoginLoading && !isFetchingData && setModalKGBLoginOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors disabled:opacity-50"
                  disabled={kgbLoginLoading || isFetchingData}
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">NIP</label>
                    <input
                      type="text"
                      value={kgbLoginNip}
                      onChange={(e) => setKgbLoginNip(e.target.value)}
                      placeholder="Masukkan NIP Anda"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-emerald-500/50"
                      onKeyDown={(e) => e.key === 'Enter' && handleKGBLogin()}
                      disabled={kgbLoginLoading || isFetchingData}
                    />
                  </div>

                  {kgbLoginError && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                      <p className="text-red-400 text-sm">{kgbLoginError}</p>
                    </div>
                  )}

                  <button
                    onClick={handleKGBLogin}
                    disabled={kgbLoginLoading || isFetchingData}
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {kgbLoginLoading || isFetchingData ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>{isFetchingData ? 'Mengambil Data...' : 'Memproses...'}</span>
                      </>
                    ) : (
                      <>
                        <LogIn className="w-5 h-5" />
                        <span>{viewMode === 'view' ? 'Lihat Data' : 'Lanjutkan'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal KGB Form */}
      {modalKGBFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => !kgbFormLoading && !kgbFormSuccess && setModalKGBFormOpen(false)}
          />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Input Data KGB</h3>
                    <p className="text-white/50 text-sm">SMKN 1 Palopo</p>
                  </div>
                </div>
                <button
                  onClick={() => !kgbFormLoading && !kgbFormSuccess && setModalKGBFormOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {kgbFormSuccess ? (
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Berhasil!</h4>
                    <p className="text-white/50 text-center">Data KGB berhasil disimpan</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">NIP</label>
                        <input
                          type="text"
                          value={kgbUser?.nip || ''}
                          readOnly
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/70 cursor-not-allowed"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Nama</label>
                        <input
                          type="text"
                          value={kgbUser?.nama || ''}
                          readOnly
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/70 cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Golongan</label>
                        <select
                          value={kgbForm.gol}
                          onChange={(e) => setKgbForm({...kgbForm, gol: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500/50"
                        >
                          <option value="" className="bg-gray-900">Pilih Golongan</option>
                          <optgroup label="PNS" className="bg-gray-900">
                            {golonganList.filter(g => g.group === 'PNS').map((gol) => (
                              <option key={gol.value} value={gol.value} className="bg-gray-900">
                                {gol.label}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="PPPK" className="bg-gray-900">
                            {golonganList.filter(g => g.group === 'PPPK').map((gol) => (
                              <option key={gol.value} value={gol.value} className="bg-gray-900">
                                {gol.label}
                              </option>
                            ))}
                          </optgroup>
                        </select>
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">No. SK</label>
                        <input
                          type="text"
                          value={kgbForm.no_sk}
                          onChange={(e) => setKgbForm({...kgbForm, no_sk: e.target.value})}
                          placeholder="Nomor SK"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Tanggal SK</label>
                        <input
                          type="date"
                          value={kgbForm.tgl_sk}
                          onChange={(e) => setKgbForm({...kgbForm, tgl_sk: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">TMT KGB</label>
                        <input
                          type="date"
                          value={kgbForm.TMT_kgb}
                          onChange={(e) => setKgbForm({...kgbForm, TMT_kgb: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Masa Kerja (Tahun)</label>
                        <input
                          type="number"
                          value={kgbForm.masa_kerja_tahun}
                          onChange={(e) => setKgbForm({...kgbForm, masa_kerja_tahun: e.target.value})}
                          placeholder="0"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Masa Kerja (Bulan)</label>
                        <input
                          type="number"
                          value={kgbForm.masa_kerja_bln}
                          onChange={(e) => setKgbForm({...kgbForm, masa_kerja_bln: e.target.value})}
                          placeholder="0"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/70 text-sm mb-2">Gaji Pokok</label>
                      <input
                        type="text"
                        value={kgbForm.gaji_pokok}
                        onChange={(e) => setKgbForm({...kgbForm, gaji_pokok: e.target.value.replace(/\D/g, '')})}
                        placeholder="Contoh: 3500000"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-emerald-500/50"
                      />
                    </div>

                    {kgbFormError && (
                      <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <p className="text-red-400 text-sm">{kgbFormError}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {!kgbFormSuccess && (
                <div className="p-6 border-t border-white/10">
                  <button
                    onClick={handleKGBSubmit}
                    disabled={kgbFormLoading}
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {kgbFormLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        <span>Simpan Data</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Kenaikan Pangkat Form */}
      {modalPangkatFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => !pangkatFormLoading && !pangkatFormSuccess && setModalPangkatFormOpen(false)}
          />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center">
                    <ArrowRightLeft className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Input Kenaikan Pangkat</h3>
                    <p className="text-white/50 text-sm">SMKN 1 Palopo</p>
                  </div>
                </div>
                <button
                  onClick={() => !pangkatFormLoading && !pangkatFormSuccess && setModalPangkatFormOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {pangkatFormSuccess ? (
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-cyan-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Berhasil!</h4>
                    <p className="text-white/50 text-center">Data Kenaikan Pangkat berhasil disimpan</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">NIP</label>
                        <input
                          type="text"
                          value={kgbUser?.nip || ''}
                          readOnly
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/70 cursor-not-allowed"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Nama</label>
                        <input
                          type="text"
                          value={kgbUser?.nama || ''}
                          readOnly
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/70 cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Golongan</label>
                        <select
                          value={pangkatForm.gol}
                          onChange={(e) => setPangkatForm({...pangkatForm, gol: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50"
                        >
                          <option value="" className="bg-gray-900">Pilih Golongan</option>
                          <optgroup label="PNS" className="bg-gray-900">
                            {golonganList.filter(g => g.group === 'PNS').map((gol) => (
                              <option key={gol.value} value={gol.value} className="bg-gray-900">
                                {gol.label}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="PPPK" className="bg-gray-900">
                            {golonganList.filter(g => g.group === 'PPPK').map((gol) => (
                              <option key={gol.value} value={gol.value} className="bg-gray-900">
                                {gol.label}
                              </option>
                            ))}
                          </optgroup>
                        </select>
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">No. SK</label>
                        <input
                          type="text"
                          value={pangkatForm.no_sk}
                          onChange={(e) => setPangkatForm({...pangkatForm, no_sk: e.target.value})}
                          placeholder="Nomor SK"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Tanggal SK</label>
                        <input
                          type="date"
                          value={pangkatForm.tgl_sk}
                          onChange={(e) => setPangkatForm({...pangkatForm, tgl_sk: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">TMT</label>
                        <input
                          type="date"
                          value={pangkatForm.tmt}
                          onChange={(e) => setPangkatForm({...pangkatForm, tmt: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Masa Kerja (Tahun)</label>
                        <input
                          type="number"
                          value={pangkatForm.masa_kerja_thn}
                          onChange={(e) => setPangkatForm({...pangkatForm, masa_kerja_thn: e.target.value})}
                          placeholder="0"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Masa Kerja (Bulan)</label>
                        <input
                          type="number"
                          value={pangkatForm.masa_kerja_bln}
                          onChange={(e) => setPangkatForm({...pangkatForm, masa_kerja_bln: e.target.value})}
                          placeholder="0"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                    </div>

                    {pangkatFormError && (
                      <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <p className="text-red-400 text-sm">{pangkatFormError}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {!pangkatFormSuccess && (
                <div className="p-6 border-t border-white/10">
                  <button
                    onClick={handlePangkatSubmit}
                    disabled={pangkatFormLoading}
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {pangkatFormLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        <span>Simpan Data</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Lihat Data KGB & Kenaikan Pangkat */}
      {modalLihatDataOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setModalLihatDataOpen(false)}
          />
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Data KGB & Kenaikan Pangkat</h3>
                    <p className="text-white/50 text-sm">
                      {isAdmin 
                        ? `👑 Admin Mode - Menampilkan Semua Data` 
                        : `${kgbUser?.nama} - NIP: ${kgbUser?.nip}`}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setModalLihatDataOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto max-h-[70vh]">
                {lihatDataLoading ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <Loader2 className="w-10 h-10 text-emerald-400 animate-spin mb-4" />
                    <p className="text-white/50">Memuat data...</p>
                  </div>
                ) : lihatDataError ? (
                  <div className="text-center py-12">
                    <p className="text-red-400 mb-4">{lihatDataError}</p>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* KGB Data */}
                    <div>
                      <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                          <FileText className="w-4 h-4 text-emerald-400" />
                        </span>
                        Data KGB (Kenaikan Gaji Berkala)
                      </h4>
                      {lihatDataKGB.length === 0 ? (
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                          <p className="text-white/50">Belum ada data KGB</p>
                        </div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="border-b border-white/10">
                                <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-8">No</th>
                                {isAdmin && (
                                  <>
                                    <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-36">NIP</th>
                                    <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-40">Nama</th>
                                  </>
                                )}
                                <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-16">Gol</th>
                                <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-32">No SK</th>
                                <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-24">Tgl SK</th>
                                <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-24">TMT KGB</th>
                                <th className="text-center py-3 px-2 text-white/70 font-semibold text-sm w-28">Masa Kerja</th>
                                <th className="text-right py-3 px-2 text-white/70 font-semibold text-sm w-28">Gaji Pokok</th>
                                <th className="text-center py-3 px-2 text-white/70 font-semibold text-sm w-20">Status</th>
                                <th className="text-center py-3 px-2 text-white/70 font-semibold text-sm w-16">Aksi</th>
                              </tr>
                            </thead>
                            <tbody>
                              {lihatDataKGB.map((item, index) => (
                                <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                  <td className="py-3 px-2 text-white/50 text-sm whitespace-nowrap">{index + 1}</td>
                                  {isAdmin && (
                                    <>
                                      <td className="py-3 px-2 text-white/70 text-sm whitespace-nowrap">{item.nip}</td>
                                      <td className="py-3 px-2 text-white font-medium text-sm whitespace-nowrap">{item.nama}</td>
                                    </>
                                  )}
                                  <td className="py-3 px-2 text-white font-medium whitespace-nowrap">{item.gol}</td>
                                  <td className="py-3 px-2 text-white/70 text-sm whitespace-nowrap">{item.no_sk}</td>
                                  <td className="py-3 px-2 text-white/70 text-sm whitespace-nowrap">{formatDate(item.tgl_sk)}</td>
                                  <td className="py-3 px-2 text-white/70 text-sm whitespace-nowrap">{formatDate(item.TMT_kgb)}</td>
                                  <td className="py-3 px-2 text-center text-white/70 text-sm whitespace-nowrap">
                                    {item.masa_kerja_tahun || 0} Thn {item.masa_kerja_bln || 0} Bln
                                  </td>
                                  <td className="py-3 px-2 text-right text-emerald-400 font-medium whitespace-nowrap">
                                    {item.gaji_pokok ? parseInt(item.gaji_pokok).toLocaleString('id-ID') : '-'}
                                  </td>
                                  <td className="py-3 px-2 text-center whitespace-nowrap">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                      item.status?.toLowerCase() === 'selesai' 
                                        ? 'bg-green-500/20 text-green-400' 
                                        : item.status?.toLowerCase() === 'diproses'
                                        ? 'bg-yellow-500/20 text-yellow-400'
                                        : item.status?.toLowerCase() === 'pending'
                                        ? 'bg-orange-500/20 text-orange-400'
                                        : 'bg-gray-500/20 text-gray-400'
                                    }`}>
                                      {item.status || '-'}
                                    </span>
                                  </td>
                                  <td className="py-3 px-2 text-center whitespace-nowrap">
                                    <button
                                      onClick={() => handleEditKGB(item)}
                                      className="px-3 py-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg text-sm hover:bg-emerald-500/30 transition-colors"
                                    >
                                      Edit
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>

                    {/* Kenaikan Pangkat Data */}
                    <div>
                      <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                          <ArrowRightLeft className="w-4 h-4 text-cyan-400" />
                        </span>
                        Data Kenaikan Pangkat
                      </h4>
                      {lihatDataPangkat.length === 0 ? (
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                          <p className="text-white/50">Belum ada data Kenaikan Pangkat</p>
                        </div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="border-b border-white/10">
                                <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-8">No</th>
                                {isAdmin && (
                                  <>
                                    <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-36">NIP</th>
                                    <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-40">Nama</th>
                                  </>
                                )}
                                <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-16">Gol</th>
                                <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-32">No SK</th>
                                <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-24">Tgl SK</th>
                                <th className="text-left py-3 px-2 text-white/70 font-semibold text-sm w-24">TMT</th>
                                <th className="text-center py-3 px-2 text-white/70 font-semibold text-sm w-28">Masa Kerja</th>
                                <th className="text-center py-3 px-2 text-white/70 font-semibold text-sm w-20">Status</th>
                                <th className="text-center py-3 px-2 text-white/70 font-semibold text-sm w-16">Aksi</th>
                              </tr>
                            </thead>
                            <tbody>
                              {lihatDataPangkat.map((item, index) => (
                                <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                  <td className="py-3 px-2 text-white/50 text-sm whitespace-nowrap">{index + 1}</td>
                                  {isAdmin && (
                                    <>
                                      <td className="py-3 px-2 text-white/70 text-sm whitespace-nowrap">{item.nip}</td>
                                      <td className="py-3 px-2 text-white font-medium text-sm whitespace-nowrap">{item.nama}</td>
                                    </>
                                  )}
                                  <td className="py-3 px-2 text-white font-medium whitespace-nowrap">{item.gol}</td>
                                  <td className="py-3 px-2 text-white/70 text-sm whitespace-nowrap">{item.no_sk || '-'}</td>
                                  <td className="py-3 px-2 text-white/70 text-sm whitespace-nowrap">{formatDate(item.tgl_sk)}</td>
                                  <td className="py-3 px-2 text-white/70 text-sm whitespace-nowrap">{formatDate(item.tmt)}</td>
                                  <td className="py-3 px-2 text-center text-white/70 text-sm whitespace-nowrap">
                                    {item.masa_kerja_thn || 0} Thn {item.masa_kerja_bln || 0} Bln
                                  </td>
                                  <td className="py-3 px-2 text-center whitespace-nowrap">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                      item.status?.toLowerCase() === 'selesai' 
                                        ? 'bg-green-500/20 text-green-400' 
                                        : item.status?.toLowerCase() === 'diproses'
                                        ? 'bg-yellow-500/20 text-yellow-400'
                                        : item.status?.toLowerCase() === 'pending'
                                        ? 'bg-orange-500/20 text-orange-400'
                                        : 'bg-gray-500/20 text-gray-400'
                                    }`}>
                                      {item.status || '-'}
                                    </span>
                                  </td>
                                  <td className="py-3 px-2 text-center whitespace-nowrap">
                                    <button
                                      onClick={() => handleEditPangkat(item)}
                                      className="px-3 py-1.5 bg-cyan-500/20 text-cyan-400 rounded-lg text-sm hover:bg-cyan-500/30 transition-colors"
                                    >
                                      Edit
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-white/10">
                <button
                  onClick={() => setModalLihatDataOpen(false)}
                  className="w-full py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors font-medium"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Edit KGB */}
      {modalEditKGBOpen && editKGBData && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => !editKGBLoading && !editKGBSuccess && setModalEditKGBOpen(false)}
          />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Edit Data KGB</h3>
                    <p className="text-white/50 text-sm">No: {editKGBData.no}</p>
                  </div>
                </div>
                <button
                  onClick={() => !editKGBLoading && !editKGBSuccess && setModalEditKGBOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {editKGBSuccess ? (
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Berhasil!</h4>
                    <p className="text-white/50 text-center">Data berhasil diperbarui</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">NIP</label>
                        <input
                          type="text"
                          value={editKGBData.nip || ''}
                          readOnly
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/70 cursor-not-allowed"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Nama</label>
                        <input
                          type="text"
                          value={editKGBData.nama || ''}
                          readOnly
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/70 cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Golongan</label>
                        <select
                          value={editKGBData.gol || ''}
                          onChange={(e) => setEditKGBData({...editKGBData, gol: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500/50"
                        >
                          <option value="" className="bg-gray-900">Pilih Golongan</option>
                          <optgroup label="PNS" className="bg-gray-900">
                            {golonganList.filter(g => g.group === 'PNS').map((gol) => (
                              <option key={gol.value} value={gol.value} className="bg-gray-900">
                                {gol.label}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="PPPK" className="bg-gray-900">
                            {golonganList.filter(g => g.group === 'PPPK').map((gol) => (
                              <option key={gol.value} value={gol.value} className="bg-gray-900">
                                {gol.label}
                              </option>
                            ))}
                          </optgroup>
                        </select>
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">No. SK</label>
                        <input
                          type="text"
                          value={editKGBData.no_sk || ''}
                          onChange={(e) => setEditKGBData({...editKGBData, no_sk: e.target.value})}
                          placeholder="Nomor SK"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Tanggal SK</label>
                        <input
                          type="date"
                          value={editKGBData.tgl_sk || ''}
                          onChange={(e) => setEditKGBData({...editKGBData, tgl_sk: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">TMT KGB</label>
                        <input
                          type="date"
                          value={editKGBData.TMT_kgb || ''}
                          onChange={(e) => setEditKGBData({...editKGBData, TMT_kgb: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Masa Kerja (Tahun)</label>
                        <input
                          type="number"
                          value={editKGBData.masa_kerja_tahun || ''}
                          onChange={(e) => setEditKGBData({...editKGBData, masa_kerja_tahun: e.target.value})}
                          placeholder="0"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Masa Kerja (Bulan)</label>
                        <input
                          type="number"
                          value={editKGBData.masa_kerja_bln || ''}
                          onChange={(e) => setEditKGBData({...editKGBData, masa_kerja_bln: e.target.value})}
                          placeholder="0"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/70 text-sm mb-2">Gaji Pokok</label>
                      <input
                        type="text"
                        value={editKGBData.gaji_pokok || ''}
                        onChange={(e) => setEditKGBData({...editKGBData, gaji_pokok: e.target.value.replace(/\D/g, '')})}
                        placeholder="Contoh: 3500000"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-emerald-500/50"
                      />
                    </div>

                    {isAdmin ? (
                    <div>
                      <label className="block text-white/70 text-sm mb-2">Status</label>
                      <select
                        value={editKGBData.status || ''}
                        onChange={(e) => setEditKGBData({...editKGBData, status: e.target.value})}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500/50"
                      >
                        <option value="" className="bg-gray-900">Pilih Status</option>
                        <option value="Pending" className="bg-gray-900">Pending</option>
                        <option value="Diproses" className="bg-gray-900">Diproses</option>
                        <option value="Selesai" className="bg-gray-900">Selesai</option>
                      </select>
                    </div>
                    ) : (
                      <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                        <p className="text-amber-400 text-xs">⚠ Status hanya dapat diubah oleh Admin</p>
                      </div>
                    )}

                    {editKGBError && (
                      <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <p className="text-red-400 text-sm">{editKGBError}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {!editKGBSuccess && (
                <div className="p-6 border-t border-white/10">
                  <button
                    onClick={handleSaveEditKGB}
                    disabled={editKGBLoading}
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {editKGBLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        <span>Simpan Perubahan</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Edit Kenaikan Pangkat */}
      {modalEditPangkatOpen && editPangkatData && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => !editPangkatLoading && !editPangkatSuccess && setModalEditPangkatOpen(false)}
          />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center">
                    <ArrowRightLeft className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Edit Data Kenaikan Pangkat</h3>
                    <p className="text-white/50 text-sm">No: {editPangkatData.no}</p>
                  </div>
                </div>
                <button
                  onClick={() => !editPangkatLoading && !editPangkatSuccess && setModalEditPangkatOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {editPangkatSuccess ? (
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-cyan-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Berhasil!</h4>
                    <p className="text-white/50 text-center">Data berhasil diperbarui</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">NIP</label>
                        <input
                          type="text"
                          value={editPangkatData.nip || ''}
                          readOnly
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/70 cursor-not-allowed"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Nama</label>
                        <input
                          type="text"
                          value={editPangkatData.nama || ''}
                          readOnly
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/70 cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Golongan</label>
                        <select
                          value={editPangkatData.gol || ''}
                          onChange={(e) => setEditPangkatData({...editPangkatData, gol: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50"
                        >
                          <option value="" className="bg-gray-900">Pilih Golongan</option>
                          <optgroup label="PNS" className="bg-gray-900">
                            {golonganList.filter(g => g.group === 'PNS').map((gol) => (
                              <option key={gol.value} value={gol.value} className="bg-gray-900">
                                {gol.label}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="PPPK" className="bg-gray-900">
                            {golonganList.filter(g => g.group === 'PPPK').map((gol) => (
                              <option key={gol.value} value={gol.value} className="bg-gray-900">
                                {gol.label}
                              </option>
                            ))}
                          </optgroup>
                        </select>
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">No. SK</label>
                        <input
                          type="text"
                          value={editPangkatData.no_sk || ''}
                          onChange={(e) => setEditPangkatData({...editPangkatData, no_sk: e.target.value})}
                          placeholder="Nomor SK"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Tanggal SK</label>
                        <input
                          type="date"
                          value={editPangkatData.tgl_sk || ''}
                          onChange={(e) => setEditPangkatData({...editPangkatData, tgl_sk: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">TMT</label>
                        <input
                          type="date"
                          value={editPangkatData.tmt || ''}
                          onChange={(e) => setEditPangkatData({...editPangkatData, tmt: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Masa Kerja (Tahun)</label>
                        <input
                          type="number"
                          value={editPangkatData.masa_kerja_thn || ''}
                          onChange={(e) => setEditPangkatData({...editPangkatData, masa_kerja_thn: e.target.value})}
                          placeholder="0"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Masa Kerja (Bulan)</label>
                        <input
                          type="number"
                          value={editPangkatData.masa_kerja_bln || ''}
                          onChange={(e) => setEditPangkatData({...editPangkatData, masa_kerja_bln: e.target.value})}
                          placeholder="0"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                    </div>

                    {isAdmin ? (
                    <div>
                      <label className="block text-white/70 text-sm mb-2">Status</label>
                      <select
                        value={editPangkatData.status || ''}
                        onChange={(e) => setEditPangkatData({...editPangkatData, status: e.target.value})}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50"
                      >
                        <option value="" className="bg-gray-900">Pilih Status</option>
                        <option value="Pending" className="bg-gray-900">Pending</option>
                        <option value="Diproses" className="bg-gray-900">Diproses</option>
                        <option value="Selesai" className="bg-gray-900">Selesai</option>
                      </select>
                    </div>
                    ) : (
                      <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                        <p className="text-amber-400 text-xs">⚠ Status hanya dapat diubah oleh Admin</p>
                      </div>
                    )}

                    {editPangkatError && (
                      <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <p className="text-red-400 text-sm">{editPangkatError}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {!editPangkatSuccess && (
                <div className="p-6 border-t border-white/10">
                  <button
                    onClick={handleSaveEditPangkat}
                    disabled={editPangkatLoading}
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {editPangkatLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        <span>Simpan Perubahan</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Absen Siswa */}
      {modalAbsenOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setModalAbsenOpen(false)}
          />
          <div className="relative w-full max-w-md overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
                    <FileDown className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Absen Siswa</h3>
                    <p className="text-white/50 text-sm">Download absensi per rombel</p>
                  </div>
                </div>
                <button
                  onClick={() => setModalAbsenOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex gap-2 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                    <input
                      type="text"
                      value={absenSearch}
                      onChange={(e) => setAbsenSearch(e.target.value)}
                      placeholder="Cari rombel..."
                      className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-rose-500/50"
                    />
                  </div>
                  <button
                    onClick={refreshAbsenFiles}
                    disabled={absenLoading}
                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-colors flex items-center gap-2 disabled:opacity-50"
                    title="Refresh daftar file"
                  >
                    {absenLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    )}
                  </button>
                </div>

                {absenLoading && (
                  <div className="flex flex-col items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 text-rose-400 animate-spin mb-3" />
                    <p className="text-white/50 text-sm">Memuat daftar file...</p>
                  </div>
                )}

                {!absenLoading && (
                  <div className="max-h-80 overflow-y-auto space-y-2 pr-2">
                    {filteredRombel.length === 0 ? (
                      <p className="text-center text-white/50 py-4">Rombel tidak ditemukan</p>
                    ) : (
                      filteredRombel.map((rombel) => {
                        const fileId = absenFileIds[rombel]
                        return (
                          <div
                            key={rombel}
                            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center">
                                <FileDown className="w-5 h-5 text-rose-400" />
                              </div>
                              <div>
                                <span className="text-white font-medium">{rombel}</span>
                                {fileId && (
                                  <p className="text-xs text-emerald-400">File tersedia</p>
                                )}
                              </div>
                            </div>
                            <button
                              onClick={() => handleDownloadAbsen(rombel)}
                              className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all ${
                                fileId 
                                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:shadow-lg hover:shadow-rose-500/25' 
                                  : 'bg-white/10 text-white/70 hover:bg-white/20'
                              }`}
                            >
                              <Download className="w-4 h-4" />
                              Download
                            </button>
                          </div>
                        )
                      })
                    )}
                  </div>
                )}

                <p className="text-white/30 text-xs mt-4 text-center">
                  Klik tombol Download untuk mengunduh file absensi
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Absen Not Available */}
      {modalAbsenNotif && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setModalAbsenNotif(false)}
          />
          <div className="relative w-full max-w-sm overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center mx-auto mb-4">
                  <X className="w-8 h-8 text-rose-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">File Belum Tersedia</h3>
                <p className="text-white/60 mb-4">
                  File absen untuk rombel <span className="text-rose-400 font-semibold">{selectedRombel}</span> belum tersedia.
                </p>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-4">
                  <p className="text-white/50 text-sm mb-2">Hubungi Operator Dapodik:</p>
                  <a 
                    href={`https://wa.me/62895433704646?text=Halo,%20saya%20ingin%20meminta%20file%20absen%20untuk%20rombel%20${selectedRombel}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Operator
                  </a>
                </div>
                <button
                  onClick={() => setModalAbsenNotif(false)}
                  className="w-full py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors font-medium"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Profil Dapodik */}
      {modalProfilOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setModalProfilOpen(false)}
          />
          <div className="relative w-full max-w-md overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center">
                    <UserCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Profil Dapodik</h3>
                    <p className="text-white/50 text-sm">Download file profil</p>
                  </div>
                </div>
                <button
                  onClick={() => setModalProfilOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  {/* Tampilkan NIP dan Nama user yang sudah login */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/70 text-sm mb-2">NIP</label>
                      <input
                        type="text"
                        value={kgbUser?.nip || ''}
                        readOnly
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/70 cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block text-white/70 text-sm mb-2">Nama</label>
                      <input
                        type="text"
                        value={kgbUser?.nama || ''}
                        readOnly
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/70 cursor-not-allowed"
                      />
                    </div>
                  </div>

                  {profilError && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                      <p className="text-red-400 text-sm">{profilError}</p>
                    </div>
                  )}

                  <button
                    onClick={handleDownloadProfil}
                    disabled={profilLoading}
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {profilLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Mencari...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-5 h-5" />
                        <span>Download File</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-white/30 text-xs mt-4 text-center">
                  Klik Download untuk mengunduh file profil Dapodik Anda
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Profil Not Available */}
      {modalProfilNotif && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setModalProfilNotif(false)}
          />
          <div className="relative w-full max-w-sm overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                  <X className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">File Belum Tersedia</h3>
                <p className="text-white/60 mb-4">
                  File profil untuk NIP <span className="text-cyan-400 font-semibold">{kgbUser?.nip || profilNip}</span> belum tersedia.
                </p>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-4">
                  <p className="text-white/50 text-sm mb-2">Hubungi Operator Dapodik:</p>
                  <a 
                    href={`https://wa.me/62895433704646?text=Halo,%20saya%20ingin%20meminta%20file%20profil%20Dapodik%20untuk%20NIP%20${kgbUser?.nip || profilNip}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Operator
                  </a>
                </div>
                <button
                  onClick={() => setModalProfilNotif(false)}
                  className="w-full py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors font-medium"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Rekap Per Kelas */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          />
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Rekap Siswa Per Kelas</h3>
                    <p className="text-white/50 text-sm">SMKN 1 Palopo</p>
                  </div>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {loading && (
                  <div className="flex flex-col items-center justify-center py-12">
                    <Loader2 className="w-10 h-10 text-amber-400 animate-spin mb-4" />
                    <p className="text-white/50">Memuat data siswa...</p>
                  </div>
                )}

                {error && (
                  <div className="text-center py-12">
                    <p className="text-red-400 mb-4">{error}</p>
                    <button
                      onClick={fetchRekapData}
                      className="px-4 py-2 bg-amber-500/20 text-amber-400 rounded-lg hover:bg-amber-500/30 transition-colors"
                    >
                      Coba Lagi
                    </button>
                  </div>
                )}

                {rekapData && !loading && (
                  <>
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-500/20 rounded-2xl p-4 text-center">
                        <p className="text-cyan-400 text-2xl font-bold">{rekapData.totals.lakiLaki}</p>
                        <p className="text-white/50 text-sm">Laki-laki</p>
                      </div>
                      <div className="bg-gradient-to-br from-pink-500/10 to-pink-500/5 border border-pink-500/20 rounded-2xl p-4 text-center">
                        <p className="text-pink-400 text-2xl font-bold">{rekapData.totals.perempuan}</p>
                        <p className="text-white/50 text-sm">Perempuan</p>
                      </div>
                      <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 rounded-2xl p-4 text-center">
                        <p className="text-amber-400 text-2xl font-bold">{rekapData.totals.total}</p>
                        <p className="text-white/50 text-sm">Total</p>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="text-left py-3 px-4 text-white/70 font-semibold text-sm">No</th>
                            <th className="text-left py-3 px-4 text-white/70 font-semibold text-sm">Kelas</th>
                            <th className="text-center py-3 px-4 text-cyan-400 font-semibold text-sm">Laki-laki</th>
                            <th className="text-center py-3 px-4 text-pink-400 font-semibold text-sm">Perempuan</th>
                            <th className="text-center py-3 px-4 text-amber-400 font-semibold text-sm">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {rekapData.data.map((item, index) => (
                            <tr 
                              key={item.kelas}
                              className="border-b border-white/5 hover:bg-white/5 transition-colors"
                            >
                              <td className="py-3 px-4 text-white/50 text-sm">{index + 1}</td>
                              <td className="py-3 px-4 text-white font-medium">{item.kelas}</td>
                              <td className="py-3 px-4 text-center">
                                <span className="inline-flex items-center justify-center min-w-[40px] px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 font-semibold">
                                  {item.lakiLaki}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-center">
                                <span className="inline-flex items-center justify-center min-w-[40px] px-3 py-1 rounded-lg bg-pink-500/10 text-pink-400 font-semibold">
                                  {item.perempuan}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-center">
                                <span className="inline-flex items-center justify-center min-w-[40px] px-3 py-1 rounded-lg bg-amber-500/10 text-amber-400 font-bold">
                                  {item.total}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr className="bg-white/5">
                            <td colSpan={2} className="py-4 px-4 text-white font-bold">TOTAL</td>
                            <td className="py-4 px-4 text-center">
                              <span className="inline-flex items-center justify-center min-w-[40px] px-3 py-1 rounded-lg bg-cyan-500 text-white font-bold">
                                {rekapData.totals.lakiLaki}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-center">
                              <span className="inline-flex items-center justify-center min-w-[40px] px-3 py-1 rounded-lg bg-pink-500 text-white font-bold">
                                {rekapData.totals.perempuan}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-center">
                              <span className="inline-flex items-center justify-center min-w-[40px] px-3 py-1 rounded-lg bg-amber-500 text-white font-bold">
                                {rekapData.totals.total}
                              </span>
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>

                    <p className="text-white/30 text-xs mt-4 text-center">
                      Terakhir diperbarui: {rekapData.lastUpdate}
                    </p>
                  </>
                )}
              </div>

              <div className="p-6 border-t border-white/10 flex justify-between items-center">
                <a
                  href="https://rekap-siswa.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors text-sm"
                >
                  <span>Lihat Rekap Lengkap</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setModalOpen(false)}
                  className="px-6 py-2.5 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors font-medium"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Rekap Per Jurusan */}
      {modalJurusanOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setModalJurusanOpen(false)}
          />
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Rekap Siswa Per Jurusan</h3>
                    <p className="text-white/50 text-sm">SMKN 1 Palopo</p>
                  </div>
                </div>
                <button
                  onClick={() => setModalJurusanOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {loadingJurusan && (
                  <div className="flex flex-col items-center justify-center py-12">
                    <Loader2 className="w-10 h-10 text-amber-400 animate-spin mb-4" />
                    <p className="text-white/50">Memuat data siswa...</p>
                  </div>
                )}

                {errorJurusan && (
                  <div className="text-center py-12">
                    <p className="text-red-400 mb-4">{errorJurusan}</p>
                    <button
                      onClick={fetchJurusanData}
                      className="px-4 py-2 bg-amber-500/20 text-amber-400 rounded-lg hover:bg-amber-500/30 transition-colors"
                    >
                      Coba Lagi
                    </button>
                  </div>
                )}

                {jurusanData && !loadingJurusan && (
                  <>
                    {/* Summary Cards */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-500/20 rounded-2xl p-4 text-center">
                        <p className="text-cyan-400 text-2xl font-bold">{calculateJurusanTotals(jurusanData.data).lakiLaki}</p>
                        <p className="text-white/50 text-sm">Laki-laki</p>
                      </div>
                      <div className="bg-gradient-to-br from-pink-500/10 to-pink-500/5 border border-pink-500/20 rounded-2xl p-4 text-center">
                        <p className="text-pink-400 text-2xl font-bold">{calculateJurusanTotals(jurusanData.data).perempuan}</p>
                        <p className="text-white/50 text-sm">Perempuan</p>
                      </div>
                      <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 rounded-2xl p-4 text-center">
                        <p className="text-amber-400 text-2xl font-bold">{calculateJurusanTotals(jurusanData.data).total}</p>
                        <p className="text-white/50 text-sm">Total</p>
                      </div>
                    </div>

                    {/* Tingkat List */}
                    <div className="space-y-6">
                      {jurusanData.data.map((tingkat) => (
                        <div 
                          key={tingkat.tingkat}
                          className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden"
                        >
                          {/* Tingkat Header */}
                          <div className="p-4 bg-gradient-to-r from-amber-500/10 to-orange-500/5 border-b border-white/10">
                            <div className="flex items-center justify-between">
                              <h4 className="text-white font-bold text-lg">Kelas {tingkat.tingkat === 'X' ? '10' : tingkat.tingkat === 'XI' ? '11' : tingkat.tingkat === 'XII' ? '12' : tingkat.tingkat}</h4>
                              <div className="flex items-center gap-4 text-sm">
                                <span className="text-white/50">{tingkat.totalRombel} Rombel</span>
                                <span className="text-cyan-400">{tingkat.totalLakiLaki} L</span>
                                <span className="text-pink-400">{tingkat.totalPerempuan} P</span>
                                <span className="text-amber-400 font-bold">{tingkat.totalSiswa}</span>
                              </div>
                            </div>
                          </div>

                          {/* Jurusan Table */}
                          <div className="p-4">
                            <table className="w-full">
                              <thead>
                                <tr className="border-b border-white/10">
                                  <th className="text-left py-2 px-3 text-white/70 font-semibold text-sm">No</th>
                                  <th className="text-left py-2 px-3 text-white/70 font-semibold text-sm">Kompetensi Keahlian</th>
                                  <th className="text-center py-2 px-3 text-white/70 font-semibold text-sm">Rombel</th>
                                  <th className="text-center py-2 px-3 text-cyan-400 font-semibold text-sm">L</th>
                                  <th className="text-center py-2 px-3 text-pink-400 font-semibold text-sm">P</th>
                                  <th className="text-center py-2 px-3 text-amber-400 font-semibold text-sm">Total</th>
                                </tr>
                              </thead>
                              <tbody>
                                {tingkat.jurusanList.map((jurusan, idx) => (
                                  <tr key={jurusan.jurusan} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="py-3 px-3 text-white/50 text-sm">{idx + 1}</td>
                                    <td className="py-3 px-3 text-white font-medium text-sm">{jurusan.jurusan}</td>
                                    <td className="py-3 px-3 text-center">
                                      <span className="inline-flex items-center justify-center min-w-[32px] px-2 py-0.5 rounded-md bg-violet-500/10 text-violet-400 font-semibold text-sm">
                                        {jurusan.rombel}
                                      </span>
                                    </td>
                                    <td className="py-3 px-3 text-center">
                                      <span className="text-cyan-400 font-semibold">{jurusan.lakiLaki}</span>
                                    </td>
                                    <td className="py-3 px-3 text-center">
                                      <span className="text-pink-400 font-semibold">{jurusan.perempuan}</span>
                                    </td>
                                    <td className="py-3 px-3 text-center">
                                      <span className="text-amber-400 font-bold">{jurusan.total}</span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                              <tfoot>
                                <tr className="bg-white/5">
                                  <td colSpan={2} className="py-3 px-3 text-white font-bold text-sm">Total Kelas {tingkat.tingkat === 'X' ? '10' : tingkat.tingkat === 'XI' ? '11' : '12'}</td>
                                  <td className="py-3 px-3 text-center">
                                    <span className="inline-flex items-center justify-center min-w-[32px] px-2 py-0.5 rounded-md bg-violet-500 text-white font-bold text-sm">
                                      {tingkat.totalRombel}
                                    </span>
                                  </td>
                                  <td className="py-3 px-3 text-center">
                                    <span className="text-cyan-400 font-bold">{tingkat.totalLakiLaki}</span>
                                  </td>
                                  <td className="py-3 px-3 text-center">
                                    <span className="text-pink-400 font-bold">{tingkat.totalPerempuan}</span>
                                  </td>
                                  <td className="py-3 px-3 text-center">
                                    <span className="text-amber-400 font-bold">{tingkat.totalSiswa}</span>
                                  </td>
                                </tr>
                              </tfoot>
                            </table>
                          </div>
                        </div>
                      ))}
                    </div>

                    <p className="text-white/30 text-xs mt-4 text-center">
                      Terakhir diperbarui: {jurusanData.lastUpdate}
                    </p>
                  </>
                )}
              </div>

              <div className="p-6 border-t border-white/10 flex justify-between items-center">
                <a
                  href="https://rekap-siswa.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors text-sm"
                >
                  <span>Lihat Rekap Lengkap</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setModalJurusanOpen(false)}
                  className="px-6 py-2.5 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors font-medium"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Rekap Siswa (dari kartu Beranda) */}
      {modalSiswaOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setModalSiswaOpen(false)}
          />
          <div className="relative w-full max-w-md overflow-hidden">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Rekap Siswa</h3>
                    <p className="text-white/50 text-sm">SMKN 1 Palopo</p>
                  </div>
                </div>
                <button
                  onClick={() => setModalSiswaOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-500/20 rounded-2xl p-4 text-center">
                    <p className="text-cyan-400 text-3xl font-bold">{siswaDetail.lakiLaki.toLocaleString()}</p>
                    <p className="text-white/50 text-sm mt-1">Laki-laki</p>
                  </div>
                  <div className="bg-gradient-to-br from-pink-500/10 to-pink-500/5 border border-pink-500/20 rounded-2xl p-4 text-center">
                    <p className="text-pink-400 text-3xl font-bold">{siswaDetail.perempuan.toLocaleString()}</p>
                    <p className="text-white/50 text-sm mt-1">Perempuan</p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 rounded-2xl p-4 text-center">
                    <p className="text-amber-400 text-3xl font-bold">{siswaDetail.total.toLocaleString()}</p>
                    <p className="text-white/50 text-sm mt-1">Total</p>
                  </div>
                </div>

                {/* Info text */}
                <p className="text-white/40 text-sm text-center">
                  Data siswa SMKN 1 Palopo tahun ajaran ini
                </p>
              </div>

              <div className="p-6 border-t border-white/10 flex justify-between items-center">
                <a
                  href="https://rekap-siswa.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors text-sm"
                >
                  <span>Lihat Rekap Lengkap</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setModalSiswaOpen(false)}
                  className="px-6 py-2.5 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors font-medium"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className={`flex items-center justify-between transition-all duration-500 ${scrolled ? 'backdrop-blur-2xl bg-black/60 border border-white/10 rounded-2xl px-6 py-3 shadow-2xl shadow-emerald-500/5' : ''}`}>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-500 blur-lg opacity-50 rounded-xl" />
                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 via-green-500 to-teal-500 flex items-center justify-center">
                  <School className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <span className="text-white font-bold text-lg tracking-tight">SMKN 1 Palopo</span>
                <p className="text-emerald-400/70 text-xs font-medium">Layanan Dapodik</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-1">
              {['Beranda', 'Layanan', 'Kontak'].map((item, i) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="px-4 py-2 text-white/70 hover:text-white transition-colors text-sm font-medium rounded-lg hover:bg-white/5"
                >
                  {item}
                </a>
              ))}
            </div>
            
            {/* User Info & Logout */}
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center text-xs font-bold text-white">
                  {kgbUser?.nama?.charAt(0) || 'U'}
                </div>
                <span className="text-white/80 text-sm font-medium max-w-[120px] truncate">{kgbUser?.nama || 'User'}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium rounded-xl hover:bg-red-500/20 hover:border-red-400/50 transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>

            <button 
              className="md:hidden p-2 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-3 backdrop-blur-2xl bg-black/80 border border-white/10 rounded-2xl p-4 space-y-2">
              {/* User Info Mobile */}
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center text-sm font-bold text-white">
                    {kgbUser?.nama?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className="text-white font-medium">{kgbUser?.nama || 'User'}</p>
                    <p className="text-white/50 text-xs">NIP: {kgbUser?.nip || '-'}</p>
                  </div>
                </div>
              </div>
              
              {['Beranda', 'Layanan', 'Kontak'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block px-4 py-3 text-white/70 hover:text-white transition-colors text-sm font-medium rounded-xl hover:bg-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              
              {/* Logout Button Mobile */}
              <button 
                onClick={() => {
                  setMobileMenuOpen(false)
                  handleLogout()
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 transition-colors text-sm font-medium rounded-xl hover:bg-red-500/10"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="beranda" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 backdrop-blur-sm mb-8">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 text-sm font-medium">Sistem Informasi Data Pendidikan</span>
          </div>

          <div className="relative mb-6">
            <h1 className="text-[12vw] md:text-[10rem] font-black leading-none tracking-tighter select-none">
              <span className="inline-block bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">
                DAPODIK
              </span>
            </h1>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent rounded-full blur-sm" />
          </div>

          <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-4 font-light">
            Data Pokok Pendidikan
          </p>
          <p className="text-emerald-400/80 text-lg mb-12">
            SMKN 1 Palopo — Sulawesi Selatan
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => {
              const CardInner = (
                <>
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative backdrop-blur-xl bg-white/[0.03] border border-white/[0.08] rounded-3xl p-6 hover:bg-white/[0.06] transition-all duration-300 hover:border-white/20 group-hover:scale-[1.02]">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl md:text-5xl font-bold text-white">
                        {counters[index].toLocaleString()}
                      </span>
                      {stat.suffix && <span className="text-2xl text-white/60">{stat.suffix}</span>}
                    </div>
                    <p className={`text-transparent bg-clip-text bg-gradient-to-r ${stat.gradient} font-semibold mt-1`}>
                      {stat.label}
                    </p>
                    <p className="text-white/40 text-xs mt-1">{stat.description}</p>
                    {stat.href && (
                      <p className="text-emerald-400/70 text-xs mt-2 flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" />
                        Lihat Rekap
                      </p>
                    )}
                  </div>
                </>
              )

              if (stat.href) {
                return (
                  <a
                    key={index}
                    href={stat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative cursor-pointer"
                  >
                    {CardInner}
                  </a>
                )
              }

              return (
                <div
                  key={index}
                  className="group relative"
                >
                  {CardInner}
                </div>
              )
            })}
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
            <span className="text-white/40 text-xs">Scroll untuk lebih</span>
            <ChevronDown className="w-5 h-5 text-emerald-400" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 text-sm font-medium">Pilih Layanan</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              Layanan{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-cyan-400 bg-clip-text text-transparent">
                Kami
              </span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto text-lg">
              Berbagai layanan administrasi dan pengelolaan data pendidikan untuk memudahkan tugas Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => {
              const CardContent = (
                <>
                  <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-10 rounded-3xl blur-2xl transition-opacity duration-700`} />
                  
                  <div className="relative backdrop-blur-xl bg-white/[0.03] border border-white/[0.08] rounded-3xl p-8 hover:bg-white/[0.05] transition-all duration-300 hover:border-white/20 group-hover:translate-y-[-8px]">
                    <div className="flex items-start gap-5 mb-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <service.icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-white/50 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, i) => {
                        const isClickable = service.clickableFeatures.includes(feature)
                        return (
                          <button
                            key={i}
                            onClick={(e) => {
                              if (isClickable) {
                                e.preventDefault()
                                e.stopPropagation()
                                handleFeatureClick(feature)
                              }
                            }}
                            className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                              isClickable 
                                ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border-amber-500/30 hover:border-amber-400 hover:text-amber-200 cursor-pointer' 
                                : 'bg-white/5 text-white/70 border-white/5'
                            }`}
                          >
                            {feature}
                          </button>
                        )
                      })}
                    </div>

                    <div className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </>
              )

              // Jika isKGB true (Input KGB/Kenaikan Pangkat), tampilkan modal pilihan
              if (service.isKGB) {
                return (
                  <div
                    key={index}
                    className="group relative cursor-pointer"
                    onClick={() => setModalPilihanOpen(true)}
                  >
                    {CardContent}
                  </div>
                )
              }

              // Jika isAbsen true (Absen Siswa), tampilkan modal absen
              if (service.isAbsen) {
                return (
                  <div
                    key={index}
                    className="group relative cursor-pointer"
                    onClick={() => {
                      setModalAbsenOpen(true)
                      fetchAbsenFiles()
                    }}
                  >
                    {CardContent}
                  </div>
                )
              }

              // Jika isProfil true (Profil Dapodik), tampilkan modal profil
              if (service.isProfil) {
                return (
                  <div
                    key={index}
                    className="group relative cursor-pointer"
                    onClick={() => setModalProfilOpen(true)}
                  >
                    {CardContent}
                  </div>
                )
              }

              // Jika showModal true (Rekap Siswa), kartu bisa diklik + tombol features
              if (service.showModal && !service.isKGB && !service.isAbsen && !service.isProfil) {
                return (
                  <div
                    key={index}
                    className="group relative cursor-pointer"
                    onClick={() => setModalSiswaOpen(true)}
                  >
                    {CardContent}
                  </div>
                )
              }

              return service.href ? (
                <a
                  key={index}
                  href={service.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative cursor-pointer block"
                >
                  {CardContent}
                </a>
              ) : (
                <div
                  key={index}
                  className="group relative cursor-pointer"
                >
                  {CardContent}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="relative py-24 px-4 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px]" />
        
        <div className="max-w-6xl mx-auto relative">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 mb-6">
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 text-sm font-medium">Get in Touch</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              Hubungi <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-400 to-cyan-400">Kami</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto text-lg">
              Butuh bantuan atau informasi lebih lanjut? Kami siap membantu Anda
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {/* Main Contact Card */}
            <div className="lg:col-span-3 relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/[0.1] rounded-3xl p-8 h-full hover:border-emerald-500/30 transition-all duration-300">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/25">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Hubungi Kami</h3>
                    <p className="text-white/50 text-sm">Pilih cara yang paling nyaman</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* WhatsApp */}
                  <a 
                    href="https://wa.me/62895433704646?text=Halo,%20saya%20ingin%20bertanya%20tentang%20layanan%20Dapodik%20SMKN%201%20Palopo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/item flex items-center gap-5 p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/20 hover:border-emerald-400/50 hover:from-emerald-500/20 transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover/item:scale-110 transition-transform">
                      <MessageCircle className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold text-lg">WhatsApp</p>
                      <p className="text-emerald-400 font-medium">0895433704646</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover/item:bg-emerald-500/30 transition-colors">
                      <ExternalLink className="w-5 h-5 text-white/70 group-hover/item:text-white transition-colors" />
                    </div>
                  </a>

                  {/* Email */}
                  <a 
                    href="mailto:zlfitrah02@gmail.com"
                    className="group/item flex items-center gap-5 p-5 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-transparent border border-cyan-500/20 hover:border-cyan-400/50 hover:from-cyan-500/20 transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover/item:scale-110 transition-transform">
                      <Mail className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold text-lg">Email</p>
                      <p className="text-cyan-400 font-medium">zlfitrah02@gmail.com</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover/item:bg-cyan-500/30 transition-colors">
                      <ExternalLink className="w-5 h-5 text-white/70 group-hover/item:text-white transition-colors" />
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Admin Profile Card */}
            <div className="lg:col-span-2 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/15 to-green-500/15 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/[0.1] rounded-3xl p-8 h-full hover:border-emerald-500/30 transition-all duration-300 flex flex-col">
                <div className="text-center flex-1 flex flex-col justify-center">
                  {/* Avatar */}
                  <div className="relative inline-block mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full blur-lg opacity-50 animate-pulse" />
                    <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 via-green-500 to-teal-500 flex items-center justify-center text-3xl font-bold text-white shadow-2xl shadow-emerald-500/30">
                      ZS
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center border-4 border-[#0a0a0a]">
                      <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                    </div>
                  </div>

                  {/* Info */}
                  <h3 className="text-2xl font-bold text-white mb-1">Zulfitrah Sudir</h3>
                  <p className="text-emerald-400 font-medium mb-2">Admin Dapodik</p>
                  <p className="text-white/40 text-sm mb-6">Operator Data Pokok Pendidikan</p>

                  {/* School Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mx-auto">
                    <School className="w-4 h-4 text-emerald-400" />
                    <span className="text-white/70 text-sm">SMKN 1 Palopo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-4 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
                <School className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="text-white/60 text-sm font-medium">SMKN 1 Palopo</span>
                <span className="text-white/30 text-sm mx-2">•</span>
                <span className="text-white/40 text-sm">Layanan Dapodik</span>
              </div>
            </div>
            <p className="text-white/30 text-sm">
              © 2026 Dikelola dengan ❤️ untuk Pendidikan Indonesia
            </p>
          </div>
        </div>
      </footer>
        </>
      )}
    </div>
  )
}
