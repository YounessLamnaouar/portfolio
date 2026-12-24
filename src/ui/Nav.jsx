import React from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export function Logo() {
  return <a className="logo" href="#profile" aria-label="Youness Lamnaouar home">YL<span>.dev</span></a>
}

export default function Nav() {
  return <header>
    <div className="wrap bar">
      <Logo />
      <nav id="navigation" aria-label="Main">
        <a href="#profile" aria-current="location">Home</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#resume">Resume</a>
      </nav>
      <a href="#contact" className="button talk">Let’s talk <ArrowUpRight /></a>
      <button className="menu js-only" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded="false"><Menu /><X /></button>
    </div>
  </header>
}
