import React from 'react'
import { Navbar } from '../componentes/navbar'
import { Hero } from '../componentes/hero'
import { Nosotros } from '../componentes/nosotros'
import { Footer } from '../componentes/footer'

export const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Nosotros />
      <Footer />
    </div>
  )
}

export default Home