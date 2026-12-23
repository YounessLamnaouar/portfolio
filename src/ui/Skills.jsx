import React from 'react'
import { SiReact, SiJavascript, SiLaravel, SiMysql, SiTailwindcss, SiPhp, SiPython, SiHtml5, SiCss, SiMongodb, SiLinux, SiWordpress } from 'react-icons/si'

const front = [['React', SiReact], ['JavaScript', SiJavascript], ['Tailwind CSS', SiTailwindcss], ['HTML5', SiHtml5], ['CSS', SiCss]]
const back = [['Laravel', SiLaravel], ['PHP', SiPhp], ['Python', SiPython], ['MySQL', SiMysql], ['MongoDB', SiMongodb]]
const tools = [['WordPress', SiWordpress], ['Linux', SiLinux]]

function Tech({ items }) {
  return items.map(([name, Icon]) => <span className="tech" key={name}><Icon aria-hidden="true" />{name}</span>)
}

export function Stack() {
  return <div className="stack" aria-hidden="true">
    <div className="wrap"><Tech items={[front[0], front[1], back[0], back[1], front[2], back[3], back[2]]} /></div>
  </div>
}

export default function Skills() {
  return <section id="skills" className="wrap section">
    <p className="eyebrow">Skills</p>
    <h2>My toolkit<b>.</b></h2>
    {[['Frontend', front], ['Backend & data', back], ['Platforms', tools]].map(([group, items]) =>
      <div key={group} className="skill-line">
        <h3>{group}</h3><div><Tech items={items} /></div>
      </div>
    )}
  </section>
}
