
import { useMemo, useState } from 'react'

const initialApplicants = [
    {
        id: 1,
        name: 'Rahim Ahmed',
        email: 'rahim@example.com',
        phone: '+880 1712-345678',
        jobTitle: 'Frontend Developer',
        experience: '2 Years',
        appliedDate: 'Nov 25, 2026',
        status: 'Pending',
        location: 'Dhaka, Bangladesh',
        skills: ['React', 'JavaScript', 'Tailwind CSS'],
        coverLetter:
            'I am a passionate frontend developer with experience in building responsive web applications using React and modern JavaScript.',
    },
    {
        id: 2,
        name: 'Nusrat Jahan',
        email: 'nusrat@example.com',
        phone: '+880 1812-456789',
        jobTitle: 'UI/UX Designer',
        experience: '3 Years',
        appliedDate: 'Nov 24, 2026',
        status: 'Shortlisted',
        location: 'Chattogram, Bangladesh',
        skills: ['Figma', 'Adobe XD', 'Prototyping'],
        coverLetter:
            'I enjoy creating user-friendly digital experiences and have worked on multiple web and mobile design projects.',
    },
    {
        id: 3,
        name: 'Tanvir Hasan',
        email: 'tanvir@example.com',
        phone: '+880 1912-567890',
        jobTitle: 'React Developer',
        experience: '1 Year',
        appliedDate: 'Nov 23, 2026',
        status: 'Pending',
        location: 'Sylhet, Bangladesh',
        skills: ['React', 'Node.js', 'MongoDB'],
        coverLetter:
            'I am looking for an opportunity to contribute my React development skills to a collaborative engineering team.',
    },
    {
        id: 4,
        name: 'Sadia Islam',
        email: 'sadia@example.com',
        phone: '+880 1612-678901',
        jobTitle: 'Frontend Developer',
        experience: '4 Years',
        appliedDate: 'Nov 22, 2026',
        status: 'Hired',
        location: 'Dhaka, Bangladesh',
        skills: ['React', 'TypeScript', 'Next.js'],
        coverLetter:
            'I have four years of experience developing scalable frontend applications and collaborating with cross-functional teams.',
    },
    {
        id: 5,
        name: 'Fahim Chowdhury',
        email: 'fahim@example.com',
        phone: '+880 1512-789012',
        jobTitle: 'UI/UX Designer',
        experience: '2 Years',
        appliedDate: 'Nov 21, 2026',
        status: 'Rejected',
        location: 'Rajshahi, Bangladesh',
        skills: ['Figma', 'Wireframing', 'UI Design'],
        coverLetter:
            'I am a creative designer focused on accessible and visually consistent user interfaces.',
    },
]

const statusStyles = {
    Pending:
        'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400',
    Shortlisted:
        'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400',
    Rejected:
        'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400',
    Hired:
        'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400',
}

