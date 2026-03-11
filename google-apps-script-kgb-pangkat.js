// ============================================
// GOOGLE APPS SCRIPT - KGB & KENAIKAN PANGKAT
// SMKN 1 Palopo - Dapodik
// ============================================
// 
// CARA PENGGUNAAN:
// 1. Buka Google Apps Script (script.google.com)
// 2. Buat project baru atau edit yang sudah ada
// 3. Copy paste seluruh script ini
// 4. Ganti SPREADSHEET_ID dengan ID spreadsheet Anda
// 5. Deploy sebagai Web App
// 
// STRUKTUR SHEET YANG DIBUTUHKAN:
// - Sheet "login": nip, nama (untuk verifikasi)
// - Sheet "kgb": No, nip, nama, gol, no_sk, tgl_sk, TMT_kgb, masa_kerja_tahun, masa_kerja_bln, gaji_pokok, timestamp, status
// - Sheet "naikpangkat": No, nip, nama, gol, tgl_sk, tmt, masa_kerja_thn, masa_kerja_bln, timestamp, status
// ============================================

const SPREADSHEET_ID = '1lvkpjsY9R5p77L_o6Rd0pkRcfplkFHS0YJOmBG-2RoE';

// ============================================
// WEB APP ENDPOINTS
// ============================================

function doGet(e) {
  return handleRequest(e);
}

function doPost(e) {
  return handleRequest(e);
}

function handleRequest(e) {
  try {
    const action = e.parameter.action;
    
    switch(action) {
      case 'login':
        return handleLogin(e);
      case 'kgb':
        return handleKGB(e);
      case 'pangkat':
        return handlePangkat(e);
      case 'lihatdata':
        return handleLihatData(e);
      case 'lihatsemua':
        return handleLihatSemua(e);
      case 'edit':
        return handleEdit(e);
      default:
        return jsonResponse({ success: false, error: 'Action tidak valid' });
    }
  } catch(error) {
    return jsonResponse({ success: false, error: error.toString() });
  }
}

// ============================================
// JSON RESPONSE HELPER
// ============================================

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// ============================================
// LOGIN HANDLER
// ============================================

function handleLogin(e) {
  const nip = e.parameter.nip;
  
  if (!nip) {
    return jsonResponse({ success: false, error: 'NIP harus diisi' });
  }
  
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const loginSheet = ss.getSheetByName('login');
  
  if (!loginSheet) {
    return jsonResponse({ success: false, error: 'Sheet login tidak ditemukan' });
  }
  
  const data = loginSheet.getDataRange().getValues();
  
  // Cari NIP di sheet login (kolom pertama = nip, kolom kedua = nama)
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == nip) {
      return jsonResponse({ 
        success: true, 
        data: { 
          nip: data[i][0].toString(),
          nama: data[i][1]
        }
      });
    }
  }
  
  return jsonResponse({ success: false, error: 'NIP tidak ditemukan' });
}

// ============================================
// KGB HANDLER
// ============================================

function handleKGB(e) {
  const nip = e.parameter.nip;
  const nama = e.parameter.nama;
  const gol = e.parameter.gol;
  const no_sk = e.parameter.no_sk;
  const tgl_sk = e.parameter.tgl_sk;
  const TMT_kgb = e.parameter.TMT_kgb;
  const masa_kerja_tahun = e.parameter.masa_kerja_tahun;
  const masa_kerja_bln = e.parameter.masa_kerja_bln;
  const gaji_pokok = e.parameter.gaji_pokok;
  
  // Validasi field wajib
  if (!nip || !nama || !gol || !no_sk || !tgl_sk || !TMT_kgb || !masa_kerja_tahun || !masa_kerja_bln || !gaji_pokok) {
    return jsonResponse({ success: false, error: 'Semua field harus diisi' });
  }
  
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const kgbSheet = ss.getSheetByName('kgb');
  
  if (!kgbSheet) {
    return jsonResponse({ success: false, error: 'Sheet kgb tidak ditemukan' });
  }
  
  // Generate nomor urut
  const lastRow = kgbSheet.getLastRow();
  const no = lastRow; // Karena ada header
  
  // Timestamp
  const timestamp = new Date();
  
  // Tambah data ke sheet
  // No, nip, nama, gol, no_sk, tgl_sk, TMT_kgb, masa_kerja_tahun, masa_kerja_bln, gaji_pokok, timestamp
  kgbSheet.appendRow([no, nip, nama, gol, no_sk, tgl_sk, TMT_kgb, masa_kerja_tahun, masa_kerja_bln, gaji_pokok, timestamp]);
  
  return jsonResponse({ success: true, message: 'Data KGB berhasil disimpan' });
}

