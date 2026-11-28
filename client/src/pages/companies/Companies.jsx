
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Search,
    MapPin,
    Building2,
    BriefcaseBusiness,
    ArrowRight,
    Globe,
    Users,
    Filter,
    X
} from 'lucide-react'

import { useTheme } from '../../context/ThemeContext'

const companies = [
    {
        id: 1,
        name: 'TechNova',
        logo: 'TN',
        industry: 'Information Technology',
        location: 'Dhaka, Bangladesh',
        website: 'https://technova.com',
        description:
            'Building innovative digital solutions and modern software products for businesses worldwide.',
        jobs: 12,
        employees: '100-250',
        color: 'bg-blue-600'
    },
    {
        id: 2,
        name: 'PixelCraft',
        logo: 'PC',
        industry: 'Design & Creative',
        location: 'Dhaka, Bangladesh',
        website: 'https://pixelcraft.com',
        description:
            'A creative digital agency specializing in UI/UX design, branding and digital experiences.',
        jobs: 8,
        employees: '50-100',
        color: 'bg-purple-600'
    },
    {
        id: 3,
        name: 'CodeBridge',
        logo: 'CB',
        industry: 'Information Technology',
        location: 'Chattogram, Bangladesh',
        website: 'https://codebridge.com',
        description:
            'Helping businesses grow through scalable software development and engineering solutions.',
        jobs: 15,
        employees: '100-250',
        color: 'bg-emerald-600'
    },
    {
        id: 4,
        name: 'NextGen Solutions',
        logo: 'NG',
        industry: 'Software & Technology',
        location: 'Dhaka, Bangladesh',
        website: 'https://nextgen.com',
        description:
            'Delivering next-generation enterprise software and technology consulting services.',
        jobs: 6,
        employees: '250-500',
        color: 'bg-orange-600'
    },
    {
        id: 5,
        name: 'BrightPath',
        logo: 'BP',
        industry: 'Education',
        location: 'Sylhet, Bangladesh',
        website: 'https://brightpath.com',
        description:
            'Making quality education accessible through technology-driven learning experiences.',
        jobs: 5,
        employees: '50-100',
        color: 'bg-pink-600'
    },
    {
        id: 6,
        name: 'DigitalWave',
        logo: 'DW',
        industry: 'Digital Marketing',
        location: 'Dhaka, Bangladesh',
        website: 'https://digitalwave.com',
        description:
            'A digital growth agency focused on marketing strategy, analytics and brand development.',
        jobs: 9,
        employees: '100-250',
        color: 'bg-cyan-600'
    },
    {
        id: 7,
        name: 'CloudCore',
        logo: 'CC',
        industry: 'Software & Technology',
        location: 'Rajshahi, Bangladesh',
        website: 'https://cloudcore.com',
        description:
            'Providing cloud infrastructure, DevOps and modern cloud engineering solutions.',
        jobs: 7,
        employees: '50-100',
        color: 'bg-indigo-600'
    },
    {
        id: 8,
        name: 'FinEdge',
        logo: 'FE',
        industry: 'Finance',
        location: 'Dhaka, Bangladesh',
        website: 'https://finedge.com',
        description:
            'Developing financial technology solutions for smarter and more accessible finance.',
        jobs: 11,
        employees: '250-500',
        color: 'bg-teal-600'
    }
]

