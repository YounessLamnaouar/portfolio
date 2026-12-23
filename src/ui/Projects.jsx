import React from 'react'
import { ArrowUpRight, LayoutGrid, List, X, ArrowLeft, ArrowRight } from 'lucide-react'
import { projects } from '../data/content'

function Screenshot({ project, large = false }) {
  const url = '/images/' + project.image
  return <img src={url + '-1280.webp'} srcSet={url + '-640.webp 640w, ' + url + '-1280.webp 1280w'}
    sizes={large ? '(max-width: 800px) 92vw, 760px' : '(max-width: 760px) 88vw, (max-width: 1440px) 42vw, 560px'}
    alt={project.alt} width="1280" height="640" loading="lazy" decoding="async" />
}

export default function Projects() {
  return <section id="projects" className="wrap section">
    <p className="eyebrow">Portfolio</p>
    <div className="section-head">
      <h2>Selected work<b>.</b></h2>
      <div role="group" aria-label="Project layout" className="views js-only">
        <button aria-label="Grid view" aria-pressed="true" data-view="grid"><LayoutGrid /></button>
        <button aria-label="List view" aria-pressed="false" data-view="list"><List /></button>
      </div>
    </div>
    <div className="gallery" data-layout="grid">
      {projects.map((p, i) => <article key={p.name}>
        <a className="project" href={p.site} aria-label={p.name + " · " + p.category}>
          <div className="screen"><Screenshot project={p} /></div>
          <div className="project-label">
            <div><h3>{p.name}</h3><p>{p.category} · {p.year}</p></div>
            <ArrowUpRight />
          </div>
        </a>
        <dialog aria-labelledby={'work-' + i}>
          <button className="close" aria-label="Close project"><X /></button>
          <Screenshot project={p} large />
          <div className="details">
            <p className="eyebrow">{p.category} · {p.year}</p>
            <h3 id={'work-' + i}>{p.name}</h3>
            <p>{p.intro}</p>
            <p>{p.detail}</p>
            <ul>{p.stack.map(t => <li key={t}>{t}</li>)}</ul>
            <div className="details-actions">
              <a className="button gold" href={p.site} target="_blank" rel="noreferrer">Live site <ArrowUpRight /></a>
              {p.code && <a className="button" href={p.code} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>}
              <div className="stepper">
                <button aria-label="Previous project" data-step="-1"><ArrowLeft /></button>
                <button aria-label="Next project" data-step="1"><ArrowRight /></button>
              </div>
            </div>
          </div>
        </dialog>
      </article>)}
    </div>
  </section>
}
