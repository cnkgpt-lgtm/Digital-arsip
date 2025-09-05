import React, { useState } from 'react';
import type { ArchiveRecord } from '../types';
import { UploadResponse } from '../services/archiveService';
import { KATEGORI_OPTIONS, UNIT_OPTIONS, KERAHASIAAN_OPTIONS } from '../constants';
import Card from './Card';
import { UploadIcon, Spinner } from './Icons';

interface UploadFormProps {
  onUpload: (metadata: Omit<ArchiveRecord, 'id' | 'tanggal_unggah' | 'drive_file_id' | 'drive_file_url' | 'versi' | 'checksum' | 'ocr_text'>, file: File) => void;
  isUploading: boolean;
  uploadResult: UploadResponse | null;
}

const UploadForm: React.FC<UploadFormProps> = ({ onUpload, isUploading, uploadResult }) => {
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      alert('Please select a file to upload.');
      return;
    }
    const formData = new FormData(e.currentTarget);
    const metadata = {
      judul: formData.get('judul') as string,
      nomor_dokumen: formData.get('nomor_dokumen') as string,
      kategori: formData.get('kategori') as string,
      unit: formData.get('unit') as string,
      tanggal_dokumen: formData.get('tanggal_dokumen') as string,
      tag: formData.get('tag') as string,
      tingkat_kerahasiaan: formData.get('tingkat_kerahasiaan') as string,
      penandatangan: formData.get('penandatangan') as string,
      approver: formData.get('approver') as string,
      masa_retensi: Number(formData.get('masa_retensi')),
      catatan: formData.get('catatan') as string,
    };
    onUpload(metadata, file);
    e.currentTarget.reset();
    setFile(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <Card title="Upload Dokumen" icon={<UploadIcon className="w-6 h-6" />}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Judul</label>
            <input name="judul" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Nomor Dokumen</label>
            <input name="nomor_dokumen" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Tanggal Dokumen</label>
            <input type="date" name="tanggal_dokumen" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Kategori</label>
            <select name="kategori" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm">
              {KATEGORI_OPTIONS.map(opt => <option key={opt}>{opt}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Unit</label>
            <select name="unit" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm">
              {UNIT_OPTIONS.map(opt => <option key={opt}>{opt}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Kerahasiaan</label>
            <select name="tingkat_kerahasiaan" defaultValue="Internal" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm">
              {KERAHASIAAN_OPTIONS.map(opt => <option key={opt}>{opt}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Masa Retensi (tahun)</label>
            <input type="number" name="masa_retensi" defaultValue="5" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Tags (pisahkan koma)</label>
            <input name="tag" placeholder="tag1, tag2" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Penandatangan</label>
            <input name="penandatangan" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Approver</label>
            <input name="approver" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Catatan</label>
            <textarea name="catatan" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"></textarea>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">File</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <div className="flex text-sm text-gray-600">
                  <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                    <span>Upload a file</span>
                    <input id="file-upload" name="file" type="file" required className="sr-only" onChange={handleFileChange} />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, PDF, DOCX up to 10MB</p>
                {file && <p className="text-sm text-gray-700 mt-2 font-semibold">{file.name}</p>}
              </div>
            </div>
          </div>
        </div>

        <button type="submit" disabled={isUploading} className="mt-4 w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400 disabled:cursor-not-allowed">
          {isUploading ? <><Spinner className="w-5 h-5 mr-2" /> Mengunggah...</> : 'Unggah Dokumen'}
        </button>
      </form>
      {uploadResult && (
        <div className={`mt-4 p-3 rounded-md text-sm ${!uploadResult.ok ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
          {/* Fix: Invert ternary condition to correctly narrow types. Check for failure case first. */}
          {!uploadResult.ok
            ? (`❌ ${uploadResult.error || 'Gagal'}`)
            : (<div>✅ Berhasil disimpan. <a href={uploadResult.data.drive_file_url} target="_blank" rel="noopener noreferrer" className="font-bold underline">Buka di Drive</a> — ID: <code>{uploadResult.data.id}</code></div>)
          }
        </div>
      )}
    </Card>
  );
};

export default UploadForm;
