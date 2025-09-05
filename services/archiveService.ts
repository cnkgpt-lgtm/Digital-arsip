
import type { ArchiveRecord, SearchFilters, SearchResult } from '../types';

// Mock database
let mockArchiveData: ArchiveRecord[] = [
  {
    id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
    judul: 'Contoh SK Rektor',
    nomor_dokumen: 'SK-001/2025',
    kategori: 'SK',
    unit: 'Rektorat',
    tanggal_dokumen: '2025-01-10',
    tanggal_unggah: new Date().toISOString(),
    tag: 'SK,Rektorat',
    tingkat_kerahasiaan: 'Internal',
    penandatangan: 'Rektor',
    approver: 'Sekretaris',
    masa_retensi: 5,
    catatan: 'Contoh seed data untuk demonstrasi aplikasi.',
    drive_file_id: '1aBcDeFgHiJkLmNoPqRsTuVwXyZ',
    drive_file_url: '#',
    versi: 1,
    checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    ocr_text: 'Surat Keputusan Rektor Universitas...',
  },
  {
    id: 'b2c3d4e5-f6a7-8901-2345-67890abcdef1',
    judul: 'Laporan Keuangan Tahunan 2024',
    nomor_dokumen: 'LAP-KEU/2024',
    kategori: 'Lainnya',
    unit: 'Keuangan',
    tanggal_dokumen: '2024-12-31',
    tanggal_unggah: new Date().toISOString(),
    tag: 'laporan,keuangan',
    tingkat_kerahasiaan: 'Rahasia',
    penandatangan: 'Kepala Bagian Keuangan',
    approver: 'Wakil Rektor II',
    masa_retensi: 10,
    catatan: 'Laporan audit keuangan tahun fiskal 2024.',
    drive_file_id: '2bCdEfGhIjKlMnOpQrStUvWxYz',
    drive_file_url: '#',
    versi: 2,
    checksum: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2',
    ocr_text: 'Laporan keuangan diaudit oleh kantor akuntan publik...',
  }
];

const sha256 = async (buffer: ArrayBuffer): Promise<string> => {
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export interface UploadSuccess {
  ok: true;
  data: ArchiveRecord;
}
export interface UploadFailure {
  ok: false;
  error: string;
}
export type UploadResponse = UploadSuccess | UploadFailure;

export const uploadDocument = async (
  metadata: Omit<ArchiveRecord, 'id' | 'tanggal_unggah' | 'drive_file_id' | 'drive_file_url' | 'versi' | 'checksum' | 'ocr_text'>,
  file: File
): Promise<UploadResponse> => {
  console.log("Simulating upload for:", file.name, metadata);
  await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay

  if (file.size > 10 * 1024 * 1024) { // 10MB limit
    return { ok: false, error: 'File size exceeds 10MB limit.' };
  }

  const buffer = await file.arrayBuffer();
  const checksum = await sha256(buffer);

  const newRecord: ArchiveRecord = {
    id: crypto.randomUUID(),
    ...metadata,
    tanggal_unggah: new Date().toISOString(),
    drive_file_id: `mock_drive_id_${Date.now()}`,
    drive_file_url: '#',
    versi: 1,
    checksum: checksum,
    ocr_text: 'Text extracted via OCR simulation...'
  };
  
  mockArchiveData.unshift(newRecord);

  return { ok: true, data: newRecord };
};


export const searchDocuments = async (filters: SearchFilters): Promise<SearchResult> => {
  console.log("Simulating search with filters:", filters);
  await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay

  const { q, kategori, unit, startDate, endDate, confidentiality, page = 1, pageSize = 10 } = filters;

  const filtered = mockArchiveData.filter(record => {
    if (kategori && record.kategori !== kategori) return false;
    if (unit && record.unit !== unit) return false;
    if (confidentiality && record.tingkat_kerahasiaan !== confidentiality) return false;

    if (startDate || endDate) {
      const recordDate = new Date(record.tanggal_dokumen);
      if (startDate && recordDate < new Date(startDate)) return false;
      if (endDate && recordDate > new Date(endDate)) return false;
    }

    if (q) {
      const query = q.toLowerCase();
      const searchableText = [
        record.judul,
        record.nomor_dokumen,
        record.tag,
        record.penandatangan,
        record.approver,
        record.catatan,
        record.ocr_text || '',
      ].join(' ').toLowerCase();
      if (!searchableText.includes(query)) return false;
    }
    
    return true;
  });

  const total = filtered.length;
  const startIdx = (page - 1) * pageSize;
  const items = filtered.slice(startIdx, startIdx + pageSize);

  return { ok: true, total, page, pageSize, items };
};
