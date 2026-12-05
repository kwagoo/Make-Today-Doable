import { GUIDE } from '../content/guide'

export function GuideSection() {
  return (
    <section aria-labelledby="how-heading" className="border-t border-stone-200 dark:border-stone-800 pt-8 max-w-prose">
      <h2 id="how-heading" className="text-xl font-semibold tracking-tight text-stone-800 dark:text-stone-100">
        How it works
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
        {GUIDE.intro}
      </p>
      <ol className="mt-5 space-y-4">
        {GUIDE.steps.map((step, index) => (
          <li key={step.title} className="text-sm leading-relaxed text-stone-600 dark:text-stone-300">
            <p className="font-medium text-stone-800 dark:text-stone-100">
              {index + 1}. {step.title}
            </p>
            <p className="mt-1">{step.body}</p>
          </li>
        ))}
      </ol>

      <h2 id="faq-heading" className="mt-10 text-xl font-semibold tracking-tight text-stone-800 dark:text-stone-100">
        Questions
      </h2>
      <div className="mt-4 border-y border-stone-200 dark:border-stone-800 divide-y divide-stone-200 dark:divide-stone-800">
        {GUIDE.faqs.map((faq) => (
          <details key={faq.question} className="group py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-stone-800 dark:text-stone-100 [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span aria-hidden="true" className="text-stone-400 transition-transform group-open:rotate-45 dark:text-stone-500">+</span>
            </summary>
            <p className="mt-2 pr-6 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  )
}