// ============================================
// KENAIKAN PANGKAT HANDLER
// ============================================

function handlePangkat(e) {
  const nip = e.parameter.nip;
  const nama = e.parameter.nama;
  const gol = e.parameter.gol;
  const tgl_sk = e.parameter.tgl_sk;
  const tmt = e.parameter.tmt;
  const masa_kerja_thn = e.parameter.masa_kerja_thn;
  const masa_kerja_bln = e.parameter.masa_kerja_bln;
  
  // Validasi field wajib
  if (!nip || !nama || !gol || !tgl_sk || !tmt || !masa_kerja_thn || !masa_kerja_bln) {
    return jsonResponse({ success: false, error: 'Semua field harus diisi' });
  }
  
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const pangkatSheet = ss.getSheetByName('naikpangkat');
  
  if (!pangkatSheet) {
    return jsonResponse({ success: false, error: 'Sheet naikpangkat tidak ditemukan' });
  }
  
  // Generate nomor urut
  const lastRow = pangkatSheet.getLastRow();
  const no = lastRow; // Karena ada header
  
  // Timestamp
  const timestamp = new Date();
  
  // Tambah data ke sheet
  // No, nip, nama, gol, tgl_sk, tmt, masa_kerja_thn, masa_kerja_bln, timestamp
  pangkatSheet.appendRow([no, nip, nama, gol, tgl_sk, tmt, masa_kerja_thn, masa_kerja_bln, timestamp]);
  
  return jsonResponse({ success: true, message: 'Data Kenaikan Pangkat berhasil disimpan' });
}

// ============================================
// LIHAT DATA HANDLER (Fetch KGB & Pangkat by NIP)
// ============================================

function handleLihatData(e) {
  const nip = e.parameter.nip;
  
  if (!nip) {
    return jsonResponse({ success: false, error: 'NIP harus diisi' });
  }
  
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  
  // Get KGB data
  const kgbSheet = ss.getSheetByName('kgb');
  const kgbData = [];
  
  if (kgbSheet) {
    const data = kgbSheet.getDataRange().getValues();
    // Header: No, nip, nama, gol, no_sk, tgl_sk, TMT_kgb, masa_kerja_tahun, masa_kerja_bln, gaji_pokok, timestamp, status
    for (let i = 1; i < data.length; i++) {
      if (data[i][1] == nip) { // kolom nip (index 1)
        kgbData.push({
          no: data[i][0],
          nip: data[i][1] ? data[i][1].toString() : '',
          nama: data[i][2] || '',
          gol: data[i][3] || '',
          no_sk: data[i][4] || '',
          tgl_sk: data[i][5] || '',
          TMT_kgb: data[i][6] || '',
          masa_kerja_tahun: data[i][7] || '',
          masa_kerja_bln: data[i][8] || '',
          gaji_pokok: data[i][9] || '',
          timestamp: data[i][10] || '',
          status: data[i][11] || ''
        });
      }
    }
  }
  
  // Get Kenaikan Pangkat data
  const pangkatSheet = ss.getSheetByName('naikpangkat');
  const pangkatData = [];
  
  if (pangkatSheet) {
    const data = pangkatSheet.getDataRange().getValues();
    // Header: No, nip, nama, gol, tgl_sk, tmt, masa_kerja_thn, masa_kerja_bln, timestamp, status
    for (let i = 1; i < data.length; i++) {
      if (data[i][1] == nip) { // kolom nip (index 1)
        pangkatData.push({
          no: data[i][0],
          nip: data[i][1] ? data[i][1].toString() : '',
          nama: data[i][2] || '',
          gol: data[i][3] || '',
          tgl_sk: data[i][4] || '',
          tmt: data[i][5] || '',
          masa_kerja_thn: data[i][6] || '',
          masa_kerja_bln: data[i][7] || '',
          timestamp: data[i][8] || '',
          status: data[i][9] || ''
        });
      }
    }
  }
  
  return jsonResponse({ 
    success: true, 
    data: {
      kgb: kgbData,
      pangkat: pangkatData
    }
  });
}

