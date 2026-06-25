import './globals.css'
import localFont from 'next/font/local'

const wingdings = localFont({
  src: '../../public/fonts/wingding.ttf',
  variable: '--font-wingdings',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-br">
      <body className={'${wingdings.variable} bg-[#080808]'}>
        {/* Camadas de Efeito */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="noise-video"
        >
          <source src="/videos/noise.mp4" type="video/mp4" />
        </video>
        
        <div className="vhs-overlay" />
        <div className="vignette" />

        {/* CONTAINER COM CURVATURA VIA CSS TRANSFORM */}
        <div 
          className="relative z-10 w-full h-full"
          style={{ 
            transform: 'perspective(1000px) rotateX(1deg) scale(1.02)',
            transformStyle: 'preserve-3d'
          }}
        >
          {children}
        </div>
      </body>
    </html>
  )
}