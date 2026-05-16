import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CodeSimilar — Student Code Plagiarism Detector',
  description: 'Detects code plagiarism in programming assignments. Built for CS professors and coding bootcamps.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4926d5ae-f428-4a31-b5f4-457ef7403e5f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
