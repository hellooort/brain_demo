'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { getCurrentUser } from '@/lib/auth';

export default function CreateNoticePage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const u = getCurrentUser();
    if (!u || u.role !== 'admin') { router.replace('/login'); return; }
    setReady(true);
  }, [router]);

  const handleSave = () => {
    if (!title || !content) return;
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      alert('공지가 등록되었습니다. (데모)');
      router.push('/notices');
    }, 1000);
  };

  if (!ready) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">공지 작성</h1>

        <div className="bg-white rounded-2xl shadow-sm border p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">제목</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500"
              placeholder="공지 제목을 입력하세요"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">대표 이미지</label>
            <div className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer hover:border-yellow-500 hover:bg-yellow-50/30 transition">
              <div className="text-2xl mb-1">📷</div>
              <p className="text-sm text-gray-500">클릭하여 이미지를 선택하세요</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">내용</label>
            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              rows={10}
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500 resize-none"
              placeholder="공지 내용을 입력하세요"
            />
          </div>

          <div className="flex gap-3 justify-end">
            <button onClick={() => router.back()} className="px-6 py-2.5 bg-gray-100 rounded-xl text-sm font-medium hover:bg-gray-200 transition">
              취소
            </button>
            <button
              onClick={handleSave}
              disabled={!title || !content || saving}
              className="px-6 py-2.5 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-medium rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition disabled:opacity-50"
            >
              {saving ? '저장 중...' : '게시'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
