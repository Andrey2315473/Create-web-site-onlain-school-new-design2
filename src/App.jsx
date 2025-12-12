import React from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Formats from './components/Formats.jsx'
import Courses from './components/Courses.jsx'
import Testimonials from './components/Testimonials.jsx'
import Teachers from './components/Teachers.jsx'
import Contacts from './components/Contacts.jsx'
import Footer from './components/Footer.jsx'

export default function App(){
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Header />
      <main className="py-8">
        <div className="container">
          <Hero />
          <Formats />
          <Courses />
          <Testimonials />
          <Teachers />
          <Contacts />
        </div>
      </main>
      <Footer />
    </div>
  )
}