function Applicants() {
    const [applicants, setApplicants] = useState(initialApplicants)
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')
    const [selectedApplicant, setSelectedApplicant] = useState(null)
    const [message, setMessage] = useState('')

    const stats = [
        {
            label: 'Total Applicants',
            value: applicants.length,
            icon: '👥',
            color: 'text-blue-600 dark:text-blue-400',
        },
        {
            label: 'Pending',
            value: applicants.filter((a) => a.status === 'Pending').length,
            icon: '⏳',
            color: 'text-yellow-600 dark:text-yellow-400',
        },
        {
            label: 'Shortlisted',
            value: applicants.filter((a) => a.status === 'Shortlisted').length,
            icon: '⭐',
            color: 'text-indigo-600 dark:text-indigo-400',
        },
        {
            label: 'Hired',
            value: applicants.filter((a) => a.status === 'Hired').length,
            icon: '🎉',
            color: 'text-green-600 dark:text-green-400',
        },
    ]

    const filteredApplicants = useMemo(() => {
        return applicants.filter((applicant) => {
            const searchMatch =
                applicant.name.toLowerCase().includes(search.toLowerCase()) ||
                applicant.email.toLowerCase().includes(search.toLowerCase()) ||
                applicant.jobTitle.toLowerCase().includes(search.toLowerCase())

            const statusMatch =
                statusFilter === 'All' || applicant.status === statusFilter

            return searchMatch && statusMatch
        })
    }, [applicants, search, statusFilter])

    const updateStatus = (id, newStatus) => {
        setApplicants((previous) =>
            previous.map((applicant) =>
                applicant.id === id
                    ? { ...applicant, status: newStatus }
                    : applicant
            )
        )

        setSelectedApplicant((previous) =>
            previous?.id === id
                ? { ...previous, status: newStatus }
                : previous
        )

        setMessage(`Applicant status updated to ${newStatus}.`)

        setTimeout(() => {
            setMessage('')
        }, 2500)
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Applicants Management
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Review applications and manage your candidates.
                </p>
            </div>

            {/* Success Message */}
            {message && (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-400">
                    {message}
                </div>
            )}

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {stat.label}
                            </p>
                            <span className="text-xl">{stat.icon}</span>
                        </div>

                        <p className={`mt-3 text-2xl font-bold ${stat.color}`}>
                            {stat.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Applicants Table */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-800 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                            All Applicants
                        </h3>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            {filteredApplicants.length} applicants found
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <input
                            type="text"
                            placeholder="Search applicants..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white sm:w-64"
                        />

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                        >
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Rejected">Rejected</option>
                            <option value="Hired">Hired</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500 dark:bg-gray-800/70 dark:text-gray-400">
                            <tr>
                                <th className="px-5 py-4 font-semibold">Applicant</th>
                                <th className="px-5 py-4 font-semibold">Applied For</th>
                                <th className="px-5 py-4 font-semibold">Experience</th>
                                <th className="px-5 py-4 font-semibold">Applied Date</th>
                                <th className="px-5 py-4 font-semibold">Status</th>
                                <th className="px-5 py-4 text-right font-semibold">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                            {filteredApplicants.map((applicant) => (
                                <tr
                                    key={applicant.id}
                                    className="transition hover:bg-gray-50 dark:hover:bg-gray-800/40"
                                >
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                                                {applicant.name.charAt(0)}
                                            </div>

                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-white">
                                                    {applicant.name}
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    {applicant.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                                        {applicant.jobTitle}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                                        {applicant.experience}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-400">
                                        {applicant.appliedDate}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[applicant.status]}`}
                                        >
                                            {applicant.status}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4 text-right">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedApplicant(applicant)}
                                            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredApplicants.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-5 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                                    >
                                        No applicants found. Try changing your search or filter.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Applicant Details Modal */}
            {selectedApplicant && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                    onClick={() => setSelectedApplicant(null)}
                >
                    <div
                        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-900"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                                    {selectedApplicant.name.charAt(0)}
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                        {selectedApplicant.name}
                                    </h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {selectedApplicant.jobTitle}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedApplicant(null)}
                                className="rounded-lg px-3 py-1 text-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                                aria-label="Close details"
                            >
                                ×
                            </button>
                        </div>

                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                    {selectedApplicant.email}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                    {selectedApplicant.phone}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Location</p>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                    {selectedApplicant.location}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Experience</p>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                    {selectedApplicant.experience}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Applied Date</p>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                    {selectedApplicant.appliedDate}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Current Status</p>
                                <span
                                    className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-medium ${statusStyles[selectedApplicant.status]}`}
                                >
                                    {selectedApplicant.status}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                                Skills
                            </h4>

                            <div className="mt-3 flex flex-wrap gap-2">
                                {selectedApplicant.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6">
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                                Cover Letter
                            </h4>
                            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                                {selectedApplicant.coverLetter}
                            </p>
                        </div>

                        <div className="mt-6 rounded-lg border border-dashed border-gray-300 p-4 dark:border-gray-700">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                                Resume / CV
                            </p>
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                No CV file uploaded in this demo. Resume upload and download will be connected with the backend later.
                            </p>
                        </div>

                        <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-gray-200 pt-5 dark:border-gray-800">
                            <button
                                type="button"
                                onClick={() => updateStatus(selectedApplicant.id, 'Rejected')}
                                className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-900/20"
                            >
                                Reject
                            </button>

                            <button
                                type="button"
                                onClick={() => updateStatus(selectedApplicant.id, 'Shortlisted')}
                                className="rounded-lg border border-blue-200 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:border-blue-900 dark:hover:bg-blue-900/20"
                            >
                                Shortlist
                            </button>

                            <button
                                type="button"
                                onClick={() => updateStatus(selectedApplicant.id, 'Hired')}
                                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
                            >
                                Hire Candidate
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Applicants
