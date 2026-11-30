
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'

const resources = [
    {
        id: 1,
        category: 'Resume Writing',
        icon: '📄',
        title: 'How to Build a Professional Resume',
        description: 'Learn how to create a professional resume that highlights your skills, experience, and achievements.',
        readTime: '5 min read',
        tips: [
            'Keep your resume clear and well organized.',
            'Highlight relevant skills and achievements.',
            'Use action verbs and measurable results.',
            'Tailor your resume to each job application.',
        ],
    },
    {
        id: 2,
        category: 'Interview Tips',
        icon: '🎤',
        title: 'How to Prepare for a Job Interview',
        description: 'Discover practical interview preparation techniques to improve your confidence and performance.',
        readTime: '7 min read',
        tips: [
            'Research the company before your interview.',
            'Practice common interview questions.',
            'Prepare examples of your previous work.',
            'Dress professionally and arrive on time.',
        ],
    },
    {
        id: 3,
        category: 'Career Growth',
        icon: '🚀',
        title: 'How to Grow Your Professional Career',
        description: 'Explore ways to improve your professional skills and build a successful long-term career.',
        readTime: '6 min read',
        tips: [
            'Set clear short-term and long-term goals.',
            'Continuously develop new skills.',
            'Build meaningful professional connections.',
            'Ask for feedback and learn from experience.',
        ],
    },
    {
        id: 4,
        category: 'Job Search',
        icon: '🔍',
        title: 'Smart Strategies for Finding a Job',
        description: 'Learn how to search for relevant opportunities and make your job application process more effective.',
        readTime: '5 min read',
        tips: [
            'Use relevant keywords when searching.',
            'Apply for jobs matching your qualifications.',
            'Keep your professional profile updated.',
            'Track your applications and follow up.',
        ],
    },
    {
        id: 5,
        category: 'Resume Writing',
        icon: '💼',
        title: 'Essential Skills Every Employer Looks For',
        description: 'Understand the technical and soft skills that can make your professional profile stronger.',
        readTime: '6 min read',
        tips: [
            'Improve communication skills.',
            'Develop problem-solving abilities.',
            'Build technical skills for your industry.',
            'Demonstrate teamwork and adaptability.',
        ],
    },
    {
        id: 6,
        category: 'Interview Tips',
        icon: '🤝',
        title: 'Common Interview Mistakes to Avoid',
        description: 'Understand common interview mistakes and learn how to make a positive impression.',
        readTime: '4 min read',
        tips: [
            'Avoid arriving late.',
            'Do not give unprepared answers.',
            'Listen carefully before responding.',
            'Remember to ask thoughtful questions.',
        ],
    },
]

const categories = [
    'All',
    'Resume Writing',
    'Interview Tips',
    'Career Growth',
    'Job Search',
]

