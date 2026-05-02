import { useState, useCallback } from 'react'

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [danceStyle, setDanceStyle] = useState(0)

  const danceStyles = ['dance-bounce', 'dance-spin', 'dance-wave', 'dance-wiggle']
  const danceNames = ['바운스 댄스', '스핀 댄스', '웨이브 댄스', '위글 댄스']

  const toggle = useCallback(() => {
    setIsPlaying(prev => !prev)
  }, [])

  const nextStyle = useCallback(() => {
    setDanceStyle(prev => (prev + 1) % danceStyles.length)
  }, [danceStyles.length])

  return {
    isPlaying,
    toggle,
    currentStyle: danceStyles[danceStyle],
    currentName: danceNames[danceStyle],
    nextStyle,
  }
}
