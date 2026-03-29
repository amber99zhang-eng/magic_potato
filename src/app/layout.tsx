import type { Metadata, Viewport } from 'next';
import { UserProfileProvider } from '@/context/UserProfileContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Magic Potato - 发现你的魔法档案',
  description: '探索你的个性魔法档案，发现独特的自己',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <UserProfileProvider>
          {children}
        </UserProfileProvider>
      </body>
    </html>
  );
}
