import { useEffect } from 'react'
import GGLogo from './GGLogo'
import BrandName from './BrandName'

function SplashScreen({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 2000)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <div className="flex h-full cursor-pointer flex-col items-center justify-center bg-white" onClick={onDone}>
      <div className="animate-pulse">
        <GGLogo size={140} />
      </div>
      <div className="mt-5 text-center">
        <BrandName className="text-2xl" />
        <p className="mt-1 text-xs tracking-widest text-gray-400 uppercase">Track. Plan. Achieve.</p>
      </div>
    </div>
  )
}

export default SplashScreen
