
import { useState } from 'react'

function ManageJobs() {
    const initialJobs = [
        {
            id: 1,
            title: 'Frontend Developer',
            category: 'Technology',
            type: 'Full-time',
            location: 'Dhaka, Bangladesh',
            salary: '30,000 - 50,000 BDT',
            applicants: 24,
            status: 'Active',
            postedDate: '2026-11-20',
        },
        {
            id: 2,
            title: 'UI/UX Designer',
            category: 'Design',
            type: 'Full-time',
            location: 'Dhaka, Bangladesh',
            salary: '25,000 - 40,000 BDT',
            applicants: 18,
            status: 'Active',
            postedDate: '2026-11-18',
        },
        {
            id: 3,
            title: 'React Developer Intern',
            category: 'Technology',
            type: 'Internship',
            location: 'Remote',
            salary: '10,000 - 15,000 BDT',
            applicants: 32,
            status: 'Closed',
            postedDate: '2026-11-10',
        },
        {
            id: 4,
            title: 'Digital Marketing Executive',
            category: 'Marketing',
            type: 'Part-time',
            location: 'Dhaka, Bangladesh',
            salary: '15,000 - 25,000 BDT',
            applicants: 12,
            status: 'Active',
            postedDate: '2026-11-15',
        },
        {
            id: 5,
            title: 'Backend Developer',
            category: 'Technology',
            type: 'Full-time',
            location: 'Hybrid',
            salary: '40,000 - 60,000 BDT',
            applicants: 0,
            status: 'Draft',
            postedDate: '2026-11-25',
        },
    ]

    const [jobs, setJobs] = useState(initialJobs)
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')
    const [editingJob, setEditingJob] = useState(null)
    const [deletingJob, setDeletingJob] = useState(null)
    const [message, setMessage] = useState('')

    const totalJobs = jobs.length
    const activeJobs = jobs.filter(
        (job) => job.status === 'Active'
    ).length
    const closedJobs = jobs.filter(
        (job) => job.status === 'Closed'
    ).length
    const totalApplicants = jobs.reduce(
        (total, job) => total + job.applicants,
        0
    )

    const filteredJobs = jobs.filter((job) => {
        const matchesSearch =
            job.title.toLowerCase().includes(search.toLowerCase()) ||
            job.category.toLowerCase().includes(search.toLowerCase())

        const matchesStatus =
            statusFilter === 'All' || job.status === statusFilter

        return matchesSearch && matchesStatus
    })

    const handleStatusChange = (id) => {
        setJobs((prev) =>
            prev.map((job) =>
                job.id === id
                    ? {
                        ...job,
                        status:
                            job.status === 'Active' ? 'Closed' : 'Active',
                    }
                    : job
            )
        )

        setMessage('Job status updated successfully!')
    }

    const handleDelete = () => {
        setJobs((prev) =>
            prev.filter((job) => job.id !== deletingJob)
        )

        setDeletingJob(null)
        setMessage('Job deleted successfully!')
    }

    const handleEditChange = (e) => {
        const { name, value } = e.target

        setEditingJob((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleEditSave = (e) => {
        e.preventDefault()

        setJobs((prev) =>
            prev.map((job) =>
                job.id === editingJob.id ? editingJob : job
            )
        )

        setEditingJob(null)
        setMessage('Job updated successfully!')
    }

    const inputClass =
        'w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white'

    const stats = [
        {
            label: 'Total Jobs',
            value: totalJobs,
            icon: '💼',
            color: 'blue',
        },
        {
            label: 'Active Jobs',
            value: activeJobs,
            icon: '🟢',
            color: 'green',
        },
        {
            label: 'Closed Jobs',
            value: closedJobs,
            icon: '🔴',
            color: 'red',
        },
        {
            label: 'Total Applicants',
            value: totalApplicants,
            icon: '👥',
            color: 'purple',
        },
    ]

    const colorClasses = {
        blue: 'bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400',
        green: 'bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400',
        red: 'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400',
        purple: 'bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400',
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Manage Jobs
                </h1>

                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    View, edit and manage all your job postings.
                </p>
            </div>

            {/* Message */}
            {message && (
                <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-300">
                    {message}

                    <button
                        type="button"
                        onClick={() => setMessage('')}
                        className="font-bold"
                    >
                        ✕
                    </button>
                </div>
            )}

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {stat.label}
                                </p>

                                <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                                    {stat.value}
                                </h2>
                            </div>

                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${colorClasses[stat.color]}`}>
                                {stat.icon}
                            </div>
                        </div>
                    </div>
                ))}

            </div>

            {/* Search and Filter */}
            <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800 md:flex-row">

                <input
                    type="text"
                    placeholder="Search jobs by title or category..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className={`${inputClass} flex-1`}
                />

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className={`${inputClass} md:w-48`}
                >
                    <option value="All">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Closed">Closed</option>
                    <option value="Draft">Draft</option>
                </select>

            </div>

            {/* Job Listings */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">

                <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-700">
                    <h2 className="font-semibold text-gray-900 dark:text-white">
                        All Job Postings ({filteredJobs.length})
                    </h2>
                </div>

                {filteredJobs.length === 0 ? (
                    <div className="p-10 text-center">
                        <p className="text-gray-500 dark:text-gray-400">
                            No jobs found.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left text-sm">

                            <thead className="bg-gray-50 text-gray-600 dark:bg-gray-900 dark:text-gray-400">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">
                                        Job Details
                                    </th>
                                    <th className="px-5 py-4 font-semibold">
                                        Applicants
                                    </th>
                                    <th className="px-5 py-4 font-semibold">
                                        Posted Date
                                    </th>
                                    <th className="px-5 py-4 font-semibold">
                                        Status
                                    </th>
                                    <th className="px-5 py-4 font-semibold">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">

                                {filteredJobs.map((job) => (
                                    <tr
                                        key={job.id}
                                        className="transition hover:bg-gray-50 dark:hover:bg-gray-700/40"
                                    >
                                        <td className="px-5 py-4">
                                            <h3 className="font-semibold text-gray-900 dark:text-white">
                                                {job.title}
                                            </h3>

                                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                                {job.category} • {job.type}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                                {job.location}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 font-medium text-gray-700 dark:text-gray-300">
                                            {job.applicants}
                                        </td>

                                        <td className="px-5 py-4 text-gray-600 dark:text-gray-400">
                                            {job.postedDate}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${job.status === 'Active'
                                                        ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400'
                                                        : job.status === 'Closed'
                                                            ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400'
                                                            : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400'
                                                    }`}
                                            >
                                                {job.status}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex flex-wrap items-center gap-2">

                                                <button
                                                    type="button"
                                                    onClick={() => setEditingJob({ ...job })}
                                                    className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-600 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-400 dark:hover:bg-blue-900"
                                                >
                                                    Edit
                                                </button>

                                                {job.status !== 'Draft' && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleStatusChange(job.id)}
                                                        className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                                                    >
                                                        {job.status === 'Active' ? 'Close' : 'Activate'}
                                                    </button>
                                                )}

                                                <button
                                                    type="button"
                                                    onClick={() => setDeletingJob(job.id)}
                                                    className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100 dark:bg-red-950 dark:text-red-400 dark:hover:bg-red-900"
                                                >
                                                    Delete
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))}

                            </tbody>
                        </table>
                    </div>
                )}

            </div>

            {/* Edit Modal */}
            {editingJob && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4">

                    <form
                        onSubmit={handleEditSave}
                        className="my-8 w-full max-w-xl space-y-4 rounded-xl bg-white p-6 shadow-xl dark:bg-gray-800"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                Edit Job
                            </h2>

                            <button
                                type="button"
                                onClick={() => setEditingJob(null)}
                                className="text-xl text-gray-500 hover:text-red-500"
                            >
                                ✕
                            </button>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Job Title
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={editingJob.title}
                                onChange={handleEditChange}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Category
                            </label>

                            <input
                                type="text"
                                name="category"
                                value={editingJob.category}
                                onChange={handleEditChange}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Location
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={editingJob.location}
                                onChange={handleEditChange}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Job Type
                            </label>

                            <select
                                name="type"
                                value={editingJob.type}
                                onChange={handleEditChange}
                                className={inputClass}
                            >
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Internship">Internship</option>
                                <option value="Contract">Contract</option>
                            </select>
                        </div>

                        <div className="flex justify-end gap-3 border-t border-gray-200 pt-5 dark:border-gray-700">
                            <button
                                type="button"
                                onClick={() => setEditingJob(null)}
                                className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 dark:border-gray-600 dark:text-gray-300"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
                            >
                                Save Changes
                            </button>
                        </div>

                    </form>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deletingJob !== null && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">

                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-gray-800">

                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-xl dark:bg-red-950">
                            🗑️
                        </div>

                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                            Delete Job?
                        </h2>

                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                            Are you sure you want to delete this job? This action cannot be undone.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setDeletingJob(null)}
                                className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 dark:border-gray-600 dark:text-gray-300"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleDelete}
                                className="rounded-lg bg-red-600 px-5 py-2 text-sm font-medium text-white hover:bg-red-700"
                            >
                                Delete
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    )
}

export default ManageJobs
