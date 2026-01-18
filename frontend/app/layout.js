import './globals.css'

export const metadata = {
  title: 'SignaFlow AI',
  description: 'AI-powered contract intelligence and signature workflow dashboard',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
