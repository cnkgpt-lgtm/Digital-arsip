
import React, { useState, useCallback } from 'react';
import type { ArchiveRecord, SearchFilters, SearchResult } from './types';
import { UploadResponse, searchDocuments, uploadDocument } from './services/archiveService';
import UploadForm from './components/UploadForm';
import SearchSection from './components/SearchSection';

const App: React.FC = () => {
  const [uploadResult, setUploadResult] = useState<UploadResponse | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const handleUpload = async (metadata: Omit<ArchiveRecord, 'id' | 'tanggal_unggah' | 'drive_file_id' | 'drive_file_url' | 'versi' | 'checksum' | 'ocr_text'>, file: File) => {
    setIsUploading(true);
    setUploadResult(null);
    try {
      const result = await uploadDocument(metadata, file);
      setUploadResult(result);
    } catch (error) {
      console.error("Upload failed:", error);
      setUploadResult({ ok: false, error: 'An unexpected error occurred.' });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSearch = useCallback(async (filters: SearchFilters) => {
    setIsSearching(true);
    setSearchError(null);
    try {
      const result = await searchDocuments(filters);
      setSearchResult(result);
    } catch (error) {
      console.error("Search failed:", error);
      setSearchError('Failed to fetch search results.');
    } finally {
      setIsSearching(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Arsip Digital
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manajemen Dokumen Modern dengan Google Drive & Sheets
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1">
            <UploadForm
              onUpload={handleUpload}
              isUploading={isUploading}
              uploadResult={uploadResult}
            />
          </div>
          <div className="lg:col-span-2">
            <SearchSection
              onSearch={handleSearch}
              isSearching={isSearching}
              searchResult={searchResult}
              searchError={searchError}
            />
          </div>
        </div>
      </main>
      
      <footer className="text-center py-6 mt-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Arsip Digital. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
