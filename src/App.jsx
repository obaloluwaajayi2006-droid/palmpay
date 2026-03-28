import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Banner from './components/Banner'
import FeatureSection from './components/FeatureSection'
import PalmPaySection from './components/Stop'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Banner />
      <FeatureSection/>
      <PalmPaySection/>
    </div>
  )
}

export default App