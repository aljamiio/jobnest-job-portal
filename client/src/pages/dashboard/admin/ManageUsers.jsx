
import { useState } from 'react'

function ManageUsers() {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedRole, setSelectedRole] = useState('All')
    const [selectedStatus, setSelectedStatus] = useState('All')

    const [users] = useState([
        {
            id: 1,
            name: 'John Smith',
            email: 'john@example.com',
            role: 'Candidate',
            status: 'Active',
        },
        {
            id: 2,
            name: 'Sarah Johnson',
            email: 'sarah@example.com',
            role: 'Employer',
            status: 'Active',
        },
        {
            id: 3,
            name: 'Michael Brown',
            email: 'michael@example.com',
            role: 'Candidate',
            status: 'Inactive',
        },
        {
            id: 4,
            name: 'Emily Davis',
            email: 'emily@example.com',
            role: 'Employer',
            status: 'Active',
        },
        {
            id: 5,
            name: 'David Wilson',
            email: 'david@example.com',
            role: 'Candidate',
            status: 'Active',
        },
    ])

    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesRole =
            selectedRole === 'All' || user.role === selectedRole

        const matchesStatus =
            selectedStatus === 'All' || user.status === selectedStatus

        return matchesSearch && matchesRole && matchesStatus
    })

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Manage Users
                </h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Manage and monitor all registered users.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

                <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Total Users
                    </p>
                    <h3 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                        {users.length}
                    </h3>
                </div>

                <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Candidates
                    </p>
                    <h3 className="mt-2 text-3xl font-bold text-blue-600">
                        {users.filter(user => user.role === 'Candidate').length}
                    </h3>
                </div>

                <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Employers
                    </p>
                    <h3 className="mt-2 text-3xl font-bold text-purple-600">
                        {users.filter(user => user.role === 'Employer').length}
                    </h3>
                </div>

            </div>

            {/* Search and Filters */}
            <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                    <input
                        type="text"
                        placeholder="Search name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                    />

                    <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                    >
                        <option value="All">All Roles</option>
                        <option value="Candidate">Candidate</option>
                        <option value="Employer">Employer</option>
                    </select>

                    <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                    >
                        <option value="All">All Statuses</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                </div>
            </div>

            {/* Users Table */}
            <div className="overflow-hidden rounded-xl bg-white shadow-sm dark:bg-gray-900">

                <div className="border-b border-gray-200 p-5 dark:border-gray-800">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                        Registered Users ({filteredUsers.length})
                    </h3>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">

                        <thead className="bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                            <tr>
                                <th className="px-6 py-4">Name</th>
                                <th className="px-6 py-4">Email</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map((user) => (
                                    <tr key={user.id}>
                                        <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
                                            {user.name}
                                        </td>

                                        <td className="whitespace-nowrap px-6 py-4 text-gray-500 dark:text-gray-400">
                                            {user.email}
                                        </td>

                                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                                            {user.role}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${user.status === 'Active'
                                                    ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400'
                                                    : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400'
                                                }`}>
                                                {user.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-10 text-center text-gray-500 dark:text-gray-400">
                                        No users found.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>
            </div>

        </div>
    )
}

export default ManageUsers
