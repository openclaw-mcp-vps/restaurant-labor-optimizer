import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Restaurant Labor Optimizer',
  description: 'Optimize restaurant staff scheduling for labor costs'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4ae6c6c6-c7b2-4199-9c53-aaf012a5b4a5"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
