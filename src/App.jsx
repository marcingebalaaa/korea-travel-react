import { useEffect, useState } from 'react'
import './App.css'
import {
  navItems,
  placesData,
  foodData,
  factsData,
  galleryData,
  quizQuestions,
} from './data/koreaData'
import { loadFromStorage, saveToStorage } from './utils/storage'
import Header from './components/Header'
import Banner from './components/Banner'
import AboutSection from './components/AboutSection'
import CardSection from './components/CardSection'
import FactsSection from './components/FactsSection'
import Gallery from './components/Gallery'
import QuizSection from './components/QuizSection'
import ImageModal from './components/ImageModal'
import Footer from './components/Footer'

const DARK_MODE_KEY = 'koreaTravel.darkMode'
const BEST_SCORE_KEY = 'koreaTravel.bestScore'

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() =>
    loadFromStorage(DARK_MODE_KEY, false)
  )
  const [bestScore, setBestScore] = useState(() =>
    loadFromStorage(BEST_SCORE_KEY, null)
  )
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDarkMode)
    saveToStorage(DARK_MODE_KEY, isDarkMode)
  }, [isDarkMode])

  useEffect(() => {
    if (bestScore === null) {
      localStorage.removeItem(BEST_SCORE_KEY)
    } else {
      saveToStorage(BEST_SCORE_KEY, bestScore)
    }
  }, [bestScore])

  function handleToggleDarkMode() {
    setIsDarkMode((prev) => !prev)
  }

  function handleSaveScore(newScore) {
    setBestScore((prev) => (prev === null || newScore > prev ? newScore : prev))
  }

  function handleResetScore() {
    setBestScore(null)
  }

  return (
    <>
      <Header
        navItems={navItems}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
      />
      <main>
        <Banner />
        <AboutSection />
        <CardSection
          id="places"
          title="Najpopularniejsze Miejsca"
          items={placesData}
          bgLight={true}
        />
        <CardSection id="food" title="Smaki Korei" items={foodData} />
        <FactsSection facts={factsData} />
        <Gallery images={galleryData} onSelectImage={setSelectedImage} />
        <QuizSection
          questions={quizQuestions}
          bestScore={bestScore}
          onSaveScore={handleSaveScore}
          onResetScore={handleResetScore}
        />
      </main>
      <Footer />
      <ImageModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </>
  )
}