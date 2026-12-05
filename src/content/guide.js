export const GUIDE = {
  intro:
    'Make Today Doable is a free planner for people with ADHD and busy minds. The day stays small on purpose: three wins, a read on your energy, and a pause when it is too much.',
  steps: [
    {
      title: 'Notice your energy',
      body: 'Choose low, medium, or high. The plan should fit the day you actually have.',
    },
    {
      title: 'Pick three wins',
      body: 'Choose up to three things that would make today feel like a win. Add a tiny first step when starting is the hard part.',
    },
    {
      title: 'Focus, or pause',
      body: 'Use a short focus timer when you want to begin. Use a two-minute breathing reset when your mind is full. Either one counts.',
    },
  ],
  faqs: [
    {
      question: 'Do I need an account?',
      answer: 'No. Open the app and begin. There is nothing to sign up for.',
    },
    {
      question: 'Where are my tasks saved?',
      answer:
        'On this device, in your browser. Clearing site data removes them. The app does not keep an account copy.',
    },
    {
      question: 'What if three wins is too many?',
      answer: 'One is enough. Three is the most the day asks for. Not today is okay.',
    },
    {
      question: 'What is a tiny first step?',
      answer:
        'The smallest action that starts the win. Open the document. Find the email. Set out the glass. Starting counts.',
    },
    {
      question: 'Is Make Today Doable free?',
      answer: 'Yes. The planner is free to use.',
    },
  ],
}

function escapeHtml(value) {
  return value.replace(/[&<>"]/g, (char) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]
  ))
}

export function renderAboutHtml() {
  const steps = GUIDE.steps.map((step, index) => (
    `<li><strong>${escapeHtml(`${index + 1}. ${step.title}`)}</strong> ${escapeHtml(step.body)}</li>`
  )).join('')

  const faqs = GUIDE.faqs.map((faq) => (
    `<details><summary>${escapeHtml(faq.question)}</summary><p>${escapeHtml(faq.answer)}</p></details>`
  )).join('')

  return `<article id="about">
      <h1>Make Today Doable</h1>
      <p>A calm daily planner for ADHD and busy minds. Small steps. Real progress.</p>
      <h2>How it works</h2>
      <p>${escapeHtml(GUIDE.intro)}</p>
      <ol>${steps}</ol>
      <h2>Questions</h2>
      ${faqs}
    </article>`
}

export function renderFaqJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GUIDE.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return `<script type="application/ld+json">${json}</script>`
}