function CareerResources() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const [activeCategory, setActiveCategory] = useState('All')
    const [selectedResource, setSelectedResource] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')

    // Search and Category Filtering
    const filteredResources = resources.filter((resource) => {
        const matchesCategory =
            activeCategory === 'All' ||
            resource.category === activeCategory

        const searchText = searchTerm.trim().toLowerCase()

        const matchesSearch =
            resource.title.toLowerCase().includes(searchText) ||
            resource.description.toLowerCase().includes(searchText) ||
            resource.category.toLowerCase().includes(searchText)

        return matchesCategory && matchesSearch
    })

    // Clear Search and Filters
    const clearFilters = () => {
        setSearchTerm('')
        setActiveCategory('All')
        setSelectedResource(null)
    }

    const cardClass = isDark
        ? 'bg-gray-900 border-gray-800'
        : 'bg-white border-gray-200'

    const mutedText = isDark
        ? 'text-gray-400'
        : 'text-gray-600'

    return (
        <div className={`min-h-screen transition-colors duration-300 ${isDark
                ? 'bg-gray-950 text-white'
                : 'bg-gray-50 text-gray-900'
            }`}>

            {/* Hero Section */}
            <section className="bg-blue-600 text-white py-20 px-4 text-center">

                <span className="inline-block bg-blue-500 px-4 py-2 rounded-full text-sm font-medium mb-5">
                    JobNest Career Hub
                </span>

                <h1 className="text-4xl md:text-5xl font-bold mb-5">
                    Build Your Career With Confidence
                </h1>

                <p className="text-blue-100 max-w-2xl mx-auto text-base md:text-lg">
                    Explore expert career advice, resume writing tips,
                    interview preparation and job search strategies.
                </p>

            </section>

            {/* Main Content */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

                {/* Section Heading */}
                <div className="text-center mb-10">

                    <h2 className="text-3xl font-bold mb-3">
                        Explore Career Resources
                    </h2>

                    <p className={`${mutedText} max-w-2xl mx-auto`}>
                        Everything you need to prepare for your next career opportunity.
                    </p>

                </div>

                {/* Search Bar */}
                <div className="max-w-2xl mx-auto mb-8">

                    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${isDark
                            ? 'bg-gray-900 border-gray-700'
                            : 'bg-white border-gray-200'
                        }`}>

                        <span className="text-xl">🔍</span>

                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value)
                                setSelectedResource(null)
                            }}
                            placeholder="Search career resources..."
                            className={`flex-1 bg-transparent outline-none text-sm ${isDark
                                    ? 'text-white placeholder-gray-500'
                                    : 'text-gray-900 placeholder-gray-400'
                                }`}
                        />

                        {searchTerm && (
                            <button
                                onClick={() => {
                                    setSearchTerm('')
                                    setSelectedResource(null)
                                }}
                                className="text-gray-400 hover:text-blue-500 text-sm font-medium"
                            >
                                Clear
                            </button>
                        )}

                    </div>

                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-8">

                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => {
                                setActiveCategory(category)
                                setSelectedResource(null)
                            }}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition ${activeCategory === category
                                    ? 'bg-blue-600 text-white shadow-md'
                                    : isDark
                                        ? 'bg-gray-900 text-gray-300 border border-gray-800 hover:border-blue-500'
                                        : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-500'
                                }`}
                        >
                            {category}
                        </button>
                    ))}

                </div>

                {/* Results Information */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-7">

                    <p className={`${mutedText} text-sm`}>
                        Showing <span className="font-semibold">{filteredResources.length}</span> of {resources.length} resources
                    </p>

                    {(searchTerm || activeCategory !== 'All') && (
                        <button
                            onClick={clearFilters}
                            className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                        >
                            Clear All Filters ✕
                        </button>
                    )}

                </div>

                {/* Resource Cards */}
                {filteredResources.length > 0 ? (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

                        {filteredResources.map((resource) => (
                            <article
                                key={resource.id}
                                className={`${cardClass} border rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                            >

                                <div className="flex justify-between items-center mb-5">

                                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-3xl ${isDark ? 'bg-gray-800' : 'bg-blue-50'
                                        }`}>
                                        {resource.icon}
                                    </div>

                                    <span className="text-xs font-medium text-blue-500 bg-blue-500/10 px-3 py-1.5 rounded-full">
                                        {resource.category}
                                    </span>

                                </div>

                                <h3 className="text-xl font-bold mb-3">
                                    {resource.title}
                                </h3>

                                <p className={`${mutedText} text-sm leading-7 mb-5`}>
                                    {resource.description}
                                </p>

                                <div className={`flex items-center justify-between pt-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-100'
                                    }`}>

                                    <span className={`${mutedText} text-sm`}>
                                        {resource.readTime}
                                    </span>

                                    <button
                                        onClick={() =>
                                            setSelectedResource(
                                                selectedResource === resource.id
                                                    ? null
                                                    : resource.id
                                            )
                                        }
                                        className="text-blue-600 dark:text-blue-400 font-semibold text-sm hover:underline"
                                    >
                                        {selectedResource === resource.id
                                            ? 'Close Tips ↑'
                                            : 'Explore Tips →'}
                                    </button>

                                </div>

                                {/* Resource Details */}
                                {selectedResource === resource.id && (
                                    <div className={`mt-5 pt-5 border-t ${isDark ? 'border-gray-800' : 'border-gray-100'
                                        }`}>

                                        <h4 className="font-semibold mb-3">
                                            Key Takeaways
                                        </h4>

                                        <ul className="space-y-3">
                                            {resource.tips.map((tip, index) => (
                                                <li
                                                    key={index}
                                                    className={`flex gap-2 text-sm ${mutedText}`}
                                                >
                                                    <span className="text-blue-500">✓</span>
                                                    {tip}
                                                </li>
                                            ))}
                                        </ul>

                                    </div>
                                )}

                            </article>
                        ))}

                    </div>

                ) : (

                    /* No Results Message */
                    <div className={`text-center py-16 px-5 rounded-2xl border ${isDark
                            ? 'bg-gray-900 border-gray-800'
                            : 'bg-white border-gray-200'
                        }`}>

                        <div className="text-5xl mb-5">
                            🔎
                        </div>

                        <h3 className="text-xl font-bold mb-3">
                            No Resources Found
                        </h3>

                        <p className={`${mutedText} mb-6 max-w-md mx-auto`}>
                            We couldn't find any career resources matching your search.
                            Try different keywords or change your category.
                        </p>

                        <button
                            onClick={clearFilters}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
                        >
                            Clear Search & Filters
                        </button>

                    </div>

                )}

            </section>

            {/* CTA Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

                <div className="bg-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">

                    <h2 className="text-2xl md:text-3xl font-bold mb-4">
                        Ready for Your Next Career Opportunity?
                    </h2>

                    <p className="text-blue-100 max-w-xl mx-auto mb-7">
                        Explore available jobs and take the next step
                        towards your professional future.
                    </p>

                    <Link
                        to="/jobs"
                        className="inline-block bg-white text-blue-600 font-semibold px-7 py-3 rounded-lg hover:bg-blue-50 transition"
                    >
                        Explore Jobs
                    </Link>

                </div>

            </section>

        </div>
    )
}

export default CareerResources
