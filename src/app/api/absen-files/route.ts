import { NextResponse } from 'next/server'

// Google Apps Script URL for fetching absen files
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwYwqeaDum7il2TKqw9TKPanapSdmr4fSYOU_VbkVUmsG3-_6Qgrhjm8zOtoXHzdyrmyg/exec'

// Cache for file mapping
let cachedFileMapping: Record<string, string> = {}
let lastFetchTime = 0
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const forceRefresh = searchParams.get('refresh') === 'true'

    // Use cache if still valid and not forcing refresh
    if (!forceRefresh && Object.keys(cachedFileMapping).length > 0 && Date.now() - lastFetchTime < CACHE_DURATION) {
      return NextResponse.json({
        success: true,
        files: cachedFileMapping,
        cached: true
      })
    }

    // Fetch from Google Apps Script
    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error('Failed to fetch from Apps Script')
    }

    const data = await response.json()

    if (!data.success) {
      throw new Error(data.error || 'Failed to get files')
    }

    // Map file names to IDs
    const fileMapping: Record<string, string> = {}
    
    if (data.files && Array.isArray(data.files)) {
      data.files.forEach((file: { name: string; cleanName: string; id: string }) => {
        // Use cleanName (without extension) as key
        fileMapping[file.cleanName] = file.id
        
        // Also store original name with extension variations
        const nameWithoutExt = file.name.replace(/\.(pdf|xlsx|doc|docx|xls)$/i, '').trim()
        fileMapping[nameWithoutExt] = file.id
        
        // Handle underscore/hyphen variations
        const normalized = nameWithoutExt.replace(/[-_]/g, ' ')
        fileMapping[normalized] = file.id
      })
    }

    // Update cache
    cachedFileMapping = fileMapping
    lastFetchTime = Date.now()

    return NextResponse.json({
      success: true,
      files: fileMapping,
      totalFiles: data.totalFiles || Object.keys(fileMapping).length,
      cached: false,
      refreshed: forceRefresh
    })

  } catch (error) {
    console.error('Error fetching absen files:', error)
    
    // Return cached data if available, even if expired
    if (Object.keys(cachedFileMapping).length > 0) {
      return NextResponse.json({
        success: true,
        files: cachedFileMapping,
        cached: true,
        error: 'Using cached data due to fetch error'
      })
    }

    return NextResponse.json({
      success: false,
      files: {},
      error: 'Gagal mengambil daftar file dari Google Drive'
    })
  }
}
