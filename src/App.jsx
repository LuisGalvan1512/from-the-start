import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const lyricsData = [
  { word: "Don't", start: 4.48, end: 5.56 },
  { word: "you", start: 5.56, end: 5.74 },
  { word: "notice", start: 5.74, end: 6.96 },
  { word: "how", start: 6.96, end: 7.56 },
  { word: "I", start: 7.56, end: 8.92 },
  { word: "get", start: 8.92, end: 9.26 },
  { word: "quiet", start: 9.26, end: 9.92 },
  { word: "when", start: 9.92, end: 10.32 },
  { word: "there's", start: 10.32, end: 10.86 },
  { word: "no", start: 10.86, end: 11.14 },
  { word: "one", start: 11.14, end: 11.6 },
  { word: "else", start: 11.6, end: 12.44 },
  { word: "around", start: 12.44, end: 13.32 },
  { word: "me", start: 13.32, end: 14.76 },
  { word: "and", start: 14.76, end: 15.2 },
  { word: "you", start: 15.2, end: 15.54 },
  { word: "and", start: 15.54, end: 15.94 },
  { word: "awkward", start: 15.94, end: 16.48 },
  { word: "silence", start: 16.48, end: 17.22 },
  { word: "Don't", start: 17.22, end: 18.16 },
  { word: "you", start: 18.16, end: 18.42 },
  { word: "dare", start: 18.42, end: 19.36 },
  { word: "look", start: 19.36, end: 20.18 },
  { word: "at", start: 20.18, end: 20.4 },
  { word: "me", start: 20.4, end: 20.9 },
  { word: "that", start: 20.9, end: 21.4 },
  { word: "way", start: 21.4, end: 22.3 },
  { word: "I", start: 23.06, end: 23.56 },
  { word: "don't", start: 23.56, end: 24.0 },
  { word: "need", start: 24.0, end: 24.28 },
  { word: "reminders", start: 24.28, end: 25.22 },
  { word: "of", start: 25.22, end: 25.86 },
  { word: "how", start: 25.86, end: 26.08 },
  { word: "you", start: 26.08, end: 26.48 },
  { word: "don't", start: 26.48, end: 26.9 },
  { word: "feel", start: 26.9, end: 27.18 },
  { word: "the", start: 27.18, end: 27.5 },
  { word: "same", start: 27.5, end: 28.14 },
  { word: "Oh", start: 28.4, end: 28.9 },
  { word: "the", start: 28.9, end: 29.18 },
  { word: "burning", start: 29.18, end: 30.34 },
  { word: "pain", start: 30.34, end: 31.28 },
  { word: "Listening", start: 32.1, end: 32.6 },
  { word: "to", start: 32.6, end: 33.02 },
  { word: "your", start: 33.02, end: 33.4 },
  { word: "heart", start: 33.4, end: 33.76 },
  { word: "bump", start: 33.76, end: 34.06 },
  { word: "about", start: 34.06, end: 34.5 },
  { word: "some", start: 34.5, end: 35.02 },
  { word: "new", start: 35.02, end: 35.66 },
  { word: "soulmate", start: 35.66, end: 37.2 },
  { word: "She's", start: 37.72, end: 38.3 },
  { word: "so", start: 38.3, end: 38.5 },
  { word: "perfect", start: 38.5, end: 39.14 },
  { word: "blah", start: 39.14, end: 39.64 },
  { word: "blah", start: 39.64, end: 40.04 },
  { word: "blah", start: 40.04, end: 40.4 },
  { word: "Oh", start: 40.4, end: 40.96 },
  { word: "I", start: 40.96, end: 42.04 },
  { word: "wish", start: 42.04, end: 42.8 },
  { word: "you'll", start: 42.8, end: 43.68 },
  { word: "wake", start: 43.68, end: 43.88 },
  { word: "up", start: 43.88, end: 44.34 },
  { word: "one", start: 44.34, end: 44.84 },
  { word: "day", start: 44.84, end: 46.02 },
  { word: "Run", start: 46.02, end: 46.9 },
  { word: "to", start: 46.9, end: 47.28 },
  { word: "me,", start: 47.28, end: 47.68 },
  { word: "confess", start: 47.86, end: 48.28 },
  { word: "your", start: 48.28, end: 48.74 },
  { word: "love", start: 48.74, end: 49.14 },
  { word: "at", start: 49.14, end: 49.52 },
  { word: "least", start: 49.52, end: 49.82 },
  { word: "just", start: 49.82, end: 50.24 },
  { word: "let", start: 50.24, end: 50.6 },
  { word: "me", start: 50.6, end: 50.9 },
  { word: "say", start: 50.9, end: 51.37 },
  { word: "That", start: 51.64, end: 52.26 },
  { word: "when", start: 52.26, end: 53.08 },
  { word: "I", start: 53.08, end: 53.7 },
  { word: "talk", start: 53.7, end: 54.12 },
  { word: "to", start: 54.12, end: 54.62 },
  { word: "you,", start: 54.62, end: 55.3 },
  { word: "a", start: 55.42, end: 55.5 },
  { word: "cute", start: 55.5, end: 56.06 },
  { word: "it", start: 56.06, end: 56.56 },
  { word: "walks", start: 56.56, end: 57.24 },
  { word: "right", start: 57.24, end: 57.58 },
  { word: "through", start: 57.58, end: 58.12 },
  { word: "and", start: 58.12, end: 58.44 },
  { word: "shoots", start: 58.44, end: 58.88 },
  { word: "I'm", start: 58.88, end: 59.78 },
  { word: "never", start: 59.78, end: 60.2 },
  { word: "through", start: 60.2, end: 61.02 },
  { word: "my", start: 61.02, end: 61.44 },
  { word: "heart", start: 61.44, end: 62.54 },
  { word: "And", start: 63.93, end: 64.4 },
  { word: "I", start: 64.4, end: 64.76 },
  { word: "sound", start: 64.76, end: 65.44 },
  { word: "like", start: 65.44, end: 65.92 },
  { word: "a", start: 65.92, end: 66.38 },
  { word: "loom", start: 66.38, end: 67.0 },
  { word: "but", start: 67.0, end: 67.22 },
  { word: "don't", start: 67.22, end: 67.7 },
  { word: "you", start: 67.7, end: 68.2 },
  { word: "feel", start: 68.2, end: 68.92 },
  { word: "it", start: 68.92, end: 69.38 },
  { word: "too", start: 69.38, end: 69.84 },
  { word: "confess", start: 69.84, end: 70.46 },
  { word: "I", start: 70.67, end: 71.14 },
  { word: "loved", start: 71.14, end: 71.72 },
  { word: "you", start: 71.72, end: 72.28 },
  { word: "from", start: 72.28, end: 72.72 },
  { word: "the", start: 72.72, end: 73.08 },
  { word: "start", start: 73.08, end: 73.8 },
  { word: "I", start: 77.42, end: 78.82 },
  { word: "love", start: 78.82, end: 79.04 },
  { word: "you,", start: 79.04, end: 79.38 },
  { word: "love", start: 79.4, end: 81.32 },
  { word: "you,", start: 81.32, end: 81.8 },
  { word: "love", start: 81.8, end: 82.28 },
  { word: "you,", start: 82.28, end: 82.28 },
  { word: "love", start: 82.28, end: 83.24 },
  { word: "you", start: 83.24, end: 86.22 },
  { word: "I", start: 86.22, end: 86.22 },
  { word: "love", start: 86.22, end: 88.18 },
  { word: "you,", start: 88.18, end: 88.18 },
  { word: "love", start: 88.18, end: 91.82 },
  { word: "you,", start: 91.82, end: 92.88 },
  { word: "love", start: 92.88, end: 92.88 },
  { word: "you,", start: 92.88, end: 93.26 },
  { word: "love", start: 93.26, end: 94.12 },
  { word: "you", start: 94.12, end: 94.82 },
  { word: "What's", start: 97.92, end: 99.32 },
  { word: "the", start: 99.32, end: 99.44 },
  { word: "girl", start: 99.44, end: 100.12 },
  { word: "to", start: 100.12, end: 100.7 },
  { word: "do", start: 100.7, end: 101.5 },
  { word: "lie", start: 101.5, end: 102.54 },
  { word: "on", start: 102.54, end: 103.32 },
  { word: "my", start: 103.32, end: 103.64 },
  { word: "bed", start: 103.64, end: 104.68 },
  { word: "staring", start: 104.68, end: 105.38 },
  { word: "two", start: 105.38, end: 106.02 },
  { word: "The", start: 106.02, end: 106.54 },
  { word: "blue,", start: 106.54, end: 107.26 },
  { word: "unrequited,", start: 107.9, end: 109.46 },
  { word: "terrifying", start: 110.02, end: 110.6 },
  { word: "love", start: 110.6, end: 111.76 },
  { word: "is", start: 111.76, end: 112.38 },
  { word: "driving", start: 112.38, end: 113.06 },
  { word: "me", start: 113.06, end: 113.78 },
  { word: "up", start: 113.78, end: 114.26 },
  { word: "it", start: 114.26, end: 114.46 },
  { word: "insane.", start: 114.46, end: 115.86 },
  { word: "Have", start: 116.84, end: 117.2 },
  { word: "to", start: 117.2, end: 117.5 },
  { word: "get", start: 117.5, end: 117.9 },
  { word: "this", start: 117.9, end: 118.26 },
  { word: "off", start: 118.26, end: 118.68 },
  { word: "my", start: 118.68, end: 118.98 },
  { word: "chest,", start: 118.98, end: 119.34 },
  { word: "I'm", start: 119.66, end: 119.88 },
  { word: "telling", start: 119.88, end: 120.34 },
  { word: "you", start: 120.34, end: 120.88 },
  { word: "today,", start: 120.88, end: 121.54 },
  { word: "That", start: 122.34, end: 122.68 },
  { word: "when", start: 122.68, end: 123.26 },
  { word: "I", start: 123.26, end: 123.9 },
  { word: "talk", start: 123.9, end: 124.38 },
  { word: "to", start: 124.38, end: 124.84 },
  { word: "you", start: 124.84, end: 125.5 },
  { word: "of", start: 125.5, end: 125.92 },
  { word: "cute", start: 125.92, end: 126.18 },
  { word: "little", start: 126.18, end: 126.8 },
  { word: "walks", start: 126.8, end: 127.48 },
  { word: "right", start: 127.48, end: 127.84 },
  { word: "through", start: 127.84, end: 128.38 },
  { word: "and", start: 128.38, end: 128.72 },
  { word: "shoots", start: 128.72, end: 129.16 },
  { word: "I'll", start: 129.16, end: 129.98 },
  { word: "never", start: 129.98, end: 130.36 },
  { word: "throw", start: 130.36, end: 131.24 },
  { word: "my", start: 131.24, end: 131.66 },
  { word: "heart.", start: 131.66, end: 132.56 },
  { word: "And", start: 133.56, end: 134.62 },
  { word: "I", start: 134.62, end: 135.02 },
  { word: "sound", start: 135.02, end: 135.68 },
  { word: "like", start: 135.68, end: 136.28 },
  { word: "a", start: 136.28, end: 136.78 },
  { word: "loom", start: 136.78, end: 137.28 },
  { word: "but", start: 137.28, end: 137.48 },
  { word: "don't", start: 137.48, end: 138.0 },
  { word: "you", start: 138.0, end: 138.42 },
  { word: "feel", start: 138.42, end: 139.1 },
  { word: "it", start: 139.1, end: 139.7 },
  { word: "too", start: 139.7, end: 140.1 },
  { word: "confess?", start: 140.1, end: 140.7 },
  { word: "I", start: 141.38, end: 141.48 },
  { word: "loved", start: 141.48, end: 141.96 },
  { word: "you", start: 141.96, end: 142.56 },
  { word: "from", start: 142.56, end: 143.0 },
  { word: "the", start: 143.0, end: 143.32 },
  { word: "start.", start: 143.32, end: 145.42 },
  { word: "Confess", start: 145.7, end: 146.72 },
  { word: "I", start: 146.72, end: 147.38 },
  { word: "loved", start: 147.38, end: 147.9 },
  { word: "you", start: 147.9, end: 148.5 },
  { word: "just", start: 148.5, end: 149.22 },
  { word: "thinking", start: 149.22, end: 150.12 },
  { word: "of", start: 150.12, end: 151.08 },
  { word: "you.", start: 151.08, end: 151.98 },
  { word: "I", start: 151.98, end: 153.9 },
  { word: "know", start: 153.9, end: 154.88 },
  { word: "I've", start: 154.88, end: 156.92 },
  { word: "loved", start: 156.92, end: 157.56 },
  { word: "you", start: 157.56, end: 158.22 },
  { word: "from", start: 158.22, end: 159.46 },
  { word: "the", start: 159.46, end: 160.3 },
  { word: "start.", start: 160.3, end: 163.56 }
]

