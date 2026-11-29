
import { useState } from 'react'

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    })

    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))

        setSubmitted(false)
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        // Frontend demonstration only.
        // Backend integration will be added later.
        setSubmitted(true)

        setFormData({
            name: '',
            email: '',
            subject: '',
            message: '',
        })
    }

    const contactInfo = [
        {
            icon: '📧',
            title: 'Email Us',
            value: 'support@jobnest.com',
            description: 'Send us your questions anytime.',
        },
        {
            icon: '📍',
            title: 'Our Location',
            value: 'Dhaka, Bangladesh',
            description: 'We are building opportunities everywhere.',
        },
        {
            icon: '⏰',
            title: 'Working Hours',
            value: 'Sunday - Thursday',
            description: '9:00 AM - 6:00 PM',
        },
    ]

    return (
        <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">

            {/* Hero Section */}
            <section className="bg-blue-50 dark:bg-gray-900">
                <div className="mx-auto max-w-7xl px-6 py-16 text-center">

                    <span className="font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                        Contact Us
                    </span>

                    <h1 className="mt-4 text-4xl font-bold md:text-5xl">
                        Let's Start a Conversation
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600 dark:text-gray-400">
                        Have questions, suggestions, or need assistance?
                        We would love to hear from you. Get in touch with
                        the JobNest team.
                    </p>

                </div>
            </section>

            {/* Contact Information */}
            <section className="mx-auto max-w-7xl px-6 py-16">

                <div className="grid gap-6 md:grid-cols-3">

                    {contactInfo.map((info) => (
                        <div
                            key={info.title}
                            className="rounded-2xl border border-gray-200 bg-white p-7 text-center transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
                        >
                            <div className="text-4xl">
                                {info.icon}
                            </div>

                            <h3 className="mt-4 text-lg font-bold">
                                {info.title}
                            </h3>

                            <p className="mt-2 font-semibold text-blue-600 dark:text-blue-400">
                                {info.value}
                            </p>

                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                {info.description}
                            </p>
                        </div>
                    ))}

                </div>

            </section>

            {/* Contact Form */}
            <section className="mx-auto max-w-7xl px-6 pb-20">

                <div className="grid gap-12 lg:grid-cols-2">

                    {/* Left Content */}
                    <div>
                        <span className="font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                            Get In Touch
                        </span>

                        <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                            We're Here to Help You
                        </h2>

                        <p className="mt-6 leading-8 text-gray-600 dark:text-gray-400">
                            Whether you are a job seeker looking for your
                            next opportunity or an employer searching for
                            talented professionals, JobNest is here to help.
                        </p>

                        <p className="mt-4 leading-8 text-gray-600 dark:text-gray-400">
                            Send us a message using the contact form.
                            Our team will be happy to assist you with
                            your questions and feedback.
                        </p>

                        <div className="mt-8 rounded-2xl bg-blue-50 p-7 dark:bg-gray-900">
                            <h3 className="text-xl font-bold">
                                Why Contact JobNest?
                            </h3>

                            <ul className="mt-5 space-y-4 text-gray-600 dark:text-gray-400">
                                <li>✓ Get help with your account</li>
                                <li>✓ Ask questions about job applications</li>
                                <li>✓ Discuss employer services</li>
                                <li>✓ Share suggestions and feedback</li>
                            </ul>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm dark:border-gray-800 dark:bg-gray-900 md:p-9">

                        <h2 className="text-2xl font-bold">
                            Send Us a Message
                        </h2>

                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                            Fill out the form below to get in touch.
                        </p>

                        {submitted && (
                            <div
                                role="status"
                                className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-900 dark:bg-green-950 dark:text-green-400"
                            >
                                Your message has been submitted successfully!
                                This is a frontend demo; messages are not
                                being sent to a server yet.
                            </div>
                        )}

                        <form
                            onSubmit={handleSubmit}
                            className="mt-7 space-y-5"
                        >

                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-semibold"
                                >
                                    Full Name
                                </label>

                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-700 dark:bg-gray-800 dark:focus:ring-blue-900"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-semibold"
                                >
                                    Email Address
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-700 dark:bg-gray-800 dark:focus:ring-blue-900"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="subject"
                                    className="mb-2 block text-sm font-semibold"
                                >
                                    Subject
                                </label>

                                <input
                                    id="subject"
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Enter message subject"
                                    required
                                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-700 dark:bg-gray-800 dark:focus:ring-blue-900"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="mb-2 block text-sm font-semibold"
                                >
                                    Your Message
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    rows="5"
                                    required
                                    className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-700 dark:bg-gray-800 dark:focus:ring-blue-900"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                            >
                                Send Message →
                            </button>

                        </form>

                    </div>

                </div>

            </section>

        </div>
    )
}

export default Contact
