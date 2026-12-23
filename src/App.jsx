import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Nav from './ui/Nav'
import Hero from './ui/Hero'
import Projects from './ui/Projects'
import Skills, { Stack } from './ui/Skills'
import Resume from './ui/Resume'
import Contact from './ui/Contact'

export default function renderPage() {
  return renderToStaticMarkup(<>
    <a className="skip" href="#profile">Skip to content</a>
    <Nav />
    <main>
      <Hero />
      <Stack />
      <Projects />
      <Skills />
      <Resume />
      <Contact />
    </main>
  </>)
}
