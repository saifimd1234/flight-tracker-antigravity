export const metadata = {
  title: 'SkyTrack | Premium Flight Analytics',
  description: 'Real-time flight status and analytics',
}

import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
