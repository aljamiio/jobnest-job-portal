
import { useState } from 'react'

function AdminSettings() {
    const [settings, setSettings] = useState({
        platformName: 'JobNest',
        supportEmail: 'support@jobnest.com',
        description: 'A professional job portal platform.',
        allowRegistration: true,
        emailVerification: true,
        requireJobApproval: true,
        allowJobEditing: true,
        emailNotifications: true,
        applicationNotifications: true,
        twoFactorAuth: false,
        sessionSecurity: true,
    })

    const [saved, setSaved] = useState(false)

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target

        setSettings((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }))

        setSaved(false)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setSaved(true)
    }

    const settingGroups = [
        {
            title: 'Account Settings',
            description: 'Manage user registration and verification.',
            items: [
                {
                    name: 'allowRegistration',
                    label: 'Allow New Registrations',
                    description: 'Allow new users to create accounts.',
                },
                {
                    name: 'emailVerification',
                    label: 'Email Verification',
                    description: 'Require users to verify their email addresses.',
                },
            ],
        },
        {
            title: 'Job Management',
            description: 'Configure job posting and approval preferences.',
            items: [
                {
                    name: 'requireJobApproval',
                    label: 'Require Job Approval',
                    description: 'Admin approval is required before publishing jobs.',
                },
                {
                    name: 'allowJobEditing',
                    label: 'Allow Job Editing',
                    description: 'Allow employers to edit their posted jobs.',
                },
            ],
        },
        {
            title: 'Notification Settings',
            description: 'Manage platform notification preferences.',
            items: [
                {
                    name: 'emailNotifications',
                    label: 'Email Notifications',
                    description: 'Enable email notifications across the platform.',
                },
                {
                    name: 'applicationNotifications',
                    label: 'Application Notifications',
                    description: 'Receive notifications about new applications.',
                },
            ],
        },
        {
            title: 'Security Settings',
            description: 'Manage account security and protection.',
            items: [
                {
                    name: 'twoFactorAuth',
                    label: 'Two-Factor Authentication',
                    description: 'Enable additional account verification.',
                },
                {
                    name: 'sessionSecurity',
                    label: 'Session Security',
                    description: 'Enable additional session security checks.',
                },
            ],
        },
    ]

    return (
        <div className="space-y-8">

            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Admin Settings
                </h1>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Manage platform configuration, notifications and security.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* General Settings */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">

                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            General Settings
                        </h2>

                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Configure basic platform information.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Platform Name
                            </label>

                            <input
                                type="text"
                                name="platformName"
                                value={settings.platformName}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Support Email
                            </label>

                            <input
                                type="email"
                                name="supportEmail"
                                value={settings.supportEmail}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Platform Description
                            </label>

                            <textarea
                                name="description"
                                value={settings.description}
                                onChange={handleChange}
                                rows="3"
                                className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                            />
                        </div>

                    </div>
                </div>

                {/* Other Settings Groups */}
                {settingGroups.map((group) => (
                    <div
                        key={group.title}
                        className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
                    >
                        <div className="mb-6">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                {group.title}
                            </h2>

                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                {group.description}
                            </p>
                        </div>

                        <div className="divide-y divide-gray-100 dark:divide-gray-800">
                            {group.items.map((item) => (
                                <div
                                    key={item.name}
                                    className="flex items-center justify-between gap-5 py-5 first:pt-0 last:pb-0"
                                >
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                                            {item.label}
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                            {item.description}
                                        </p>
                                    </div>

                                    <label className="relative inline-flex shrink-0 cursor-pointer items-center">
                                        <input
                                            type="checkbox"
                                            name={item.name}
                                            checked={settings[item.name]}
                                            onChange={handleChange}
                                            className="peer sr-only"
                                        />

                                        <span className="h-6 w-11 rounded-full bg-gray-300 transition-colors peer-checked:bg-blue-600 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-500 after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5 dark:bg-gray-700" />
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                {/* Save Changes */}
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">

                    <div>
                        {saved && (
                            <p className="text-sm font-medium text-green-600 dark:text-green-400">
                                Settings saved successfully!
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 sm:w-auto"
                    >
                        Save Changes
                    </button>

                </div>

            </form>
        </div>
    )
}

export default AdminSettings
