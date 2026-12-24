import { defineConfig, loadEnv } from 'vite'
import renderPage from './src/App.jsx'
import { profile } from './src/data/content.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['VITE_SITE_URL', 'VERCEL_'])
  const host = env.VITE_SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL
  const origin = host ? new URL(host.includes('://') ? host : 'https://' + host).origin : ''
  const preview = env.VERCEL_ENV === 'preview'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.role,
      sameAs: [profile.github, profile.linkedin],
      knowsAbout: ['React', 'Laravel', 'MySQL', 'JavaScript'],
      ...(origin && { url: origin + '/', image: origin + '/images/profileImage-960.webp' }),
    },
  }

  return {
    plugins: [{
      name: 'static-portfolio',
      transformIndexHtml(html) {
        const links = origin ? [
          { tag: 'link', attrs: { rel: 'canonical', href: origin + '/' } },
          { tag: 'meta', attrs: { property: 'og:url', content: origin + '/' } },
          { tag: 'meta', attrs: { property: 'og:image', content: origin + '/images/profileImage-960.webp' } },
        ] : []
        return {
          html: html.replace('<!--portfolio-->', () => renderPage()),
          tags: [
            ...links.map(link => ({ ...link, injectTo: 'head' })),
            { tag: 'script', injectTo: 'head', attrs: { type: 'application/ld+json' }, children: JSON.stringify(schema) },
            ...(preview ? [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex' } }] : []),
          ],
        }
      },
      generateBundle() {
        const sitemap = origin && !preview
        if (sitemap) this.emitFile({
          type: 'asset', fileName: 'sitemap.xml',
          source: '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + origin + '/</loc></url></urlset>',
        })
        this.emitFile({
          type: 'asset', fileName: 'robots.txt',
          source: 'User-agent: *\nAllow: /\n' + (sitemap ? 'Sitemap: ' + origin + '/sitemap.xml\n' : ''),
        })
      },
    }],
  }
})
