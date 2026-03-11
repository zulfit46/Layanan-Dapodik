import { NextRequest, NextResponse } from 'next/server'
import { APPS_SCRIPT_URL } from '@/lib/config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nip, nama, gol, no_sk, tgl_sk, TMT_kgb, masa_kerja_tahun, masa_kerja_bln, gaji_pokok } = body

    // Validate required fields
    if (!nip || !nama || !gol || !no_sk || !tgl_sk || !TMT_kgb || !masa_kerja_tahun || !masa_kerja_bln || !gaji_pokok) {
      return NextResponse.json({
        success: false,
        error: 'Semua field harus diisi'
      })
    }

    // Generate unique timestamp for this submission
    const timestamp = new Date().toISOString()

    // Submit data to Google Apps Script
    const formData = new FormData()
    formData.append('action', 'inputkgb')
    formData.append('mode', 'insert') // Force insert mode - always add new row
    formData.append('timestamp', timestamp)
    formData.append('nip', nip)
    formData.append('nama', nama)
    formData.append('gol', gol)
    formData.append('no_sk', no_sk)
    formData.append('tgl_sk', tgl_sk)
    formData.append('TMT_kgb', TMT_kgb)
    formData.append('masa_kerja_tahun', masa_kerja_tahun)
    formData.append('masa_kerja_bln', masa_kerja_bln)
    formData.append('gaji_pokok', gaji_pokok)

    console.log('KGB Submit - Sending insert request with timestamp:', timestamp)

    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      body: formData,
    })

    const data = await response.json()
    console.log('KGB Submit Response:', JSON.stringify(data))

    if (data.success) {
      return NextResponse.json({
        success: true,
        message: 'Data KGB berhasil disimpan'
      })
    } else {
      return NextResponse.json({
        success: false,
        error: data.error || 'Gagal menyimpan data'
      })
    }
  } catch (error) {
    console.error('KGB Submit Error:', error)
    return NextResponse.json({
      success: false,
      error: 'Gagal menghubungi server'
    })
  }
}
