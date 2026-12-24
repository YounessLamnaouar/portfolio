import React from 'react'
import { Download, Plus } from 'lucide-react'
import { resume, profile } from '../data/content'

export default function Resume() {
  return <section className="wrap section" id="resume">
    <p className="eyebrow">Resume</p>
    <div className="section-head">
      <h2>Background<b>.</b></h2>
      <a className="button" download href={profile.cv}>Download CV <Download /></a>
    </div>
    {Object.entries(resume).map(([title, items]) =>
      <details key={title} open={title !== 'Certifications'}>
        <summary>{title}<Plus /></summary>
        {items.map(([year, name, org, note]) =>
          <div className="entry" key={name}>
            <span>{year}</span>
            <div><h3>{name}</h3><p>{org}</p>{note && <p>{note}</p>}</div>
          </div>
        )}
      </details>
    )}
  </section>
}