// ============================================
// LIHAT SEMUA DATA HANDLER (Admin Mode)
// ============================================

function handleLihatSemua(e) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  
  // Get ALL KGB data
  const kgbSheet = ss.getSheetByName('kgb');
  const kgbData = [];
  
  if (kgbSheet) {
    const data = kgbSheet.getDataRange().getValues();
    // Header: No, nip, nama, gol, no_sk, tgl_sk, TMT_kgb, masa_kerja_tahun, masa_kerja_bln, gaji_pokok, timestamp, status
    for (let i = 1; i < data.length; i++) {
      kgbData.push({
        no: data[i][0],
        nip: data[i][1] ? data[i][1].toString() : '',
        nama: data[i][2] || '',
        gol: data[i][3] || '',
        no_sk: data[i][4] || '',
        tgl_sk: data[i][5] || '',
        TMT_kgb: data[i][6] || '',
        masa_kerja_tahun: data[i][7] || '',
        masa_kerja_bln: data[i][8] || '',
        gaji_pokok: data[i][9] || '',
        timestamp: data[i][10] || '',
        status: data[i][11] || ''
      });
    }
  }
  
  // Get ALL Kenaikan Pangkat data
  const pangkatSheet = ss.getSheetByName('naikpangkat');
  const pangkatData = [];
  
  if (pangkatSheet) {
    const data = pangkatSheet.getDataRange().getValues();
    // Header: No, nip, nama, gol, tgl_sk, tmt, masa_kerja_thn, masa_kerja_bln, timestamp, status
    for (let i = 1; i < data.length; i++) {
      pangkatData.push({
        no: data[i][0],
        nip: data[i][1] ? data[i][1].toString() : '',
        nama: data[i][2] || '',
        gol: data[i][3] || '',
        tgl_sk: data[i][4] || '',
        tmt: data[i][5] || '',
        masa_kerja_thn: data[i][6] || '',
        masa_kerja_bln: data[i][7] || '',
        timestamp: data[i][8] || '',
        status: data[i][9] || ''
      });
    }
  }
  
  return jsonResponse({ 
    success: true, 
    data: {
      kgb: kgbData,
      pangkat: pangkatData
    }
  });
}

// ============================================
// EDIT DATA HANDLER
// ============================================

