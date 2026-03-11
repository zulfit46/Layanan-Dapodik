import { NextRequest, NextResponse } from 'next/server'
import { APPS_SCRIPT_URL } from '@/lib/config'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const nip = searchParams.get('nip')
    const admin = searchParams.get('admin')

    if (!nip) {
      return NextResponse.json({
        success: false,
        error: 'NIP harus diisi'
      })
    }

    // Call Google Apps Script to fetch data
    // If admin mode, use action=lihatsemua instead of lihatdata
    const action = admin === 'true' ? 'lihatsemua' : 'lihatdata'
    const url = admin === 'true' 
      ? `${APPS_SCRIPT_URL}?action=${action}`
      : `${APPS_SCRIPT_URL}?action=${action}&nip=${encodeURIComponent(nip)}`

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const data = await response.json()
    console.log('Lihat Data Response:', JSON.stringify(data))

    if (data.success) {
      return NextResponse.json({
        success: true,
        data: data.data
      })
    } else {
      return NextResponse.json({
        success: false,
        error: data.error || 'Gagal mengambil data'
      })
    }
  } catch (error) {
    console.error('Lihat Data Error:', error)
    return NextResponse.json({
      success: false,
      error: 'Gagal menghubungi server'
    })
  }
}
