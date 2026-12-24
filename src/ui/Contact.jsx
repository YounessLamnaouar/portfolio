import React from 'react'
import { ArrowUp, ArrowUpRight, Copy } from 'lucide-react'
import { profile } from '../data/content'
import { Socials } from './Hero'
import { Logo } from './Nav'

export default function Contact() {
  return <section id="contact">
    <div className="wrap section">
      <div>
        <p className="eyebrow">Contact</p>
        <h2>Let’s talk<b>.</b></h2>
        <div className="email">
          <a href={'mailto:' + profile.email}>{profile.email}</a>
          <button className="js-only" aria-label="Copy email address"><Copy /></button>
          <span role="status" />
        </div>
        <a href="tel:+212694039188">+212 694 039 188</a>
        <p>Aïn Attig, Témara, Morocco</p>
        <Socials />
      </div>
      <form className="js-only">
        <label>Name<input name="name" autoComplete="name" required maxLength="100" /></label>
        <label>Email<input type="email" name="email" autoComplete="email" required maxLength="254" /></label>
        <label>Subject<input name="subject" required maxLength="150" /></label>
        <label>Message<textarea name="message" rows="4" required minLength="10" maxLength="4000" /></label>
        <button className="button gold">Send message <ArrowUpRight /></button>
        <p role="status" />
      </form>
    </div>
    <footer className="wrap"><Logo /><small>© {new Date().getFullYear()} {profile.name}</small><a href="#profile">Back to top <ArrowUp /></a></footer>
  </section>
}