function handleEdit(e) {
  const type = e.parameter.type;
  const no = e.parameter.no;
  
  if (!type || !no) {
    return jsonResponse({ success: false, error: 'Type dan No harus diisi' });
  }
  
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  
  if (type === 'kgb') {
    const kgbSheet = ss.getSheetByName('kgb');
    if (!kgbSheet) {
      return jsonResponse({ success: false, error: 'Sheet kgb tidak ditemukan' });
    }
    
    const data = kgbSheet.getDataRange().getValues();
    
    // Find row by No (column 0)
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == no) {
        // Update row - column indices (0-based):
        // 0: No, 1: nip, 2: nama, 3: gol, 4: no_sk, 5: tgl_sk, 6: TMT_kgb, 7: masa_kerja_tahun, 8: masa_kerja_bln, 9: gaji_pokok, 10: timestamp, 11: status
        const row = i + 1; // 1-based row number
        
        if (e.parameter.gol) kgbSheet.getRange(row, 4).setValue(e.parameter.gol);
        if (e.parameter.no_sk) kgbSheet.getRange(row, 5).setValue(e.parameter.no_sk);
        if (e.parameter.tgl_sk) kgbSheet.getRange(row, 6).setValue(e.parameter.tgl_sk);
        if (e.parameter.TMT_kgb) kgbSheet.getRange(row, 7).setValue(e.parameter.TMT_kgb);
        if (e.parameter.masa_kerja_tahun) kgbSheet.getRange(row, 8).setValue(e.parameter.masa_kerja_tahun);
        if (e.parameter.masa_kerja_bln) kgbSheet.getRange(row, 9).setValue(e.parameter.masa_kerja_bln);
        if (e.parameter.gaji_pokok) kgbSheet.getRange(row, 10).setValue(e.parameter.gaji_pokok);
        if (e.parameter.status) kgbSheet.getRange(row, 12).setValue(e.parameter.status);
        
        // Update timestamp
        kgbSheet.getRange(row, 11).setValue(new Date());
        
        return jsonResponse({ success: true, message: 'Data KGB berhasil diperbarui' });
      }
    }
    
    return jsonResponse({ success: false, error: 'Data tidak ditemukan' });
    
  } else if (type === 'pangkat') {
    const pangkatSheet = ss.getSheetByName('naikpangkat');
    if (!pangkatSheet) {
      return jsonResponse({ success: false, error: 'Sheet naikpangkat tidak ditemukan' });
    }
    
    const data = pangkatSheet.getDataRange().getValues();
    
    // Find row by No (column 0)
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == no) {
        // Update row - column indices (0-based):
        // 0: No, 1: nip, 2: nama, 3: gol, 4: tgl_sk, 5: tmt, 6: masa_kerja_thn, 7: masa_kerja_bln, 8: timestamp, 9: status
        const row = i + 1; // 1-based row number
        
        if (e.parameter.gol) pangkatSheet.getRange(row, 4).setValue(e.parameter.gol);
        if (e.parameter.tgl_sk) pangkatSheet.getRange(row, 5).setValue(e.parameter.tgl_sk);
        if (e.parameter.tmt) pangkatSheet.getRange(row, 6).setValue(e.parameter.tmt);
        if (e.parameter.masa_kerja_thn) pangkatSheet.getRange(row, 7).setValue(e.parameter.masa_kerja_thn);
        if (e.parameter.masa_kerja_bln) pangkatSheet.getRange(row, 8).setValue(e.parameter.masa_kerja_bln);
        if (e.parameter.status) pangkatSheet.getRange(row, 10).setValue(e.parameter.status);
        
        // Update timestamp
        pangkatSheet.getRange(row, 9).setValue(new Date());
        
        return jsonResponse({ success: true, message: 'Data Kenaikan Pangkat berhasil diperbarui' });
      }
    }
    
    return jsonResponse({ success: false, error: 'Data tidak ditemukan' });
  }
  
  return jsonResponse({ success: false, error: 'Type tidak valid' });
}

// ============================================
// CONTOH PEMANGGILAN API
// ============================================

/*
1. LOGIN:
   URL?action=login&nip=198501012010011001

2. SIMPAN KGB:
   URL?action=kgb&nip=198501012010011001&nama=Nama%20Lengkap&gol=III/c&no_sk=SK/001/2024&tgl_sk=2024-01-15&TMT_kgb=2024-04-01&masa_kerja_tahun=14&masa_kerja_bln=2&gaji_pokok=3500000

3. SIMPAN KENAIKAN PANGKAT:
   URL?action=pangkat&nip=198501012010011001&nama=Nama%20Lengkap&gol=III/c&tgl_sk=2024-01-15&tmt=2024-04-01&masa_kerja_thn=14&masa_kerja_bln=2

4. LIHAT DATA (KGB & Pangkat by NIP):
   URL?action=lihatdata&nip=198501012010011001

5. EDIT DATA KGB:
   URL?action=edit&type=kgb&no=1&gol=III/d&no_sk=SK/002/2024&tgl_sk=2024-02-01&TMT_kgb=2024-05-01&masa_kerja_tahun=15&masa_kerja_bln=3&gaji_pokok=4000000

6. EDIT DATA KENAIKAN PANGKAT:
   URL?action=edit&type=pangkat&no=1&gol=IV/a&tgl_sk=2024-02-01&tmt=2024-05-01&masa_kerja_thn=16&masa_kerja_bln=4
*/
