
import { useState } from 'react'

function ManageApplications() {
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')

    const [applications, setApplications] = useState([
        {
            id: 1,
            candidate: 'John Smith',
            email: 'john@example.com',
            job: 'Frontend Developer',
            company: 'TechNova',
            date: '2026-11-20',
            status: 'Pending',
        },
        {
            id: 2,
            candidate: 'Sarah Johnson',
            email: 'sarah@example.com',
            job: 'UI/UX Designer',
            company: 'PixelCraft',
            date: '2026-11-21',
            status: 'Shortlisted',
        },
        {
            id: 3,
            candidate: 'Michael Brown',
            email: 'michael@example.com',
            job: 'Backend Developer',
            company: 'CodeBridge',
            date: '2026-11-22',
            status: 'Rejected',
        },
        {
            id: 4,
            candidate: 'Emily Davis',
            email: 'emily@example.com',
            job: 'React Developer',
            company: 'TechNova',
            date: '2026-11-23',
            status: 'Pending',
        },
        {
            id: 5,
            candidate: 'David Wilson',
            email: 'david@example.com',
            job: 'Software Engineer',
            company: 'WebSolutions',
            date: '2026-11-24',
            status: 'Shortlisted',
        },
    ])

    const updateStatus = (id, newStatus) => {
        setApplications((prev) =>
            prev.map((application) =>
                application.id === id
                    ? { ...application, status: newStatus }
                    : application
            )
        )
    }

    const filteredApplications = applications.filter((application) => {
        const matchesSearch =
            application.candidate.toLowerCase().includes(searchTerm.toLowerCase()) ||
            application.job.toLowerCase().includes(searchTerm.toLowerCase()) ||
            application.company.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesStatus =
            statusFilter === 'All' ||
            application.status === statusFilter

        return matchesSearch && matchesStatus
    })

    const stats = [
        {
            title: 'Total Applications',
            value: applications.length,
            icon: '📄',
            color: 'blue',
        },
        {
            title: 'Pending',
            value: applications.filter((a) => a.status === 'Pending').length,
            icon: '⏳',
            color: 'yellow',
        },
        {
            title: 'Shortlisted',
            value: applications.filter((a) => a.status === 'Shortlisted').length,
            icon: '✅',
            color: 'green',
        },
        {
            title: 'Rejected',
            value: applications.filter((a) => a.status === 'Rejected').length,
            icon: '❌',
            color: 'red',
        },
    ]

    const statusStyles = {
        Pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
        Shortlisted: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
        Rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    }

    return (
        <div className="space-y-8">

            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Manage Applications
                </h1>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Monitor and manage job applications across the platform.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <div
                        key={stat.title}
                        className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {stat.title}
                                </p>
                                <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                                    {stat.value}
                                </h2>
                            </div>

                            <span className="text-3xl">
                                {stat.icon}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Applications Section */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">

                <div className="border-b border-gray-200 p-5 dark:border-gray-800">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        All Applications
                    </h2>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Review applications and update their status.
                    </p>

                    {/* Search and Filter */}
                    <div className="mt-5 flex flex-col gap-4 sm:flex-row">
                        <input
                            type="text"
                            placeholder="Search candidate, job or company..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white sm:flex-1"
                        />

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                        >
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>
                </div>

                {/* Applications Table */}
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
                        <thead className="bg-gray-50 dark:bg-gray-800/70">
                            <tr>
                                {[
                                    'Candidate',
                                    'Job Position',
                                    'Company',
                                    'Applied Date',
                                    'Status',
                                    'Update Status',
                                ].map((heading) => (
                                    <th
                                        key={heading}
                                        className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400"
                                    >
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                            {filteredApplications.length > 0 ? (
                                filteredApplications.map((application) => (
                                    <tr
                                        key={application.id}
                                        className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="font-medium text-gray-900 dark:text-white">
                                                {application.candidate}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                                {application.email}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                                            {application.job}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                                            {application.company}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-gray-500 dark:text-gray-400">
                                            {application.date}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[application.status]}`}
                                            >
                                                {application.status}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <select
                                                value={application.status}
                                                onChange={(e) =>
                                                    updateStatus(
                                                        application.id,
                                                        e.target.value
                                                    )
                                                }
                                                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-700 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="Shortlisted">Shortlisted</option>
                                                <option value="Rejected">Rejected</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-5 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                                    >
                                        No applications found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Table Footer */}
                <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-800">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Showing {filteredApplications.length} of {applications.length} applications
                    </p>
                </div>

            </div>
        </div>
    )
}

export default ManageApplications
