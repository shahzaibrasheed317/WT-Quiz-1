import { useEffect } from 'react'
import AboutHero from '../views/About/AboutHero'
import AboutStory from '../views/About/AboutStory'
import Principles from '../views/About/Principles'
import MissionVision from '../views/About/MissionVision'
import AboutCTA from '../views/About/AboutCTA'

function About() {
  useEffect(() => {
    document.title = 'About | E-Book'
  }, [])

  return (
    <main>
      <AboutHero />
      <AboutStory />
      <Principles />
      <MissionVision />
      <AboutCTA />
    </main>
  )
}

export default About
