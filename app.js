(() => {
  'use strict'

  const EN = {
    skip: 'Skip to content',
    where: 'Santiago, Chile',
    note: 'Project stations do not follow a chronological order. Only the dates shown come from the résumé.',
    nodaraAlt: 'Nodara sign-in screen with the slogan “No solo estudies. Entiende.” and the login form',
    role: 'Computer Programmer Analyst. IT support, development and cybersecurity.',
    status: 'Open to work · remote, hybrid or on site in Santiago',
    cta: 'Contact me on LinkedIn',
    cta2: 'Contact me on LinkedIn',
    networkTitle: 'My career as a metro network',
    lineSoporte: 'IT support',
    lineDesarrollo: 'Development',
    lineSeguridad: 'Cybersecurity',
    lineSoporte2: 'IT support',
    lineDesarrollo2: 'Development',
    lineSeguridad2: 'Cybersecurity',
    s1Name: 'IT Support Analyst',
    s1Sub: 'Vector · Clínica Uandes and Universidad de los Andes',
    s1Date: 'since Nov 2021',
    s2Name: 'Today',
    s2Sub: 'Open to work: remote, hybrid or on site',
    d0Name: 'DuocUC',
    d0Sub: 'Computer Programmer Analyst',
    d0Date: 'graduated Sep 2022',
    d1Sub: 'Education app',
    d2Name: 'Support chatbot with AI',
    d2Sub: 'Tech support with a knowledge base',
    d3Sub: 'From logs to a postmortem with AI',
    stateProd: 'In production · private code',
    statePublic: 'Public code',
    statePublic2: 'Public code',
    statePublic3: 'Public code',
    statePublic4: 'Public code',
    g1Name: 'Cybersecurity Diploma',
    g1Sub: 'DuocUC · 120 hours',
    g1Date: 'Jul 2023 – Feb 2024',
    g2Name: 'Security tools',
    g2Sub: 'Nmap, Metasploit, Nessus Essentials',
    keyTitle: 'The three lines',
    keySoporte: 'First and second level support at Clínica Uandes and Universidad de los Andes: accounts and mailboxes with Active Directory, Exchange and Microsoft 365, tickets, remote connectivity and analysis of suspicious emails.',
    keyDesarrollo: 'Full applications with Python, Flask and React, AI models and PostgreSQL. Also internal automation tools.',
    keySeguridad: 'DuocUC diploma: ISO 27001 and 27002, CIS v8, and testing with Nmap, Metasploit and Nessus Essentials.',
    projectsTitle: 'Projects',
    pmText: 'Turns logs, stack traces or an incident description into a structured postmortem: timeline, root cause, impact and follow-up tasks. Exports to PDF or Markdown. Spanish and English interface.',
    pmAlt: 'Postmortem.ai result screen showing the severity, root cause and timeline of a sample incident',
    viewCode: 'View the code on GitHub',
    chatName: 'Support chatbot with AI',
    chatText: 'Tech support chatbot with its own knowledge base, fuzzy search, response cache, feedback and dark mode.',
    viewCode2: 'View the code on GitHub',
    stateProd2: 'In production · private code',
    nodaraText: 'An education platform to prepare for the PAES exam: classes, practice, review and mock exams in one place, free. Running in production. The code is private; the site can be opened.',
    openSite: 'Open nodara.danux.dev',
    d4Sub: 'Service desk portal',
    stateProd3: 'In production · private code',
    stateProd4: 'In production · private code',
    lbText: 'Service desk web portal: look up Active Directory users and manage GLPI tickets in one place. The screenshot uses made-up data.',
    lbAlt: 'LBdesk main screen with a sample user’s details and ticket history',
    factsTitle: 'Education and tools',
    fEdu: 'Education',
    fEduText: 'DuocUC · Computer Programmer Analyst, graduated September 2022. DuocUC · Diploma in Cybersecurity, 2023–2024.',
    fDev: 'Development',
    fSys: 'Systems',
    fLang: 'Languages',
    fLangText: 'Spanish (native), English (intermediate)',
    closeTitle: 'Shall we work together?',
    closeText: 'I am open to remote, hybrid or on-site work in Santiago, and to freelance projects. The quickest way to reach me is LinkedIn.',
    footer: 'Static site, no cookies or trackers.',
  }

  const META = {
    es: {
      title: 'Luis Baltazar Merino · Analista TI y desarrollador',
      description: 'Analista Programador Computacional en Santiago de Chile. Soporte TI, desarrollo con Python, Flask y React, y ciberseguridad. Proyectos abiertos y dos en producción.',
    },
    en: {
      title: 'Luis Baltazar Merino · IT analyst and developer',
      description: 'Computer Programmer Analyst in Santiago, Chile. IT support, development with Python, Flask and React, and cybersecurity. Open projects and two in production.',
    },
  }

  const nodes = [...document.querySelectorAll('[data-i18n], [data-i18n-alt]')]
  const ES = {}
  for (const el of nodes) {
    if (el.dataset.i18n) ES[el.dataset.i18n] = el.textContent
    if (el.dataset.i18nAlt) ES[el.dataset.i18nAlt] = el.getAttribute('alt')
  }

  const buttons = [...document.querySelectorAll('.lang button')]
  const desc = document.querySelector('meta[name="description"]')
  const ogTitle = document.querySelector('meta[property="og:title"]')

  const read = () => {
    try { return localStorage.getItem('lang') } catch { return null }
  }
  const write = (value) => {
    try { localStorage.setItem('lang', value) } catch { /* private mode */ }
  }

  function apply(lang) {
    const dict = lang === 'en' ? EN : ES
    for (const el of nodes) {
      if (el.dataset.i18n && dict[el.dataset.i18n] != null) el.textContent = dict[el.dataset.i18n]
      if (el.dataset.i18nAlt && dict[el.dataset.i18nAlt] != null) el.setAttribute('alt', dict[el.dataset.i18nAlt])
    }
    document.documentElement.lang = lang
    document.title = META[lang].title
    desc?.setAttribute('content', META[lang].description)
    ogTitle?.setAttribute('content', META[lang].title)
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.lang === lang))
  }

  const fromUrl = new URLSearchParams(location.search).get('lang')
  const saved = read()
  const initial = ['es', 'en'].includes(fromUrl) ? fromUrl
    : ['es', 'en'].includes(saved) ? saved
    : (navigator.language || 'es').toLowerCase().startsWith('en') ? 'en' : 'es'

  if (initial !== 'es') apply(initial)

  for (const b of buttons) {
    b.addEventListener('click', () => {
      write(b.dataset.lang)
      apply(b.dataset.lang)
    })
  }
})()
