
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

    return (
        <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">

            {/* Hero Section */}
            <section className="bg-blue-50 dark:bg-gray-900">
                <div className="mx-auto max-w-7xl px-6 py-20 text-center">
                    <span className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                        About JobNest
                    </span>

                    <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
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

                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Link
                            to="/jobs"
                            className="rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
                        >
                            Explore Jobs
                        </Link>

                        <Link
                            to="/companies"
                            className="rounded-lg border border-gray-300 px-7 py-3 font-semibold transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                        >
                            Explore Companies
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="mx-auto max-w-7xl px-6 py-20">
                <div className="grid items-center gap-12 md:grid-cols-2">
                    <div>
                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                            WHO WE ARE
                        </span>

                        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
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
                            className="mt-7 inline-flex font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
                        >
                            Find Your Next Opportunity →
                        </Link>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 dark:border-gray-800 dark:bg-gray-900">
                        <div className="grid grid-cols-2 gap-5">
                            {[
                                ['01', 'Discover Opportunities'],
                                ['02', 'Build Your Profile'],
                                ['03', 'Connect With Companies'],
                                ['04', 'Grow Your Career'],
                            ].map(([number, title]) => (
                                <div
                                    key={number}
                                    className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800"
                                >
                                    <h3 className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                                        {number}
                                    </h3>
                                    <p className="mt-3 font-medium">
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
                        <h2 className="text-3xl font-bold md:text-4xl">
                            What Drives Us
                        </h2>
                        <p className="mt-4 text-gray-600 dark:text-gray-400">
                            The principles behind everything we build.
                        </p>
                    </div>

                    <div className="grid gap-7 md:grid-cols-3">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="rounded-2xl border border-gray-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-950"
                            >
                                <div className="text-4xl">
                                    {feature.icon}
                                </div>

                                <h3 className="mt-5 text-xl font-bold">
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

            {/* Why Choose Us */}
            <section className="mx-auto max-w-7xl px-6 py-20">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold md:text-4xl">
                        Why Choose JobNest?
                    </h2>

                    <p className="mt-4 text-gray-600 dark:text-gray-400">
                        Everything you need to take the next step in your career.
                    </p>
                </div>

                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                    {benefits.map((benefit) => (
                        <div
                            key={benefit.title}
                            className="rounded-xl border border-gray-200 p-6 transition hover:border-blue-500 dark:border-gray-800"
                        >
                            <div className="text-3xl">
                                {benefit.icon}
                            </div>

                            <h3 className="mt-4 font-bold">
                                {benefit.title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                                {benefit.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-blue-600 px-6 py-16 text-center text-white">
                <h2 className="text-3xl font-bold md:text-4xl">
                    Ready to Take the Next Step?
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-blue-100">
                    Discover new opportunities and move closer to
                    your career goals with JobNest.
                </p>

                <Link
                    to="/jobs"
                    className="mt-8 inline-block rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 transition hover:bg-gray-100"
                >
                    Browse Jobs
                </Link>
            </section>

        </div>
    )
}

export default About
