import { NextRequest, NextResponse } from 'next/server'
import { APPS_SCRIPT_URL } from '@/lib/config'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const nip = searchParams.get('nip')

    if (!nip) {
      return NextResponse.json({
        success: false,
        error: 'NIP harus diisi'
      })
    }

    // Use the same Apps Script URL from config
    const appsScriptUrl = APPS_SCRIPT_URL

    if (!appsScriptUrl) {
      return NextResponse.json({
        success: false,
        error: 'Server belum dikonfigurasi'
      })
    }

    // Call Google Apps Script to find file by NIP
    const response = await fetch(`${appsScriptUrl}?action=getFile&nip=${encodeURIComponent(nip)}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const data = await response.json()
    console.log('Profil Dapodik Response:', JSON.stringify(data))

    if (data.success && data.fileId) {
      return NextResponse.json({
        success: true,
        fileId: data.fileId,
        fileName: data.fileName || ''
      })
    } else {
      return NextResponse.json({
        success: false,
        error: data.error || 'File tidak ditemukan'
      })
    }
  } catch (error) {
    console.error('Profil Dapodik Error:', error)
    return NextResponse.json({
      success: false,
      error: 'Gagal menghubungi server'
    })
  }
}
