
import { useMemo, useState } from 'react'

function ManageCompanies() {
    const [companies, setCompanies] = useState([
        {
            id: 1,
            name: 'TechNova',
            email: 'hr@technova.com',
            industry: 'Information Technology',
            location: 'Dhaka, Bangladesh',
            jobs: 8,
            status: 'Approved',
            joined: 'Nov 12, 2026',
        },
        {
            id: 2,
            name: 'PixelCraft',
            email: 'careers@pixelcraft.com',
            industry: 'Design & Creative',
            location: 'Dhaka, Bangladesh',
            jobs: 5,
            status: 'Pending',
            joined: 'Nov 18, 2026',
        },
        {
            id: 3,
            name: 'CodeBridge',
            email: 'hr@codebridge.com',
            industry: 'Software Development',
            location: 'Chittagong, Bangladesh',
            jobs: 4,
            status: 'Approved',
            joined: 'Nov 20, 2026',
        },
        {
            id: 4,
            name: 'CloudTech',
            email: 'info@cloudtech.com',
            industry: 'Cloud Computing',
            location: 'Remote',
            jobs: 3,
            status: 'Rejected',
            joined: 'Nov 22, 2026',
        },
        {
            id: 5,
            name: 'CreativeHub',
            email: 'contact@creativehub.com',
            industry: 'Media & Design',
            location: 'Dhaka, Bangladesh',
            jobs: 6,
            status: 'Pending',
            joined: 'Nov 25, 2026',
        },
        {
            id: 6,
            name: 'NextGen Solutions',
            email: 'jobs@nextgen.com',
            industry: 'Information Technology',
            location: 'Sylhet, Bangladesh',
            jobs: 7,
            status: 'Approved',
            joined: 'Nov 27, 2026',
        },
    ])

    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')

    // Company Statistics
    const totalCompanies = companies.length

    const pendingCompanies = companies.filter(
        company => company.status === 'Pending'
    ).length

    const approvedCompanies = companies.filter(
        company => company.status === 'Approved'
    ).length

    const rejectedCompanies = companies.filter(
        company => company.status === 'Rejected'
    ).length

    // Search and Filter
    const filteredCompanies = useMemo(() => {
        return companies.filter(company => {
            const matchesSearch =
                company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                company.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                company.industry.toLowerCase().includes(searchTerm.toLowerCase())

            const matchesStatus =
                statusFilter === 'All' ||
                company.status === statusFilter

            return matchesSearch && matchesStatus
        })
    }, [companies, searchTerm, statusFilter])

    // Update Company Status
    const updateCompanyStatus = (companyId, newStatus) => {
        setCompanies(prevCompanies =>
            prevCompanies.map(company =>
                company.id === companyId
                    ? { ...company, status: newStatus }
                    : company
            )
        )
    }

    // Status Badge Styling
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
                    Manage Companies
                </h1>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Review, verify and manage registered companies on JobNest.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {/* Total Companies */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Total Companies
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                        {totalCompanies}
                    </h2>

                    <p className="mt-2 text-sm text-blue-600 dark:text-blue-400">
                        Registered companies
                    </p>
                </div>

                {/* Pending Companies */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Pending Companies
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                        {pendingCompanies}
                    </h2>

                    <p className="mt-2 text-sm text-yellow-600 dark:text-yellow-400">
                        Awaiting verification
                    </p>
                </div>

                {/* Approved Companies */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Verified Companies
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                        {approvedCompanies}
                    </h2>

                    <p className="mt-2 text-sm text-green-600 dark:text-green-400">
                        Approved companies
                    </p>
                </div>

                {/* Rejected Companies */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Rejected Companies
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                        {rejectedCompanies}
                    </h2>

                    <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                        Rejected registrations
                    </p>
                </div>

            </div>

            {/* Companies Management Section */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">

                {/* Section Header */}
                <div className="border-b border-gray-200 p-5 dark:border-gray-700">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        All Companies
                    </h2>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Search, review and manage company registrations.
                    </p>
                </div>

                {/* Search and Filter */}
                <div className="flex flex-col gap-3 p-5 md:flex-row">

                    <input
                        type="text"
                        placeholder="Search by company name, email or industry..."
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

                {/* Companies Table */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-[1000px] text-left">

                        <thead className="bg-gray-50 dark:bg-gray-900">
                            <tr>
                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Company
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Industry
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Location
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Jobs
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

                            {filteredCompanies.length > 0 ? (

                                filteredCompanies.map(company => (

                                    <tr
                                        key={company.id}
                                        className="transition hover:bg-gray-50 dark:hover:bg-gray-700/40"
                                    >

                                        {/* Company Information */}
                                        <td className="px-5 py-4">
                                            <p className="font-semibold text-gray-900 dark:text-white">
                                                {company.name}
                                            </p>

                                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                                {company.email}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                                                Joined: {company.joined}
                                            </p>
                                        </td>

                                        {/* Industry */}
                                        <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                                            {company.industry}
                                        </td>

                                        {/* Location */}
                                        <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                                            {company.location}
                                        </td>

                                        {/* Jobs */}
                                        <td className="px-5 py-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            {company.jobs}
                                        </td>

                                        {/* Status */}
                                        <td className="px-5 py-4">
                                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusClass(company.status)}`}>
                                                {company.status}
                                            </span>
                                        </td>

                                        {/* Actions */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-2">

                                                {company.status !== 'Approved' && (
                                                    <button
                                                        onClick={() => updateCompanyStatus(company.id, 'Approved')}
                                                        className="rounded-lg bg-green-50 px-3 py-2 text-xs font-medium text-green-600 transition hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-900/50"
                                                    >
                                                        Approve
                                                    </button>
                                                )}

                                                {company.status !== 'Rejected' && (
                                                    <button
                                                        onClick={() => updateCompanyStatus(company.id, 'Rejected')}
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
                                        No companies found. Try changing your search or filter.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

                {/* Table Footer */}
                <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-700">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Showing {filteredCompanies.length} of {totalCompanies} companies
                    </p>
                </div>

            </div>

        </div>
    )
}

export default ManageCompanies
