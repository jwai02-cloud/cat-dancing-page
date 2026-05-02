import { useEffect } from 'react'
import { useAnimation } from '../hooks/useAnimation'
import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

export default function DancingCat() {
  const { isPlaying, toggle, currentStyle, currentName, nextStyle } = useAnimation()

  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === 'Space') { e.preventDefault(); toggle() }
      if (e.code === 'ArrowRight') { e.preventDefault(); nextStyle() }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [toggle, nextStyle])

  return (
    <div className="stage" role="main">
      <div className="stage-bg" aria-hidden="true">
        <div className="spotlight"></div>
      </div>

      <div className="title-area">
        <h1 className="title">🎵 댄싱 캣 🎵</h1>
        <p className="subtitle">춤추는 고양이를 만나보세요!</p>
      </div>

      <div className="cat-container">
        <div
          className={`cat-wrapper ${isPlaying ? currentStyle : ''}`}
          role="button"
          tabIndex={0}
          aria-label={isPlaying ? '고양이 클릭하여 댄스 멈추기' : '고양이 클릭하여 댄스 시작하기'}
          onClick={toggle}
          onKeyDown={(e) => e.key === 'Enter' && toggle()}
        >
          <img
            src={catSvg}
            alt={isPlaying ? `${currentName} 중인 고양이` : '멈춰있는 고양이'}
            className="cat-image"
          />
        </div>

        <div className="music-notes" aria-hidden="true">
          {isPlaying && (
            <>
              <span className="note note-1">♪</span>
              <span className="note note-2">♫</span>
              <span className="note note-3">♩</span>
              <span className="note note-4">♬</span>
              <span className="note note-5">🎵</span>
            </>
          )}
        </div>

        <div className={`floor-shadow ${isPlaying ? currentStyle : ''}`} aria-hidden="true"></div>
      </div>

      <div className="controls" role="group" aria-label="댄스 컨트롤">
        <button
          className={`btn-toggle ${isPlaying ? 'playing' : 'paused'}`}
          onClick={toggle}
          aria-label={isPlaying ? '댄스 멈추기' : '댄스 시작하기'}
          aria-pressed={isPlaying}
        >
          {isPlaying ? '⏸ 멈춰!' : '▶ 춤춰!'}
        </button>

        <button
          className="btn-style"
          onClick={nextStyle}
          aria-label={`현재 댄스 스타일: ${currentName}. 클릭하여 변경`}
          disabled={!isPlaying}
        >
          🔀 {currentName}
        </button>
      </div>

      <p className="hint" aria-live="polite">
        {isPlaying
          ? `🎶 스페이스바로 멈추기 · 방향키(→)로 스타일 변경`
          : `▶ 스페이스바 또는 버튼을 눌러 춤춰요!`}
      </p>
    </div>
  )
}
