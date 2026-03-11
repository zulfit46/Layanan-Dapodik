import { NextResponse } from 'next/server'

interface StudentData {
  kelas: string
  lakiLaki: number
  perempuan: number
  total: number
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

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'kelas'
    
    const sheetId = '1oyHRvYe3oMkKBU0DOK_JIBrfZ-yDiWuO8EEkOkTwwiY'
    const sheetName = 'Data'
    
    // Fetch CSV from Google Sheets
    const response = await fetch(
      `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`
    )
    
    if (!response.ok) {
      throw new Error('Failed to fetch data from Google Sheets')
    }
    
    const csvText = await response.text()
    const rows = parseCSV(csvText)
    
    if (rows.length < 2) {
      return NextResponse.json({ error: 'No data found' }, { status: 404 })
    }
    
    // Find column indices based on headers
    const headers = rows[0]
    let kelasLengkapCol = 1  // Kolom B: Nama kelas lengkap (e.g., "10 AKL 1")
    let tingkatCol = 2       // Kolom C: Tingkat (10, 11, 12)
    let lpCol = 6           // Kolom G: L/P
    let jurusanCol = 10     // Kolom K: Jurusan
    
    // Try to auto-detect columns
    headers.forEach((header: string, index: number) => {
      const h = header.trim().toLowerCase()
      if (h === 'l/p' || h === 'jenis kelamin') {
        lpCol = index
      }
      if (h === 'jurusan' || h.includes('kompetensi')) {
        jurusanCol = index
      }
      if (h === 'kelas' && index === 1) {
        kelasLengkapCol = index
      }
    })
    
    // If requesting jurusan data
    if (type === 'jurusan') {
      const jurusanData = processJurusanByTingkat(rows, kelasLengkapCol, tingkatCol, lpCol, jurusanCol)
      return NextResponse.json({
        success: true,
        type: 'jurusan',
        data: jurusanData,
        lastUpdate: new Date().toLocaleString('id-ID', {
          timeZone: 'Asia/Makassar',
          dateStyle: 'full',
          timeStyle: 'short'
        })
      })
    }
    
    // Default: process per kelas data
    const classData: Record<string, { lakiLaki: number; perempuan: number }> = {}
    
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i]
      const kelas = row[kelasLengkapCol]?.trim()
      const lp = row[lpCol]?.trim().toUpperCase()
      
      if (kelas && kelas !== '') {
        if (!classData[kelas]) {
          classData[kelas] = { lakiLaki: 0, perempuan: 0 }
        }
        
        if (lp === 'L') {
          classData[kelas].lakiLaki++
        } else if (lp === 'P') {
          classData[kelas].perempuan++
        }
      }
    }
    
    // Convert to array and sort by class name
    const result: StudentData[] = Object.entries(classData)
      .map(([kelas, data]) => ({
        kelas,
        lakiLaki: data.lakiLaki,
        perempuan: data.perempuan,
        total: data.lakiLaki + data.perempuan
      }))
      .sort((a, b) => {
        // Extract tingkat for sorting
        const getTingkat = (k: string) => {
          if (k.includes('12') || k.includes('XII')) return 3
          if (k.includes('11') || k.includes('XI')) return 2
          if (k.includes('10') || k.includes('X ')) return 1
          return 0
        }
        const tA = getTingkat(a.kelas)
        const tB = getTingkat(b.kelas)
        if (tA !== tB) return tB - tA
        return a.kelas.localeCompare(b.kelas)
      })
    
    const totals = {
      kelas: 'TOTAL',
      lakiLaki: result.reduce((sum, item) => sum + item.lakiLaki, 0),
      perempuan: result.reduce((sum, item) => sum + item.perempuan, 0),
      total: result.reduce((sum, item) => sum + item.total, 0)
    }
    
    return NextResponse.json({
      success: true,
      type: 'kelas',
      data: result,
      totals,
      lastUpdate: new Date().toLocaleString('id-ID', {
        timeZone: 'Asia/Makassar',
        dateStyle: 'full',
        timeStyle: 'short'
      })
    })
    
  } catch (error) {
    console.error('Error fetching rekap siswa:', error)
    return NextResponse.json(
      { error: 'Gagal mengambil data dari Google Sheets' },
      { status: 500 }
    )
  }
}

// Extract tingkat from kelas string
function extractTingkat(kelas: string): string {
  const upper = kelas.toUpperCase()
  
  // Check for 12/XII first
  if (upper.includes('12') || upper.includes('XII')) {
    return 'XII'
  }
  
  // Check for 11/XI
  if (upper.includes('11') || (upper.includes('XI') && !upper.includes('XII'))) {
    return 'XI'
  }
  
  // Check for 10/X
  if (upper.includes('10') || /\bX\b/.test(upper) || upper.startsWith('X ')) {
    return 'X'
  }
  
  return 'Lainnya'
}

