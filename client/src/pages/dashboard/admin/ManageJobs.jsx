
import { useMemo, useState } from 'react'

function ManageJobs() {
    const [jobs, setJobs] = useState([
        {
            id: 1,
            title: 'Frontend Developer',
            company: 'TechNova',
            location: 'Dhaka, Bangladesh',
            type: 'Full-time',
            applicants: 24,
            status: 'Approved',
            posted: 'Nov 25, 2026',
        },
        {
            id: 2,
            title: 'UI/UX Designer',
            company: 'PixelCraft',
            location: 'Remote',
            type: 'Full-time',
            applicants: 18,
            status: 'Pending',
            posted: 'Nov 27, 2026',
        },
        {
            id: 3,
            title: 'React Developer Intern',
            company: 'CodeBridge',
            location: 'Dhaka, Bangladesh',
            type: 'Internship',
            applicants: 32,
            status: 'Pending',
            posted: 'Nov 28, 2026',
        },
        {
            id: 4,
            title: 'Backend Developer',
            company: 'CloudTech',
            location: 'Chittagong, Bangladesh',
            type: 'Full-time',
            applicants: 15,
            status: 'Rejected',
            posted: 'Nov 20, 2026',
        },
        {
            id: 5,
            title: 'Product Designer',
            company: 'CreativeHub',
            location: 'Remote',
            type: 'Part-time',
            applicants: 12,
            status: 'Approved',
            posted: 'Nov 22, 2026',
        },
        {
            id: 6,
            title: 'Software Engineer',
            company: 'NextGen Solutions',
            location: 'Dhaka, Bangladesh',
            type: 'Full-time',
            applicants: 41,
            status: 'Approved',
            posted: 'Nov 18, 2026',
        },
    ])

    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')

    // Job Statistics
    const totalJobs = jobs.length

    const pendingJobs = jobs.filter(
        job => job.status === 'Pending'
    ).length

    const approvedJobs = jobs.filter(
        job => job.status === 'Approved'
    ).length

    const rejectedJobs = jobs.filter(
        job => job.status === 'Rejected'
    ).length

    // Search and Filter Jobs
    const filteredJobs = useMemo(() => {
        return jobs.filter(job => {
            const matchesSearch =
                job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.company.toLowerCase().includes(searchTerm.toLowerCase())

            const matchesStatus =
                statusFilter === 'All' ||
                job.status === statusFilter

            return matchesSearch && matchesStatus
        })
    }, [jobs, searchTerm, statusFilter])

    // Update Job Status
    const updateJobStatus = (jobId, newStatus) => {
        setJobs(prevJobs =>
            prevJobs.map(job =>
                job.id === jobId
                    ? { ...job, status: newStatus }
                    : job
            )
        )
    }

    // Status Badge
    const getStatusClass = (status) => {
        const styles = {
            Approved:
                'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
            Pending:
                'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
            Rejected:
                'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
        }

        return styles[status]
    }

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Manage Jobs
                </h1>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Review, approve and manage job postings across JobNest.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {/* Total Jobs */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Total Jobs
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                        {totalJobs}
                    </h2>

                    <p className="mt-2 text-sm text-blue-600 dark:text-blue-400">
                        All job postings
                    </p>
                </div>

                {/* Pending Jobs */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Pending Jobs
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                        {pendingJobs}
                    </h2>

                    <p className="mt-2 text-sm text-yellow-600 dark:text-yellow-400">
                        Awaiting approval
                    </p>
                </div>

                {/* Approved Jobs */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Approved Jobs
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                        {approvedJobs}
                    </h2>

                    <p className="mt-2 text-sm text-green-600 dark:text-green-400">
                        Published job postings
                    </p>
                </div>

                {/* Rejected Jobs */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Rejected Jobs
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                        {rejectedJobs}
                    </h2>

                    <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                        Rejected postings
                    </p>
                </div>

            </div>

            {/* Jobs Management Table */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">

                {/* Section Header */}
                <div className="border-b border-gray-200 p-5 dark:border-gray-700">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        All Job Postings
                    </h2>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Review and manage employer job submissions.
                    </p>
                </div>

                {/* Search and Filter */}
                <div className="flex flex-col gap-3 p-5 md:flex-row">

                    <input
                        type="text"
                        placeholder="Search by job title or company..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-900 dark:text-white dark:focus:ring-blue-900 md:flex-1"
                    />

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                    >
                        <option value="All">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                </div>

                {/* Jobs Table */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-[1000px] text-left">

                        <thead className="bg-gray-50 dark:bg-gray-900">
                            <tr>
                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Job Details
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Location
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Applicants
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Posted Date
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Status
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">

                            {filteredJobs.length > 0 ? (

                                filteredJobs.map(job => (

                                    <tr
                                        key={job.id}
                                        className="transition hover:bg-gray-50 dark:hover:bg-gray-700/40"
                                    >

                                        {/* Job Details */}
                                        <td className="px-5 py-4">
                                            <p className="font-semibold text-gray-900 dark:text-white">
                                                {job.title}
                                            </p>

                                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                                {job.company}
                                            </p>

                                            <span className="mt-2 inline-block rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                                                {job.type}
                                            </span>
                                        </td>

                                        {/* Location */}
                                        <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                                            {job.location}
                                        </td>

                                        {/* Applicants */}
                                        <td className="px-5 py-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            {job.applicants}
                                        </td>

                                        {/* Posted Date */}
                                        <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                                            {job.posted}
                                        </td>

                                        {/* Status */}
                                        <td className="px-5 py-4">
                                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusClass(job.status)}`}>
                                                {job.status}
                                            </span>
                                        </td>

                                        {/* Actions */}
                                        <td className="px-5 py-4">

                                            <div className="flex items-center gap-2">

                                                {job.status !== 'Approved' && (
                                                    <button
                                                        onClick={() => updateJobStatus(job.id, 'Approved')}
                                                        className="rounded-lg bg-green-50 px-3 py-2 text-xs font-medium text-green-600 transition hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-900/50"
                                                    >
                                                        Approve
                                                    </button>
                                                )}

                                                {job.status !== 'Rejected' && (
                                                    <button
                                                        onClick={() => updateJobStatus(job.id, 'Rejected')}
                                                        className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50"
                                                    >
                                                        Reject
                                                    </button>
                                                )}

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-5 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                                    >
                                        No jobs found. Try changing your search or filter.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

                {/* Table Footer */}
                <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-700">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Showing {filteredJobs.length} of {totalJobs} jobs
                    </p>
                </div>

            </div>

        </div>
    )
}

export default ManageJobs
