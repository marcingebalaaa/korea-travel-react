import { useEffect, useState } from 'react'
import './App.css'
import {
  navItems,
  placesData,
  foodData,
  factsData,
  galleryData,
} from './data/koreaData'
import Header from './components/Header'
import Banner from './components/Banner'
import AboutSection from './components/AboutSection'
import CardSection from './components/CardSection'
import FactsSection from './components/FactsSection'
import Gallery from './components/Gallery'
import ImageModal from './components/ImageModal'
import Footer from './components/Footer'

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDarkMode)
  }, [isDarkMode])

  function handleToggleDarkMode() {
    setIsDarkMode((prev) => !prev)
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
      </main>
      <Footer />
      <ImageModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </>
  )
}