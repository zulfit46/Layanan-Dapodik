import { NextRequest, NextResponse } from 'next/server'
import { APPS_SCRIPT_URL } from '@/lib/config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, data } = body

    if (!type || !data) {
      return NextResponse.json({
        success: false,
        error: 'Type dan data harus diisi'
      })
    }

    // Build form data for Google Apps Script
    const formData = new FormData()
    formData.append('action', 'edit')
    formData.append('type', type)
    
    // Add all data fields
    Object.keys(data).forEach(key => {
      formData.append(key, data[key])
    })

    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      body: formData,
    })

    const result = await response.json()

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'Data berhasil diperbarui'
      })
    } else {
      return NextResponse.json({
        success: false,
        error: result.error || 'Gagal memperbarui data'
      })
    }
  } catch (error) {
    console.error('Edit Data Error:', error)
    return NextResponse.json({
      success: false,
      error: 'Gagal menghubungi server'
    })
  }
}
