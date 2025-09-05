
export interface ArchiveRecord {
  id: string;
  judul: string;
  nomor_dokumen: string;
  kategori: string;
  unit: string;
  tanggal_dokumen: string;
  tanggal_unggah: string;
  tag: string;
  tingkat_kerahasiaan: string;
  penandatangan: string;
  approver: string;
  masa_retensi: number;
  catatan: string;
  drive_file_id: string;
  drive_file_url: string;
  versi: number;
  checksum: string;
  ocr_text?: string;
}

export interface SearchFilters {
  q?: string;
  kategori?: string;
  unit?: string;
  startDate?: string;
  endDate?: string;
  confidentiality?: string;
  page?: number;
  pageSize?: number;
}

export interface SearchResult {
  ok: boolean;
  total: number;
  page: number;
  pageSize: number;
  items: ArchiveRecord[];
}
