import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Noto_Sans_JP, Noto_Serif_JP } from 'next/font/google'
import { Analytics } from '@/components/analytics'
import { SITE_NAME } from '@/lib/site-brand'
import { SITE_URL } from '@/lib/site-url'
import './globals.css'

const geist = Geist({ 
  subsets: ["latin"],
  variable: '--font-geist'
});

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-geist-mono'
});

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  variable: '--font-noto-sans-jp',
  weight: ['400', '500', '600', '700']
});

/** 合格者本人の言葉（答案・引用）にだけ使う明朝体 */
const notoSerifJP = Noto_Serif_JP({
  subsets: ['latin'],
  variable: '--font-noto-serif-jp',
  weight: ['500'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: './' },
  title: {
    // 検索順位への影響を抑えるため、旧サイトと同じ題名にしている（2026年12月に移転）。
    default: `${SITE_NAME}｜格安で使える本格CBTシステム`,
    template: `%s | ${SITE_NAME}`,
  },
  description: '司法試験・予備試験の論文式と短答式を、CBT形式で繰り返し演習。月額2,200円（税込）、14日間無料体験。令和8年司法試験の合格体験記を公開中。',
  keywords: ['司法試験', 'CBT', '法律学習', '論文式', '短答式', '過去問', '司法試験対策'],
  authors: [{ name: 'shihou-cbt.com' }],
  creator: 'shihou-cbt.com',
  // 題名と説明は書かない（書くと全ページが同じになる）。各ページの title と description が使われる。
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: SITE_NAME,
  },
  twitter: { card: 'summary_large_image' },
  // Search Console の所有者確認。消すと確認が外れる。
  verification: { google: 'V4Wv5XQHAvUiFqE5sr08LoqeID27z4Uiv-kDgwBlky8' },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#1e3a8a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" className={`${geist.variable} ${geistMono.variable} ${notoSansJP.variable} ${notoSerifJP.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
