import { NextRequest, NextResponse } from 'next/server'
import { APPS_SCRIPT_URL } from '@/lib/config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nip, nama, gol, no_sk, tgl_sk, tmt, masa_kerja_thn, masa_kerja_bln } = body

    // Validate required fields
    if (!nip || !nama || !gol || !tgl_sk || !tmt || !masa_kerja_thn || !masa_kerja_bln) {
      return NextResponse.json({
        success: false,
        error: 'Semua field harus diisi'
      })
    }

    // Submit data to Google Apps Script
    const formData = new FormData()
    formData.append('action', 'inputpangkat')
    formData.append('nip', nip)
    formData.append('nama', nama)
    formData.append('gol', gol)
    formData.append('no_sk', no_sk || '')  // Tambahkan no_sk
    formData.append('tgl_sk', tgl_sk)
    formData.append('tmt', tmt)
    formData.append('masa_kerja_thn', masa_kerja_thn)
    formData.append('masa_kerja_bln', masa_kerja_bln)

    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      body: formData,
    })

    const data = await response.json()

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
