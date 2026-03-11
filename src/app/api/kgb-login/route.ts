import { NextRequest, NextResponse } from 'next/server'
import { APPS_SCRIPT_URL } from '@/lib/config'

export async function POST(request: NextRequest) {
  try {
    const { nip } = await request.json()

    if (!nip) {
      return NextResponse.json({
        success: false,
        error: 'NIP harus diisi'
      })
    }

    // Admin mode - bypass verification
    if (nip === 'satuduatiga') {
      return NextResponse.json({
        success: true,
        data: {
          nip: 'satuduatiga',
          nama: 'Admin (Semua Data)'
        }
      })
    }

    const appsScriptUrl = APPS_SCRIPT_URL

    if (!appsScriptUrl) {
      return NextResponse.json({
        success: false,
        error: 'Server belum dikonfigurasi'
      })
    }

    // Call Google Apps Script to verify NIP
    const response = await fetch(`${appsScriptUrl}?action=login&nip=${encodeURIComponent(nip)}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const data = await response.json()
    console.log('KGB Login Response:', JSON.stringify(data))

    if (data.success) {
      // Handle different response formats
      const userData = data.data || data
      return NextResponse.json({
        success: true,
        data: {
          nip: userData.nip || nip,
          nama: userData.nama || userData.name || '',
          kelas: userData.kelas || ''
        }
      })
    } else {
      return NextResponse.json({
        success: false,
        error: data.error || data.message || 'NIP tidak ditemukan'
      })
    }
  } catch (error) {
    console.error('KGB Login Error:', error)
    return NextResponse.json({
      success: false,
      error: 'Gagal menghubungi server'
    })
  }
}