function App() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [currentWordIndex, setCurrentWordIndex] = useState(-1)
  const [particles, setParticles] = useState([])
  const [bgHue, setBgHue] = useState(0)
  const [showHeart, setShowHeart] = useState(false)
  const audioRef = useRef(null)
  const particlesRef = useRef([])
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!isPlaying) return

    const audio = audioRef.current
    if (!audio) return

    audio.play().catch(e => console.error("Error playing audio:", e))

    const updateTime = () => {
      if (!audio || audio.paused) return

      const time = audio.currentTime
      setCurrentTime(time)

      const idx = lyricsData.findIndex(item => time >= item.start && time < item.end)
      setCurrentWordIndex(idx)

      setBgHue((prev) => (prev + 0.5) % 360)

      if (time > 155) {
        setShowHeart(true)
      }

      if (time > 4.48 && Math.random() > 0.3) {
        spawnParticle(time)
      }
    }

    const spawnParticle = (time) => {
      const newParticle = {
        id: Date.now() + Math.random(),
        x: Math.random() * 100,
        y: -10,
        size: Math.random() * 4 + 2,
        opacity: Math.random() * 0.5 + 0.3,
        duration: Math.random() * 3 + 4
      }

      particlesRef.current = [...particlesRef.current.slice(-50), newParticle]
      setParticles([...particlesRef.current])
    }

    intervalRef.current = setInterval(updateTime, 50)

    const onEnded = () => {
      setIsPlaying(false)
      setCurrentWordIndex(-1)
      setShowHeart(true)
      clearInterval(intervalRef.current)
    }

    audio.addEventListener('ended', onEnded)

    return () => {
      clearInterval(intervalRef.current)
      audio.removeEventListener('ended', onEnded)
    }
  }, [isPlaying])

  const currentWord = currentWordIndex >= 0 ? lyricsData[currentWordIndex] : null

  const getWordProgress = () => {
    if (!currentWord) return 0
    const elapsed = currentTime - currentWord.start
    const duration = currentWord.end - currentWord.start
    return Math.min(elapsed / duration, 1)
  }

  const handleRestart = () => {
    setIsPlaying(false)
    setCurrentTime(0)
    setCurrentWordIndex(-1)
    setParticles([])
    setShowHeart(false)
    particlesRef.current = []
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }

  return (
    <div
      className="h-screen w-full flex flex-col items-center justify-center overflow-hidden font-serif relative"
      style={{
        background: `linear-gradient(135deg, hsl(${bgHue}, 20%, 5%), hsl(${(bgHue + 60) % 360}, 25%, 8%), #000)`
      }}
    >
      <audio ref={audioRef} src="/from_the_start.mp3" preload="auto" />

      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background: `radial-gradient(circle, rgba(255,255,255,${p.opacity}) 0%, rgba(255,255,255,0) 70%)`,
              filter: 'blur(1px)'
            }}
            initial={{ opacity: 0, y: -100 }}
            animate={{
              opacity: [0, p.opacity, 0],
              y: [0, 100, 200],
              x: [0, Math.random() * 50 - 25],
            }}
            transition={{
              duration: p.duration,
              ease: "linear"
            }}
          />
        ))}

        {showHeart && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 0.8] }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="text-[200px] md:text-[500px]"
              style={{ color: '#ff6b6b' }}
            >
              ♥
            </motion.div>
          </div>
        )}
      </div>

      {!isPlaying ? (
        <div className="text-center z-10 flex flex-col items-center justify-center h-full px-4">
          <motion.button
            onClick={() => setIsPlaying(true)}
            className="bg-transparent text-[#f3e5ab] hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_25px_rgba(243,229,171,0.6)] cursor-pointer mb-6 md:mb-8"
            style={{ fontSize: '120px' }}
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ▶
          </motion.button>

          <motion.h1
            className="italic font-bold mb-3 md:mb-4 text-[#f3e5ab] text-8xl md:text-[350px]"
            animate={{
              textShadow: [
                '0 0 20px rgba(243,229,171,0.5)',
                '0 0 40px rgba(243,229,171,0.8)',
                '0 0 20px rgba(243,229,171,0.5)',
              ]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            From The Start
          </motion.h1>
          <p className="text-lg md:text-xl tracking-widest uppercase opacity-70 text-[#f3e5ab]">Laufey - Karaoke Experience</p>

          <p className="mt-6 md:mt-8 text-yellow-400 text-sm opacity-70">
            Presiona el botón para comenzar
          </p>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 md:p-8 absolute inset-0 text-center z-10">
          <div className="max-w-5xl z-20 relative px-2 md:px-4 flex flex-col gap-4 md:gap-6 items-center min-h-[50vh] justify-center">

            <div className="flex flex-col items-center mb-6 md:mb-12 min-h-[200px] md:min-h-[300px] justify-center relative w-full">
              <AnimatePresence mode="wait">
                {currentWord ? (
                  <motion.div
                    key={currentWordIndex}
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -30, scale: 1.1, filter: 'blur(8px)' }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="w-full flex justify-center py-2 md:py-4"
                  >
                    <div className="font-bold leading-tight drop-shadow-[0_0_30px_rgba(243,229,171,0.4)] text-center px-2">
                      <KaraokeWord
                        word={currentWord.word}
                        progress={getWordProgress()}
                      />
                    </div>
                  </motion.div>
                ) : (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    className="text-4xl md:text-6xl"
                  >
                    ♪
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-col gap-2 md:gap-4 text-center items-center h-[100px] md:h-[140px] overflow-hidden">
              <AnimatePresence>
                {[1, 2].map((offset) => {
                  const nextWord = lyricsData[currentWordIndex + offset]
                  if (!nextWord) return null
                  return (
                    <motion.p
                      key={currentWordIndex + offset}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{
                        opacity: offset === 1 ? 0.5 : 0.25,
                        y: 0,
                        scale: offset === 1 ? 1 : 0.92
                      }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.3 }}
                      className={`font-medium text-[#f3e5ab] ${offset === 1 ? 'text-6xl md:text-[250px]' : 'text-4xl md:text-[200px]'}`}
                    >
                      {nextWord.word}
                    </motion.p>
                  )
                })}
              </AnimatePresence>
            </div>

            <div className="mt-4 md:mt-8 w-full max-w-5xl px-2 md:px-4">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-2 mb-3 md:mb-4">
                <div className="text-sm md:text-base opacity-40 font-mono text-[#f3e5ab] bg-black/30 px-3 md:px-3 py-1 rounded-full backdrop-blur-sm border border-[#f3e5ab]/20">
                  {Math.floor(currentTime)}s / 163s
                </div>

                <button
                  onClick={handleRestart}
                  className="text-sm md:text-base opacity-60 hover:opacity-100 text-[#f3e5ab] border border-[#f3e5ab]/50 bg-black/30 px-4 md:px-4 py-2 md:py-2 rounded-full transition-all hover:bg-[#f3e5ab]/10 backdrop-blur-sm"
                >
                  ⟲ REINICIAR
                </button>
              </div>

              <div className="w-full h-3 md:h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#f3e5ab] to-[#d4af37]"
                  initial={{ width: '0%' }}
                  animate={{ width: `${(currentTime / 163.56) * 100}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}

function KaraokeWord({ word, progress }) {
  const characters = word.split('')

  return (
    <span className="inline-flex flex-wrap justify-center text-8xl md:text-[600px]" style={{ fontSize: '150px' }}>
      {characters.map((char, index) => {
        const charProgress = progress * characters.length - index
        const isActive = index < Math.floor(progress * characters.length)
        const charOpacity = Math.min(Math.max(charProgress, 0), 1)

        return (
          <motion.span
            key={`${index}-${char}`}
            className="inline-block transition-all duration-150 ease-out"
            style={{
              fontSize: 'inherit',
              color: isActive
                ? `rgba(243, 229, 171, ${0.9 + charOpacity * 0.1})`
                : 'rgba(255, 255, 255, 0.15)',
              textShadow: isActive
                ? `0 0 ${10 + charOpacity * 10}px rgba(243, 229, 171, 0.5)`
                : 'none',
              transform: isActive
                ? `scale(${1 + charOpacity * 0.05})`
                : 'scale(1)',
            }}
            animate={{
              y: isActive ? [0, -3, 0] : 0,
            }}
            transition={{
              y: {
                duration: 0.3,
                ease: "easeOut"
              }
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        )
      })}
    </span>
  )
}

export default App