// Process jurusan data grouped by tingkat
function processJurusanByTingkat(
  rows: string[][], 
  kelasLengkapCol: number,
  tingkatCol: number,
  lpCol: number, 
  jurusanCol: number
): TingkatData[] {
  // Group by tingkat -> jurusan -> kelas lengkap (for counting rombel)
  const tingkatData: Record<string, {
    jurusanData: Record<string, {
      kelasSet: Set<string>
      lakiLaki: number
      perempuan: number
    }>
  }> = {}
  
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i]
    const kelasLengkap = row[kelasLengkapCol]?.trim()  // e.g., "10 AKL 1"
    const tingkatValue = row[tingkatCol]?.trim()       // e.g., "10"
    const lp = row[lpCol]?.trim().toUpperCase()
    const jurusan = row[jurusanCol]?.trim() || 'Tidak Diketahui'
    
    if (kelasLengkap && kelasLengkap !== '') {
      // Use tingkat column value if available, else extract from kelas lengkap
      let tingkat = tingkatValue
      if (!tingkat || tingkat === '') {
        tingkat = extractTingkat(kelasLengkap)
      } else {
        // Convert to roman numerals
        if (tingkat === '12') tingkat = 'XII'
        else if (tingkat === '11') tingkat = 'XI'
        else if (tingkat === '10') tingkat = 'X'
      }
      
      if (!tingkatData[tingkat]) {
        tingkatData[tingkat] = { jurusanData: {} }
      }
      if (!tingkatData[tingkat].jurusanData[jurusan]) {
        tingkatData[tingkat].jurusanData[jurusan] = {
          kelasSet: new Set(),
          lakiLaki: 0,
          perempuan: 0
        }
      }
      
      // Add kelas lengkap to set (for counting rombel)
      tingkatData[tingkat].jurusanData[jurusan].kelasSet.add(kelasLengkap)
      
      if (lp === 'L') {
        tingkatData[tingkat].jurusanData[jurusan].lakiLaki++
      } else if (lp === 'P') {
        tingkatData[tingkat].jurusanData[jurusan].perempuan++
      }
    }
  }
  
  // Convert to array format
  const result: TingkatData[] = Object.entries(tingkatData)
    .map(([tingkat, data]) => {
      const jurusanList: JurusanKelasData[] = Object.entries(data.jurusanData)
        .map(([jurusan, jData]) => ({
          jurusan,
          tingkat,
          rombel: jData.kelasSet.size,
          lakiLaki: jData.lakiLaki,
          perempuan: jData.perempuan,
          total: jData.lakiLaki + jData.perempuan
        }))
        .sort((a, b) => b.total - a.total) // Sort by total descending
      
      return {
        tingkat,
        jurusanList,
        totalRombel: jurusanList.reduce((sum, j) => sum + j.rombel, 0),
        totalLakiLaki: jurusanList.reduce((sum, j) => sum + j.lakiLaki, 0),
        totalPerempuan: jurusanList.reduce((sum, j) => sum + j.perempuan, 0),
        totalSiswa: jurusanList.reduce((sum, j) => sum + j.total, 0)
      }
    })
    .sort((a, b) => {
      // Sort by tingkat: XII, XI, X
      const order: Record<string, number> = { 'XII': 3, 'XI': 2, 'X': 1 }
      return (order[b.tingkat] || 0) - (order[a.tingkat] || 0)
    })
  
  return result
}

// CSV Parser
function parseCSV(text: string): string[][] {
  const rows: string[][] = []
  let currentRow: string[] = []
  let currentCell = ''
  let inQuotes = false
  
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    const nextChar = text[i + 1]
    
    if (inQuotes) {
      if (char === '"') {
        if (nextChar === '"') {
          currentCell += '"'
          i++
        } else {
          inQuotes = false
        }
      } else {
        currentCell += char
      }
    } else {
      if (char === '"') {
        inQuotes = true
      } else if (char === ',') {
        currentRow.push(currentCell)
        currentCell = ''
      } else if (char === '\n' || (char === '\r' && nextChar === '\n')) {
        currentRow.push(currentCell)
        rows.push(currentRow)
        currentRow = []
        currentCell = ''
        if (char === '\r') i++
      } else if (char !== '\r') {
        currentCell += char
      }
    }
  }
  
  if (currentCell || currentRow.length > 0) {
    currentRow.push(currentCell)
    rows.push(currentRow)
  }
  
  return rows
}
