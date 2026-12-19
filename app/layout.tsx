import './globals.css'

export const metadata = {
  title: '自习室座位预约系统',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="bg-gray-50 min-h-screen p-4 md:p-8">{children}</body>
    </html>
  )
}
