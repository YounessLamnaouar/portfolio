import { validateContactForm } from './utils/validateContactForm'

const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const menu = $('.menu')
const navigation = $('nav')
function setOpen(open) {
  menu.setAttribute('aria-expanded', String(open))
  navigation.classList.toggle('open', open)
}
menu.onclick = () => {
  setOpen(!navigation.classList.contains('open'))
  if (navigation.classList.contains('open')) navigation.querySelector('a').focus()
}
document.addEventListener('click', e => {
  if (!menu.contains(e.target) && navigation.classList.contains('open')) setOpen(false)
})
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) setOpen(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navigation.classList.contains('open')) {
    setOpen(false)
    menu.focus()
  }
})

const links = all('nav a, .talk')
const sections = links.map(a => $(a.hash))
let pending = false
function updateNavigation() {
  pending = false
  const last = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  const index = last ? links.length - 1 : Math.max(0, sections.findLastIndex(s => s.getBoundingClientRect().top <= innerHeight * .34))
  if (links[index].hasAttribute('aria-current')) return
  links.forEach(a => a.removeAttribute('aria-current'))
  links[index].setAttribute('aria-current', 'location')
}
function scheduleUpdate() {
  if (!pending) requestAnimationFrame(updateNavigation)
  pending = true
}
window.addEventListener('scroll', scheduleUpdate, { passive: true })
window.addEventListener('resize', scheduleUpdate)
updateNavigation()

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Casablanca', hour: '2-digit', minute: '2-digit',
})
function tick() {
  $('#clock').textContent = clock.format(new Date())
  setTimeout(tick, 60000 - Date.now() % 60000)
}
tick()

const portrait = $('.portrait')
const finePointer = matchMedia('(hover: hover) and (pointer: fine)')
portrait.onpointermove = e => {
  if (reduced.matches || !finePointer.matches) return
  const rect = portrait.getBoundingClientRect()
  portrait.style.setProperty('--dx', ((e.clientX - rect.left) / rect.width - .5) * 22 + 'px')
  portrait.style.setProperty('--dy', ((e.clientY - rect.top) / rect.height - .5) * 22 + 'px')
}
portrait.onpointerleave = () => portrait.removeAttribute('style')

const gallery = $('.gallery')
const choices = all('[data-view]')
for (const choice of choices) {
  choice.onclick = () => {
    if (gallery.dataset.layout === choice.dataset.view) return
    const change = () => {
      gallery.dataset.layout = choice.dataset.view
      choices.forEach(item => item.setAttribute('aria-pressed', String(item === choice)))
    }
    if (document.startViewTransition && !reduced.matches) document.startViewTransition(change)
    else change()
  }
}

const dialogs = all('dialog')
function openProject(index) {
  const dialog = dialogs[(index + dialogs.length) % dialogs.length]
  dialog.showModal()
  dialog.scrollTop = 0
}
for (const [index, dialog] of dialogs.entries()) {
  const link = dialog.parentElement.querySelector('.project')
  link.setAttribute('aria-haspopup', 'dialog')
  link.onclick = e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    openProject(index)
  }
  function step(delta) {
    dialog.close()
    openProject(index + delta)
  }
  dialog.onclick = e => {
    if (e.target === dialog || e.target.closest('.close')) dialog.close()
    const button = e.target.closest('[data-step]')
    if (button) step(Number(button.dataset.step))
  }
  dialog.onkeydown = e => {
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'ArrowRight') step(1)
  }
}

$('.email button').onclick = async () => {
  const status = $('.email span')
  try {
    await navigator.clipboard.writeText($('.email a').textContent)
    status.textContent = 'Copied!'
  } catch {
    status.textContent = 'Select the address to copy it.'
  }
  setTimeout(() => { status.textContent = '' }, 3000)
}

const form = $('form')
const status = form.querySelector('[role=status]')
form.onsubmit = async e => {
  e.preventDefault()
  const fields = Object.fromEntries(new FormData(form))
  for (const key of Object.keys(fields)) fields[key] = fields[key].trim()
  const errors = validateContactForm(fields)
  const first = Object.keys(errors)[0]
  if (first) {
    status.textContent = errors[first]
    form.elements.namedItem(first).focus()
    return
  }
  const button = form.querySelector('button')
  if (button.disabled) return
  button.disabled = true
  status.textContent = 'Sending…'
  try {
    const { sendContactEmail } = await import('./services/emailService')
    await sendContactEmail(fields)
    form.reset()
    status.textContent = 'Thanks! Your message was sent.'
  } catch {
    status.textContent = 'Message could not be sent. Please use the email address above.'
  } finally {
    button.disabled = false
  }
}
document.documentElement.classList.add('js')
