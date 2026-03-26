'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getUserByCredentials } from '@/lib/data';
import { setCurrentUser } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loginType, setLoginType] = useState<'admin' | 'membership' | 'player'>('membership');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = getUserByCredentials(name, password);
    if (user) {
      setCurrentUser(user);
      router.push('/dashboard');
    } else {
      setError('로그인 정보가 올바르지 않습니다.');
    }
  };

  const quickLogin = (role: 'admin' | 'membership' | 'player') => {
    let user;
    switch (role) {
      case 'admin':
        user = getUserByCredentials('관리자', 'admin');
        break;
      case 'membership':
        user = getUserByCredentials('김나은', '1234');
        break;
      case 'player':
        user = getUserByCredentials('강백호', '0315');
        break;
    }
    if (user) {
      setCurrentUser(user);
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center font-bold text-lg text-[#1a1a2e]">
              SCL
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">KbSF</h1>
              <p className="text-xs text-white/60">Korea boardgame Sports Federation</p>
            </div>
          </div>
          <p className="text-white/60 text-sm">대회 경기 기록 및 리포트 플랫폼</p>
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/10">
          <div className="flex gap-1 mb-6 bg-white/5 rounded-xl p-1">
            {[
              { key: 'admin' as const, label: '관리자' },
              { key: 'membership' as const, label: '지도사' },
              { key: 'player' as const, label: '선수' },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setLoginType(tab.key)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                  loginType === tab.key
                    ? 'bg-yellow-500 text-[#1a1a2e]'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-white/70 mb-1">
                {loginType === 'player' ? '이름' : loginType === 'admin' ? '관리자 ID' : '지도사 이름'}
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50"
                placeholder={loginType === 'player' ? '이름을 입력하세요' : loginType === 'admin' ? '관리자' : '지도사 이름'}
              />
            </div>
            <div>
              <label className="block text-sm text-white/70 mb-1">
                {loginType === 'player' ? '비밀번호 (생년월일 MMDD)' : '비밀번호'}
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50"
                placeholder="비밀번호를 입력하세요"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-[#1a1a2e] font-bold rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition shadow-lg"
            >
              로그인
            </button>
          </form>
        </div>

        <div className="mt-6 bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
          <p className="text-white/40 text-xs text-center mb-3">데모 빠른 로그인</p>
          <div className="grid grid-cols-3 gap-2">
            <button onClick={() => quickLogin('admin')} className="py-2 px-3 bg-red-500/20 text-red-300 rounded-lg text-xs font-medium hover:bg-red-500/30 transition">
              관리자
            </button>
            <button onClick={() => quickLogin('membership')} className="py-2 px-3 bg-blue-500/20 text-blue-300 rounded-lg text-xs font-medium hover:bg-blue-500/30 transition">
              지도사 (김나은)
            </button>
            <button onClick={() => quickLogin('player')} className="py-2 px-3 bg-green-500/20 text-green-300 rounded-lg text-xs font-medium hover:bg-green-500/30 transition">
              선수 (강백호)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
