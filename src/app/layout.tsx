import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'KbSF SCL - 보드게임 대회 기록 플랫폼',
  description: '대회 경기 기록 및 리포트 생성 웹 플랫폼',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  );
}
