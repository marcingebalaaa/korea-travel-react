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
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header navItems={navItems} />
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
        <Gallery images={galleryData} />
      </main>
      <Footer />
    </>
  )
}