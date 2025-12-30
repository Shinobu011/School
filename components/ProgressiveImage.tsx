'use client'

import { useState } from 'react'
import type { ImgHTMLAttributes, ReactEventHandler } from 'react'

type ProgressiveImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  wrapperClassName?: string
  placeholderClassName?: string
  disablePlaceholderOverlay?: boolean
}

const ProgressiveImage = ({
  wrapperClassName = '',
  placeholderClassName = '',
  disablePlaceholderOverlay = false,
  className = '',
  onLoad,
  onError,
  ...rest
}: ProgressiveImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false)

  const handleLoad: ReactEventHandler<HTMLImageElement> = (event) => {
    setIsLoaded(true)
    if (onLoad) {
      onLoad(event)
    }
  }

  const handleError: ReactEventHandler<HTMLImageElement> = (event) => {
    setIsLoaded(true)
    if (onError) {
      onError(event)
    }
  }

  return (
    <div className={`relative ${wrapperClassName}`}>
      {!disablePlaceholderOverlay && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-br from-gray-200 via-gray-100 to-white transition-opacity duration-700 ease-out pointer-events-none ${isLoaded ? 'opacity-0' : 'opacity-80'} ${placeholderClassName}`}
        />
      )}
      <img
        {...rest}
        onLoad={handleLoad}
        onError={handleError}
        className={`w-full h-full transition-all duration-700 ease-out will-change-transform ${isLoaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-2xl scale-105'} ${className}`}
      />
    </div>
  )
}

export default ProgressiveImage

