'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { getCurrentUser } from '@/lib/auth';
import { games } from '@/lib/data';

export default function UploadPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [selectedGame, setSelectedGame] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string[][]>([]);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const u = getCurrentUser();
    if (!u || u.role !== 'admin') { router.replace('/login'); return; }
    setReady(true);
  }, [router]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);

    if (f.name.endsWith('.csv')) {
      const text = await f.text();
      const rows = text.split('\n').map(row => row.split(',').map(cell => cell.trim()));
      setPreview(rows.slice(0, 10));
    } else {
      setPreview([['엑셀 파일 미리보기는 업로드 후 확인 가능합니다.']]);
    }
  };

  const handleUpload = () => {
    if (!selectedGame || !file) return;
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 2000);
  };

  if (!ready) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">데이터 업로드</h1>

        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
          <h2 className="font-bold mb-4">1. 종목 선택</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {games.map(game => (
              <button
                key={game.id}
                onClick={() => setSelectedGame(game.id)}
                className={`p-4 rounded-xl border-2 transition text-center ${
                  selectedGame === game.id
                    ? 'border-yellow-500 bg-yellow-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="text-2xl block mb-1">{game.name.charAt(0)}</span>
                <span className="text-sm font-medium">{game.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
          <h2 className="font-bold mb-4">2. 엑셀 파일 업로드</h2>
          <div
            className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer hover:border-yellow-500 hover:bg-yellow-50/30 transition"
            onClick={() => fileRef.current?.click()}
          >
            {file ? (
              <div>
                <div className="text-3xl mb-2">📄</div>
                <p className="font-medium">{file.name}</p>
                <p className="text-sm text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
            ) : (
              <div>
                <div className="text-3xl mb-2">📤</div>
                <p className="font-medium text-gray-600">파일을 선택하거나 여기에 드래그하세요</p>
                <p className="text-sm text-gray-400 mt-1">지원 형식: .xlsx, .xls, .csv</p>
              </div>
            )}
          </div>
          <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" onChange={handleFileChange} className="hidden" />
        </div>

        {preview.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
            <h2 className="font-bold mb-4">3. 미리보기</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody>
                  {preview.map((row, i) => (
                    <tr key={i} className={i === 0 ? 'bg-gray-100 font-medium' : 'border-b'}>
                      {row.map((cell, j) => (
                        <td key={j} className="px-3 py-2 whitespace-nowrap">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={handleUpload}
            disabled={!selectedGame || !file || uploading}
            className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-bold rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition shadow disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? '업로드 중...' : '업로드'}
          </button>
          {success && (
            <div className="flex items-center gap-2 text-green-600 font-medium">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              업로드 완료
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
