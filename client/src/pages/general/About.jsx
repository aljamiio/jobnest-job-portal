
import { Link } from 'react-router-dom'

function About() {
    const features = [
        {
            icon: '🎯',
            title: 'Our Mission',
            description:
                'Our mission is to make job searching simple, accessible, and effective by connecting talented individuals with the right career opportunities.',
        },
        {
            icon: '🚀',
            title: 'Our Vision',
            description:
                'We envision a future where everyone can discover meaningful career opportunities and every company can find the right talent.',
        },
        {
            icon: '🤝',
            title: 'Our Values',
            description:
                'We believe in transparency, equal opportunities, innovation, and building meaningful connections between employers and job seekers.',
        },
    ]

    const benefits = [
        {
            icon: '🔍',
            title: 'Easy Job Search',
            description:
                'Discover relevant opportunities with simple search and filtering options.',
        },
        {
            icon: '🏢',
            title: 'Trusted Companies',
            description:
                'Explore company profiles and learn more about potential employers.',
        },
        {
            icon: '📄',
            title: 'Career Management',
            description:
                'Manage your profile, applications, and saved jobs in one place.',
        },
        {
            icon: '💼',
            title: 'Employer Solutions',
            description:
                'Help employers publish job opportunities and find suitable candidates.',
        },
    ]

    const steps = [
        ['01', 'Discover Opportunities'],
        ['02', 'Build Your Profile'],
        ['03', 'Connect With Companies'],
        ['04', 'Grow Your Career'],
    ]

    const stats = [
        ['01', 'Career-focused Platform'],
        ['02', 'Candidate Dashboard'],
        ['03', 'Employer Dashboard'],
        ['04', 'Career Resources'],
    ]

    return (
        <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-blue-50 dark:bg-gray-900">
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl dark:bg-blue-900/20" />

                <div className="relative mx-auto max-w-7xl px-6 py-24 text-center">
                    <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                        ABOUT JOBNEST
                    </span>

                    <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
                        Connecting Talent With
                        <span className="block text-blue-600 dark:text-blue-400">
                            Opportunity
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 dark:text-gray-400 md:text-lg">
                        JobNest is a modern job portal designed to connect
                        talented professionals with companies and meaningful
                        career opportunities.
                    </p>

                    <div className="mt-9 flex flex-wrap justify-center gap-4">
                        <Link
                            to="/jobs"
                            className="rounded-lg bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
                        >
                            Explore Jobs
                        </Link>

                        <Link
                            to="/companies"
                            className="rounded-lg border border-gray-300 px-8 py-3.5 font-semibold transition hover:bg-white dark:border-gray-700 dark:hover:bg-gray-800"
                        >
                            Explore Companies
                        </Link>
                    </div>
                </div>
            </section>

            {/* Who We Are */}
            <section className="mx-auto max-w-7xl px-6 py-20">
                <div className="grid items-center gap-14 md:grid-cols-2">
                    <div>
                        <span className="text-sm font-bold tracking-widest text-blue-600 dark:text-blue-400">
                            WHO WE ARE
                        </span>

                        <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                            Building Better Career Connections
                        </h2>

                        <p className="mt-6 leading-8 text-gray-600 dark:text-gray-400">
                            JobNest aims to make the recruitment process
                            easier for both job seekers and employers.
                            We provide a platform where candidates can
                            discover opportunities, manage applications,
                            and explore companies.
                        </p>

                        <p className="mt-4 leading-8 text-gray-600 dark:text-gray-400">
                            Employers can also use JobNest to publish
                            job openings, manage applicants, and connect
                            with potential employees.
                        </p>

                        <Link
                            to="/jobs"
                            className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:gap-3 dark:text-blue-400"
                        >
                            Find Your Next Opportunity
                            <span>→</span>
                        </Link>
                    </div>

                    <div className="rounded-3xl border border-gray-200 bg-gray-50 p-7 dark:border-gray-800 dark:bg-gray-900 md:p-9">
                        <div className="mb-7">
                            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                                YOUR CAREER JOURNEY
                            </span>
                            <h3 className="mt-2 text-2xl font-bold">
                                A Simpler Way Forward
                            </h3>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {steps.map(([number, title]) => (
                                <div
                                    key={number}
                                    className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-800"
                                >
                                    <h3 className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                                        {number}
                                    </h3>
                                    <p className="mt-3 text-sm font-semibold">
                                        {title}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Vision Values */}
            <section className="bg-gray-50 py-20 dark:bg-gray-900">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mb-12 text-center">
                        <span className="text-sm font-bold tracking-widest text-blue-600 dark:text-blue-400">
                            OUR FOUNDATION
                        </span>

                        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                            What Drives Us
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-gray-600 dark:text-gray-400">
                            The principles behind everything we build.
                        </p>
                    </div>

                    <div className="grid gap-7 md:grid-cols-3">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="rounded-2xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-gray-800 dark:bg-gray-950"
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl dark:bg-blue-900/30">
                                    {feature.icon}
                                </div>

                                <h3 className="mt-6 text-xl font-bold">
                                    {feature.title}
                                </h3>

                                <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Platform Highlights */}
            <section className="mx-auto max-w-7xl px-6 py-20">
                <div className="mb-12 text-center">
                    <span className="text-sm font-bold tracking-widest text-blue-600 dark:text-blue-400">
                        OUR PLATFORM
                    </span>

                    <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                        Everything in One Place
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-gray-600 dark:text-gray-400">
                        Explore the tools and features designed to support
                        your career journey.
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map(([number, title]) => (
                        <div
                            key={number}
                            className="rounded-2xl border border-gray-200 p-7 transition hover:border-blue-500 hover:shadow-lg dark:border-gray-800"
                        >
                            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                                {number}
                            </p>

                            <h3 className="mt-4 font-semibold">
                                {title}
                            </h3>
                        </div>
                    ))}
                </div>
            </section>

            {/* Why Choose JobNest */}
            <section className="bg-gray-50 py-20 dark:bg-gray-900">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mb-12 text-center">
                        <h2 className="text-3xl font-bold md:text-4xl">
                            Why Choose JobNest?
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-gray-600 dark:text-gray-400">
                            Everything you need to take the next step
                            in your career.
                        </p>
                    </div>

                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                        {benefits.map((benefit) => (
                            <div
                                key={benefit.title}
                                className="rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg dark:border-gray-800 dark:bg-gray-950"
                            >
                                <div className="text-3xl">
                                    {benefit.icon}
                                </div>

                                <h3 className="mt-5 font-bold">
                                    {benefit.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                                    {benefit.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-blue-600 px-6 py-20 text-center text-white">
                <div className="mx-auto max-w-3xl">
                    <h2 className="text-3xl font-bold md:text-4xl">
                        Ready to Take the Next Step?
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl leading-8 text-blue-100">
                        Discover new opportunities and move closer
                        to your career goals with JobNest.
                    </p>

                    <div className="mt-9 flex flex-wrap justify-center gap-4">
                        <Link
                            to="/jobs"
                            className="rounded-lg bg-white px-8 py-3.5 font-semibold text-blue-600 transition hover:-translate-y-1 hover:bg-gray-100"
                        >
                            Browse Jobs
                        </Link>

                        <Link
                            to="/register"
                            className="rounded-lg border border-white/50 px-8 py-3.5 font-semibold text-white transition hover:bg-white/10"
                        >
                            Join JobNest
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default About
