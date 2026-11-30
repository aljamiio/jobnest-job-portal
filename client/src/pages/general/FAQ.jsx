
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

function FAQ() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [openIndex, setOpenIndex] = useState(null)

  const categories = [
    'All',
    'General',
    'Candidates',
    'Employers',
    'Account',
  ]

  const faqs = [
    {
      category: 'General',
      question: 'What is JobNest?',
      answer:
        'JobNest is an online job portal that connects job seekers with employers. Candidates can explore opportunities, apply for jobs, and manage their applications. Employers can post jobs and find suitable candidates.',
    },
    {
      category: 'General',
      question: 'Is JobNest free to use?',
      answer:
        'JobNest is designed to make job searching and recruitment accessible. Candidates can explore job opportunities and use the platform features according to the available services.',
    },
    {
      category: 'Candidates',
      question: 'How can I find jobs on JobNest?',
      answer:
        'Visit the Jobs page and browse available opportunities. You can use the search bar and filters to find jobs based on keywords, location, category, and job type.',
    },
    {
      category: 'Candidates',
      question: 'How do I apply for a job?',
      answer:
        'Open the job details page, review the job requirements, and select the Apply Now option. Make sure your candidate profile and information are up to date.',
    },
    {
      category: 'Candidates',
      question: 'Can I save jobs for later?',
      answer:
        'Yes. You can save interesting job opportunities and access them later from the Saved Jobs section of your Candidate Dashboard.',
    },
    {
      category: 'Candidates',
      question: 'How can I track my applications?',
      answer:
        'You can visit the My Applications section of your Candidate Dashboard to review and track your submitted job applications.',
    },
    {
      category: 'Employers',
      question: 'How can I post a job?',
      answer:
        'Register or log in as an employer and access your Employer Dashboard. From there, you can use the Post a Job section to create a new job listing.',
    },
    {
      category: 'Employers',
      question: 'How can I manage job applications?',
      answer:
        'Employers can access the Applicants section of their dashboard to review applications and manage the recruitment process.',
    },
    {
      category: 'Account',
      question: 'How can I create a JobNest account?',
      answer:
        'Click the Register button, provide the required information, select your account type, and complete the registration process.',
    },
    {
      category: 'Account',
      question: 'What should I do if I forget my password?',
      answer:
        'Visit the Login page and select Forgot Password. Follow the available instructions to recover access to your account.',
    },
  ]

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesCategory =
        activeCategory === 'All' ||
        faq.category === activeCategory

      const matchesSearch =
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setOpenIndex(null)
  }

  const handleSearch = (value) => {
    setSearchQuery(value)
    setOpenIndex(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 px-6 py-20 text-center text-white">

        <div className="relative z-10 mx-auto max-w-3xl">

          <span className="mb-5 inline-block rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium">
            Help Center
          </span>

          <h1 className="mb-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
            Find answers to common questions about JobNest.
            We are here to help candidates and employers make
            the most of our platform.
          </p>

        </div>

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-400/10 blur-3xl" />

      </section>

      {/* FAQ Content */}
      <section className="px-5 py-16 sm:px-8">

        <div className="mx-auto max-w-4xl">

          {/* Search */}
          <div className="mb-10">

            <label className="mb-3 block text-sm font-semibold text-gray-700 dark:text-gray-200">
              Search for answers
            </label>

            <div className="relative">

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search your question here..."
                className="w-full rounded-xl border border-gray-200 bg-white px-5 py-4 pr-12 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              />

              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xl text-gray-400">
                ⌕
              </span>

            </div>

          </div>

          {/* Categories */}
          <div className="mb-10 flex flex-wrap justify-center gap-3">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200 ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'border border-gray-200 bg-white text-gray-600 hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:text-blue-400'
                }`}
              >
                {category}
              </button>

            ))}

          </div>

          {/* Questions */}
          <div className="space-y-4">

            {filteredFaqs.length > 0 ? (

              filteredFaqs.map((faq, index) => (

                <div
                  key={`${faq.category}-${faq.question}`}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
                >

                  <button
                    onClick={() =>
                      setOpenIndex(
                        openIndex === index ? null : index
                      )
                    }
                    className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                  >

                    <div>
                      <span className="mb-2 inline-block rounded-md bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                        {faq.category}
                      </span>

                      <h3 className="text-base font-semibold text-gray-800 dark:text-white sm:text-lg">
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-600 transition-transform dark:bg-blue-900/30 dark:text-blue-400 ${
                        openIndex === index ? 'rotate-45' : ''
                      }`}
                    >
                      +
                    </span>

                  </button>

                  {openIndex === index && (

                    <div className="border-t border-gray-100 px-6 py-5 dark:border-gray-800">

                      <p className="text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
                        {faq.answer}
                      </p>

                    </div>

                  )}

                </div>

              ))

            ) : (

              <div className="rounded-xl border border-gray-200 bg-white px-6 py-12 text-center dark:border-gray-800 dark:bg-gray-900">

                <div className="mb-4 text-4xl">🔍</div>

                <h3 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
                  No Questions Found
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Try another keyword or select a different category.
                </p>

                <button
                  onClick={() => {
                    setSearchQuery('')
                    setActiveCategory('All')
                    setOpenIndex(null)
                  }}
                  className="mt-5 font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
                >
                  Clear Filters
                </button>

              </div>

            )}

          </div>

        </div>

      </section>

      {/* Contact Support */}
      <section className="px-5 pb-20 sm:px-8">

        <div className="mx-auto max-w-4xl rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-800 px-6 py-12 text-center text-white sm:px-12">

          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
            Still Have Questions?
          </h2>

          <p className="mx-auto mb-7 max-w-xl leading-7 text-blue-100">
            Can't find the answer you're looking for?
            Get in touch with our team and we'll be happy to help.
          </p>

          <Link
            to="/contact"
            className="inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            Contact Us
          </Link>

        </div>

      </section>

    </div>
  )
}

export default FAQ
