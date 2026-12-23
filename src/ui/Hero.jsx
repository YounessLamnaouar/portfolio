import React from 'react'
import { ArrowDownRight, Download, Globe2, Mail } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa6'
import { profile } from '../data/content'

// The silhouette follows the original square portrait, independent of its rendered size.
function Portrait() {
  return <div className="portrait">
    <div className="sun" />
    <svg className="orbit" viewBox="0 0 500 500" fill="none" aria-hidden="true">
      <circle cx="250" cy="250" r="241" stroke="currentColor" strokeOpacity=".35" strokeDasharray="2 6" />
      <circle cx="250" cy="250" r="226" stroke="currentColor" strokeOpacity=".32" />
      <path d="M77 54v28M63 68h28M449 364v22M438 375h22" stroke="currentColor" strokeWidth="2"/>
      <circle cx="430" cy="113" r="5" fill="currentColor"/>
      <defs>
        <clipPath id="cut" clipPathUnits="objectBoundingBox">
          <path transform="scale(.000797448)" d="M344 1254L327 1170 334 1100 326 1077 333 962 334 923 336 902 338 885 349 851 355 806 361 765 361 751 368 729 364 710 366 685 372 640 384 581 Q391 554 412 546 L467 522 524 493 539 483 546 463 544 440 535 420 525 391 519 368 Q511 370 510 355 L503 320 Q489 280 511 296 L502 266 492 248 487 222 492 197 504 176 519 156 542 135 569 123 580 126 596 114 605 119 632 112 643 120 656 123 674 135 695 152 708 160 720 177 728 191 737 211 732 241 725 260 714 279 711 296 Q733 285 721 320 L716 354 Q714 372 702 370 L695 399 694 430 709 446 726 466 746 482 787 502 854 532 892 551 Q918 567 914 616 L942 681 Q958 704 953 736 L969 790 982 846 992 949 988 994 964 1063 954 1082 950 1113 915 1177 889 1254Z"/>
        </clipPath>
      </defs>
    </svg>
    <img className="person" src="/images/profileImage-960.webp"
      srcSet="/images/profileImage-540.webp 540w, /images/profileImage-960.webp 960w"
      sizes="(max-width: 760px) 115vw, (max-width: 1450px) 54vw, 780px"
      width="960" height="960" fetchPriority="high" alt="Youness Lamnaouar" />
    <svg className="signature" viewBox="0 0 252 112" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path pathLength="1" d="M5 56C23 23 62 -8 49 22S9 88 45 58Q69 38 89 9C97 -4 66 68 38 94S17 85 57 68L106 40C90 41 77 70 95 60C111 52 104 42 101 50S117 52 125 41C103 72 124 59 136 44Q125 67 143 51L154 41L145 58C179 24 149 70 174 54C200 31 172 43 173 54Q174 67 207 40L194 60L227 40L212 59Q224 56 243 47"/>
        <path pathLength="1" d="M71 84Q140 65 246 67Q165 71 120 85"/>
      </g>
    </svg>
  </div>
}

export function Socials() {
  return <div className="socials">
    <a href={profile.github} aria-label="GitHub"><SiGithub /></a>
    <a href={profile.linkedin} aria-label="LinkedIn"><FaLinkedinIn /></a>
    <a href={'mailto:' + profile.email} aria-label="Email Youness"><Mail /></a>
  </div>
}

export default function Hero() {
  return <section id="profile" className="hero">
    <div className="dots" />
    <div className="wrap hero-inner">
      <div className="intro">
        <p className="eyebrow">{profile.role}</p>
        <h1><span>Youness</span>{' '}<span>Lamnaouar<b>.</b></span></h1>
        <p className="summary">I build web applications with <strong>React</strong> and <strong>Laravel</strong>, from the first database table to the final interaction.</p>
        <div className="actions">
          <a className="button gold" href="#projects">View projects <ArrowDownRight /></a>
          <a className="button" href={profile.cv} download>Download CV <Download /></a>
        </div>
        <div className="meta">
          <Socials />
          <span className="location"><Globe2 /> Morocco <time id="clock" /></span>
        </div>
      </div>
      <Portrait />
    </div>
  </section>
}
