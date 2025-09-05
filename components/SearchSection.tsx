
import React, { useEffect } from 'react';
import type { SearchFilters, SearchResult } from '../types';
import { KATEGORI_OPTIONS, UNIT_OPTIONS, KERAHASIAAN_OPTIONS } from '../constants';
import Card from './Card';
import { SearchIcon, FileIcon, Spinner } from './Icons';

interface SearchSectionProps {
  onSearch: (filters: SearchFilters) => void;
  isSearching: boolean;
  searchResult: SearchResult | null;
  searchError: string | null;
}

const SearchSection: React.FC<SearchSectionProps> = ({ onSearch, isSearching, searchResult, searchError }) => {

  useEffect(() => {
    onSearch({}); // Initial search on component mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const filters: SearchFilters = {
      q: formData.get('q') as string || undefined,
      kategori: formData.get('kategori') as string || undefined,
      unit: formData.get('unit') as string || undefined,
      startDate: formData.get('startDate') as string || undefined,
      endDate: formData.get('endDate') as string || undefined,
      confidentiality: formData.get('confidentiality') as string || undefined,
    };
    onSearch(filters);
  };
  
  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return '-';
    try {
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric', month: 'long', day: 'numeric'
        });
    } catch {
        return dateString;
    }
  }


  return (
    <div className="space-y-6">
      <Card title="Cari Dokumen" icon={<SearchIcon className="w-6 h-6" />}>
        <form onSubmit={handleSearchSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="md:col-span-2 lg:col-span-3">
              <label className="sr-only">Kata Kunci</label>
              <input name="q" placeholder="Cari berdasarkan judul, nomor, tag..." className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label className="sr-only">Kategori</label>
              <select name="kategori" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm">
                <option value="">Semua Kategori</option>
                {KATEGORI_OPTIONS.map(opt => <option key={opt}>{opt}</option>)}
              </select>
            </div>
            <div>
              <label className="sr-only">Unit</label>
              <select name="unit" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm">
                <option value="">Semua Unit</option>
                {UNIT_OPTIONS.map(opt => <option key={opt}>{opt}</option>)}
              </select>
            </div>
            <div>
              <label className="sr-only">Kerahasiaan</label>
              <select name="confidentiality" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm">
                <option value="">Semua Kerahasiaan</option>
                {KERAHASIAAN_OPTIONS.map(opt => <option key={opt}>{opt}</option>)}
              </select>
            </div>
            <div className="md:col-span-2 lg:col-span-3 grid grid-cols-2 gap-4 items-center">
                <input type="date" name="startDate" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                <input type="date" name="endDate" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
          </div>
          <button type="submit" disabled={isSearching} className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400">
            {isSearching ? <><Spinner className="w-5 h-5 mr-2" /> Mencari...</> : 'Cari'}
          </button>
        </form>
      </Card>

      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Hasil Pencarian ({searchResult?.total ?? 0})</h3>
        <div className="bg-white rounded-xl shadow-md p-2 min-h-[200px]">
          {isSearching ? (
            <div className="flex justify-center items-center h-full py-10">
              <Spinner className="w-8 h-8 text-brand-blue" />
            </div>
          ) : searchError ? (
            <div className="text-center py-10 text-red-600">{searchError}</div>
          ) : !searchResult || searchResult.items.length === 0 ? (
            <div className="text-center py-10 text-gray-500">Tidak ada hasil ditemukan.</div>
          ) : (
            <div className="divide-y divide-gray-200">
              {searchResult.items.map(item => (
                <div key={item.id} className="p-4 hover:bg-gray-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <FileIcon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{item.judul || '(Tanpa Judul)'}</p>
                      <p className="text-sm text-gray-500">{item.nomor_dokumen} • {item.kategori} • {item.unit}</p>
                      <p className="text-xs text-gray-400 mt-1">Tanggal Dok: {formatDate(item.tanggal_dokumen)} • Versi: {item.versi}</p>
                    </div>
                  </div>
                  <a href={item.drive_file_url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 ml-auto sm:ml-4 px-3 py-1.5 text-sm font-medium text-white bg-brand-blue rounded-md shadow-sm hover:bg-brand-blue-dark">
                    Buka File
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchSection;
