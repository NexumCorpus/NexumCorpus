import type { Metadata } from 'next'
import './globals.css'

const title = 'Change one thing · Nexum Corpus'
const description = 'Six decisions in code, cinema and machine judgment. Change one choice in each case and follow the consequences back to the source.'
const image = 'https://raw.githubusercontent.com/NexumCorpus/NexumCorpus/master/public/edition.png'

export const metadata: Metadata = {
  title, description,
  icons: { icon: '/mark.svg' },
  openGraph: { type: 'website', title, description, images: [{ url: image, width: 1240, height: 650, alt: 'Nexum Corpus' }] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
}

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>
}
