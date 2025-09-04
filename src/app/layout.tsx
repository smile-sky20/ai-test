import type { Metadata } from "next";
import "./globals.css";
import { Orbitron, Rajdhani, VT323 } from 'next/font/google';

const orbitron = Orbitron({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-orbitron',
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-rajdhani',
});

const vt323 = VT323({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-vt323',
});

export const metadata: Metadata = {
  title: "Daxon Rei | 火星科幻纪事",
  description: "Daxon Rei的科幻创作博客 - 探索未来社会、仿生人伦理与虚拟意识",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${orbitron.variable} ${rajdhani.variable} ${vt323.variable}`}>
      <body>{children}</body>
    </html>
  );
}