function Companies() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const [searchTerm, setSearchTerm] = useState('')
    const [selectedIndustry, setSelectedIndustry] = useState('All Industries')
    const [selectedLocation, setSelectedLocation] = useState('All Locations')

    const industries = [
        'All Industries',
        ...new Set(companies.map(company => company.industry))
    ]

    const locations = [
        'All Locations',
        ...new Set(companies.map(company => company.location))
    ]

    const filteredCompanies = useMemo(() => {
        return companies.filter(company => {
            const matchesSearch =
                company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                company.industry.toLowerCase().includes(searchTerm.toLowerCase())

            const matchesIndustry =
                selectedIndustry === 'All Industries' ||
                company.industry === selectedIndustry

            const matchesLocation =
                selectedLocation === 'All Locations' ||
                company.location === selectedLocation

            return matchesSearch && matchesIndustry && matchesLocation
        })
    }, [searchTerm, selectedIndustry, selectedLocation])

    const clearFilters = () => {
        setSearchTerm('')
        setSelectedIndustry('All Industries')
        setSelectedLocation('All Locations')
    }

    const hasFilters =
        searchTerm ||
        selectedIndustry !== 'All Industries' ||
        selectedLocation !== 'All Locations'

    return (
        <div className={`min-h-screen ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'
            }`}>

            {/* Hero Section */}
            <section className={`relative overflow-hidden ${isDark ? 'bg-gray-900' : 'bg-blue-50'
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">

                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
                        <Building2 size={16} />
                        Explore Top Employers
                    </span>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                        Discover Great
                        <span className="block text-blue-600 mt-2">
                            Companies
                        </span>
                    </h1>

                    <p className={`max-w-2xl mx-auto text-base sm:text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                        Explore companies, discover their work culture,
                        and find exciting career opportunities with
                        employers that match your goals.
                    </p>

                    <div className="flex flex-wrap justify-center gap-8 mt-10">
                        <div>
                            <h3 className="text-3xl font-bold text-blue-600">
                                {companies.length}+
                            </h3>
                            <p className="text-sm text-gray-500">
                                Featured Companies
                            </p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold text-blue-600">
                                {companies.reduce((total, company) => total + company.jobs, 0)}+
                            </h3>
                            <p className="text-sm text-gray-500">
                                Open Positions
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

                <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-2">
                        Explore Companies
                    </h2>
                    <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                        Find organizations that match your career interests.
                    </p>
                </div>

                {/* Search and Filters */}
                <div className={`p-5 rounded-2xl border mb-10 ${isDark
                        ? 'bg-gray-900 border-gray-800'
                        : 'bg-white border-gray-200 shadow-sm'
                    }`}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                        {/* Search */}
                        <div className="relative">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Search companies..."
                                className={`w-full pl-11 pr-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500 ${isDark
                                        ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500'
                                        : 'bg-gray-50 border-gray-200 text-gray-900'
                                    }`}
                            />
                        </div>

                        {/* Industry */}
                        <select
                            value={selectedIndustry}
                            onChange={e => setSelectedIndustry(e.target.value)}
                            className={`w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500 ${isDark
                                    ? 'bg-gray-800 border-gray-700 text-white'
                                    : 'bg-gray-50 border-gray-200 text-gray-900'
                                }`}
                        >
                            {industries.map(industry => (
                                <option key={industry} value={industry}>
                                    {industry}
                                </option>
                            ))}
                        </select>

                        {/* Location */}
                        <select
                            value={selectedLocation}
                            onChange={e => setSelectedLocation(e.target.value)}
                            className={`w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500 ${isDark
                                    ? 'bg-gray-800 border-gray-700 text-white'
                                    : 'bg-gray-50 border-gray-200 text-gray-900'
                                }`}
                        >
                            {locations.map(location => (
                                <option key={location} value={location}>
                                    {location}
                                </option>
                            ))}
                        </select>
                    </div>

                    {hasFilters && (
                        <div className="flex justify-end mt-4">
                            <button
                                onClick={clearFilters}
                                className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                            >
                                <X size={16} />
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>

                {/* Results */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-xl font-bold">
                            Featured Companies
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                            Showing {filteredCompanies.length} of {companies.length} companies
                        </p>
                    </div>
                </div>

                {/* Company Cards */}
                {filteredCompanies.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        {filteredCompanies.map(company => (
                            <div
                                key={company.id}
                                className={`group rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${isDark
                                        ? 'bg-gray-900 border-gray-800 hover:border-blue-500/50'
                                        : 'bg-white border-gray-200 hover:border-blue-300'
                                    }`}
                            >
                                <div className="flex items-start justify-between mb-5">
                                    <div className={`w-14 h-14 rounded-xl ${company.color} flex items-center justify-center text-white text-xl font-bold`}>
                                        {company.logo}
                                    </div>

                                    <span className="text-xs px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 font-medium">
                                        {company.industry}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold mb-2">
                                    {company.name}
                                </h3>

                                <p className={`text-sm leading-6 mb-5 min-h-[72px] ${isDark ? 'text-gray-400' : 'text-gray-600'
                                    }`}>
                                    {company.description}
                                </p>

                                <div className="space-y-3 mb-6 text-sm">
                                    <div className="flex items-center gap-2 text-gray-500">
                                        <MapPin size={16} />
                                        {company.location}
                                    </div>

                                    <div className="flex items-center gap-2 text-gray-500">
                                        <Users size={16} />
                                        {company.employees} Employees
                                    </div>

                                    <div className="flex items-center gap-2 text-gray-500">
                                        <BriefcaseBusiness size={16} />
                                        {company.jobs} Open Positions
                                    </div>
                                </div>

                                <Link
                                    to={`/companies/${company.id}`}
                                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
                                >
                                    View Company
                                    <ArrowRight size={17} />
                                </Link>
                            </div>
                        ))}

                    </div>
                ) : (
                    <div className={`text-center py-16 rounded-2xl border ${isDark
                            ? 'bg-gray-900 border-gray-800'
                            : 'bg-white border-gray-200'
                        }`}>
                        <Building2 size={45} className="mx-auto text-gray-400 mb-4" />

                        <h3 className="text-xl font-bold mb-2">
                            No Companies Found
                        </h3>

                        <p className="text-gray-500 mb-5">
                            Try changing your search or filters.
                        </p>

                        <button
                            onClick={clearFilters}
                            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}

            </section>
        </div>
    )
}

export default Companies
