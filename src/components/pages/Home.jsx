import { useEffect } from 'react'
import Hero from '../views/Home/Hero'
import Categories from '../views/Home/Categories'
import FeaturedBooks from '../views/Home/FeaturedBooks'
import StatsBanner from '../views/Home/StatsBanner'

function Home() {
  useEffect(() => {
    document.title = 'Home | E-Book'
  }, [])

  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedBooks />
      <StatsBanner />
    </main>
  )
}

export default Home
