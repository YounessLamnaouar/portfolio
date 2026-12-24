import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { build } from 'vite'
import { profile, projects } from './src/data/content.js'
import { validateContactForm } from './src/utils/validateContactForm.js'

async function render(environment) {
  process.env.VITE_SITE_URL = 'https://portfolio.example'
  process.env.VERCEL_ENV = environment
  const { output } = await build({ logLevel: 'error', build: { write: false } })
  return Object.fromEntries(output.map(file => [file.fileName, file.source ?? file.code]))
}

test('production HTML includes the profile, project links, images and metadata', async () => {
  const files = await render('production')
  const html = files['index.html']
  assert.equal(html.match(/<h1>/g)?.length, 1)
  assert.ok(html.includes(profile.name))
  assert.match(html, /rel="canonical" href="https:\/\/portfolio\.example\/"/)
  assert.match(files['sitemap.xml'], /<loc>https:\/\/portfolio\.example\/<\/loc>/)
  assert.ok(files['robots.txt'].includes('https://portfolio.example/sitemap.xml'))
  assert.ok(!html.includes('noindex'))
  const schema = JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])
  assert.equal(schema.mainEntity.name, profile.name)
  assert.ok(existsSync('public' + profile.cv))
  for (const project of projects) {
    assert.ok(html.includes(project.name) && html.includes(project.site))
  }
  for (const [url] of html.matchAll(/\/images\/[\w-]+\.webp/g)) {
    assert.ok(existsSync('public' + url), url)
  }
})

test('preview pages opt out of indexing', async () => {
  const files = await render('preview')
  assert.match(files['index.html'], /name="robots" content="noindex"/)
  assert.ok(!('sitemap.xml' in files))
})

test('contact form catches empty fields, invalid email and short messages', () => {
  const fields = { name: 'Ada', email: 'ada@example.org', subject: 'Work', message: 'Hello Youness!' }
  assert.deepEqual(validateContactForm(fields), {})
  const errors = validateContactForm({ name: ' ', email: 'x', subject: '', message: 'short' })
  assert.deepEqual(Object.keys(errors), Object.keys(fields))
})
