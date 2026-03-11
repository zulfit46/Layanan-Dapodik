import { NextRequest, NextResponse } from 'next/server'
import { APPS_SCRIPT_URL } from '@/lib/config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nip, nama, gol, tgl_sk, tmt, masa_kerja_thn, masa_kerja_bln } = body

    // Validate required fields
    if (!nip || !nama || !gol || !tgl_sk || !tmt || !masa_kerja_thn || !masa_kerja_bln) {
      return NextResponse.json({
        success: false,
        error: 'Semua field harus diisi'
      })
    }

    // Generate unique timestamp for this submission
    const timestamp = new Date().toISOString()

    // Submit data to Google Apps Script
    const formData = new FormData()
    formData.append('action', 'inputpangkat')
    formData.append('mode', 'insert') // Force insert mode - always add new row
    formData.append('timestamp', timestamp)
    formData.append('nip', nip)
    formData.append('nama', nama)
    formData.append('gol', gol)
    formData.append('tgl_sk', tgl_sk)
    formData.append('tmt', tmt)
    formData.append('masa_kerja_thn', masa_kerja_thn)
    formData.append('masa_kerja_bln', masa_kerja_bln)

    console.log('Pangkat Submit - Sending insert request with timestamp:', timestamp)

    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      body: formData,
    })

    const data = await response.json()
    console.log('Pangkat Submit Response:', JSON.stringify(data))

    if (data.success) {
      return NextResponse.json({
        success: true,
        message: 'Data Kenaikan Pangkat berhasil disimpan'
      })
    } else {
      return NextResponse.json({
        success: false,
        error: data.error || 'Gagal menyimpan data'
      })
    }
  } catch (error) {
    console.error('Kenaikan Pangkat Submit Error:', error)
    return NextResponse.json({
      success: false,
      error: 'Gagal menghubungi server'
    })
  }
}
