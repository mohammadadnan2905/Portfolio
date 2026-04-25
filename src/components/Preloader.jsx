import { useEffect, useRef } from 'react'

export default function Preloader({ loading }) {
  const fillRef = useRef(null)

  useEffect(() => {
    if (!fillRef.current) return
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5
      if (progress > 100) progress = 100
      fillRef.current.style.width = progress + '%'
      if (progress >= 100) clearInterval(interval)
    }, 150)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`preloader ${!loading ? 'hidden' : ''}`}>
      <div className="preloader-inner">
        <div className="preloader-logo">
          {'NEXABYTE'.split('').map((letter, i) => (
            <span key={i} className="preloader-letter" style={{ '--i': i }}>
              {letter}
            </span>
          ))}
        </div>
        <div className="preloader-bar">
          <div className="preloader-bar-fill" ref={fillRef}></div>
        </div>
      </div>
    </div>
  )
}
