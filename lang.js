// Idioma: ?lang=en, la elección guardada o el idioma del navegador
const root = document.documentElement
const btn = document.getElementById('lang')
const param = new URLSearchParams(location.search).get('lang')
let saved = null
try { saved = localStorage.getItem('lang') } catch {}
const initial = param || saved || (navigator.language || 'es').slice(0, 2)

function setLang(lang) {
  lang = lang === 'en' ? 'en' : 'es'
  root.dataset.lang = lang
  root.lang = lang
  btn.textContent = lang === 'en' ? 'ES' : 'EN'
  try { localStorage.setItem('lang', lang) } catch {}
}

setLang(initial)
btn.addEventListener('click', () => setLang(root.dataset.lang === 'en' ? 'es' : 'en'))
