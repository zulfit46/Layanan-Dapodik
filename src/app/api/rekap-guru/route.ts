import { NextResponse } from 'next/server'

interface PersonStats {
  total: number
  lakiLaki: number
  perempuan: number
}

async function fetchSheetData(sheetId: string, sheetName: string): Promise<string[][]> {
  const response = await fetch(
    `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`
  )
  
  if (!response.ok) {
    throw new Error(`Failed to fetch data from sheet: ${sheetName}`)
  }
  
  const csvText = await response.text()
  return parseCSV(csvText)
}

function countByGender(rows: string[][]): PersonStats {
  if (rows.length < 2) {
    return { total: 0, lakiLaki: 0, perempuan: 0 }
  }
  
  // Find column index for gender (L/P) - Column D is index 3
  const headers = rows[0]
  let genderCol = 3 // Default to column D
  
  headers.forEach((header: string, index: number) => {
    const h = header.trim().toLowerCase()
    if (h.includes('laki') || h.includes('jenis kelamin') || h === 'l/p' || h.includes('jk')) {
      genderCol = index
    }
  })
  
  let lakiLaki = 0
  let perempuan = 0
  
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i]
    const gender = row[genderCol]?.trim().toUpperCase()
    
    if (gender === 'L' || gender === 'LAKI-LAKI' || gender === 'LAKI') {
      lakiLaki++
    } else if (gender === 'P' || gender === 'PEREMPUAN') {
      perempuan++
    }
  }
  
  return {
    total: lakiLaki + perempuan,
    lakiLaki,
    perempuan
  }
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

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type') || 'all'
  
  const sheetId = '1eaRI6SQ7F4XZCwnggZdaYumrU-Rff0A5f2ihr53brjE'
  
  try {
    if (type === 'guru') {
      const rows = await fetchSheetData(sheetId, 'guru')
      const stats = countByGender(rows)
      
      return NextResponse.json({
        success: true,
        ...stats,
        lastUpdate: new Date().toLocaleString('id-ID', {
          timeZone: 'Asia/Makassar',
          dateStyle: 'full',
          timeStyle: 'short'
        })
      })
    }
    
    if (type === 'tendik') {
      const rows = await fetchSheetData(sheetId, 'tendik')
      const stats = countByGender(rows)
      
      return NextResponse.json({
        success: true,
        ...stats,
        lastUpdate: new Date().toLocaleString('id-ID', {
          timeZone: 'Asia/Makassar',
          dateStyle: 'full',
          timeStyle: 'short'
        })
      })
    }
    
    // Default: fetch both
    const [guruRows, tendikRows] = await Promise.all([
      fetchSheetData(sheetId, 'guru'),
      fetchSheetData(sheetId, 'tendik')
    ])
    
    const guruStats = countByGender(guruRows)
    const tendikStats = countByGender(tendikRows)
    
    return NextResponse.json({
      success: true,
      guru: guruStats,
      tendik: tendikStats,
      lastUpdate: new Date().toLocaleString('id-ID', {
        timeZone: 'Asia/Makassar',
        dateStyle: 'full',
        timeStyle: 'short'
      })
    })
    
  } catch (error) {
    console.error('Error fetching rekap data:', error)
    return NextResponse.json(
      { error: 'Gagal mengambil data dari Google Sheets' },
      { status: 500 }
    )
  }
}
