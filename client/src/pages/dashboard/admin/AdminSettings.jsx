
import { useState } from 'react'

function AdminSettings() {
    const defaultSettings = {
        platformName: 'JobNest',
        supportEmail: 'support@jobnest.com',
        platformUrl: 'https://jobnest.com',
        timezone: 'Asia/Dhaka',
        emailNotifications: true,
        newUserAlerts: true,
        jobApprovalAlerts: true,
        applicationAlerts: false,
        twoFactorAuth: false,
        maintenanceMode: false,
    }

    const [settings, setSettings] = useState(() => {
        const savedSettings = localStorage.getItem('jobnestAdminSettings')

        return savedSettings
            ? { ...defaultSettings, ...JSON.parse(savedSettings) }
            : defaultSettings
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

    const handleSave = (e) => {
        e.preventDefault()

        localStorage.setItem(
            'jobnestAdminSettings',
            JSON.stringify(settings)
        )

        setSaved(true)
    }

    const handleReset = () => {
        setSettings(defaultSettings)
        localStorage.removeItem('jobnestAdminSettings')
        setSaved(false)
    }

    const Toggle = ({ name, title, description }) => (
        <label className="flex items-center justify-between gap-4 py-4 border-b border-gray-200 dark:border-gray-700 last:border-0 cursor-pointer">
            <div>
                <p className="font-medium text-gray-800 dark:text-white">
                    {title}
                </p>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {description}
                </p>
            </div>

            <input
                type="checkbox"
                name={name}
                checked={settings[name]}
                onChange={handleChange}
                className="sr-only peer"
            />

            <div className="relative w-11 h-6 bg-gray-300 dark:bg-gray-600 rounded-full peer-checked:bg-blue-600 transition-colors shrink-0 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-transform peer-checked:after:translate-x-5" />
        </label>
    )

    const sectionClass =
        'bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 sm:p-6'

    const inputClass =
        'w-full mt-2 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition'

    return (
        <div className="w-full min-w-0 space-y-6">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Admin Settings
                    </h1>

                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Manage your platform settings and preferences.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={handleReset}
                        className="px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                    >
                        Reset
                    </button>

                    <button
                        type="submit"
                        form="admin-settings-form"
                        className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
                    >
                        Save Changes
                    </button>
                </div>
            </div>

            {/* Success Message */}
            {saved && (
                <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400">
                    Settings saved successfully!
                </div>
            )}

            <form
                id="admin-settings-form"
                onSubmit={handleSave}
                className="space-y-6"
            >

                {/* General Settings */}
                <section className={sectionClass}>
                    <div className="mb-5">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            General Settings
                        </h2>

                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Configure your platform's basic information.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Platform Name
                            </label>

                            <input
                                type="text"
                                name="platformName"
                                value={settings.platformName}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Support Email
                            </label>

                            <input
                                type="email"
                                name="supportEmail"
                                value={settings.supportEmail}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Platform URL
                            </label>

                            <input
                                type="url"
                                name="platformUrl"
                                value={settings.platformUrl}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Timezone
                            </label>

                            <select
                                name="timezone"
                                value={settings.timezone}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="Asia/Dhaka">Asia/Dhaka</option>
                                <option value="Asia/Kolkata">Asia/Kolkata</option>
                                <option value="Asia/Dubai">Asia/Dubai</option>
                                <option value="Europe/London">Europe/London</option>
                                <option value="America/New_York">America/New_York</option>
                            </select>
                        </div>
                    </div>
                </section>

                {/* Notification Settings */}
                <section className={sectionClass}>
                    <div className="mb-2">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Notification Preferences
                        </h2>

                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Control which platform notifications you receive.
                        </p>
                    </div>

                    <Toggle
                        name="emailNotifications"
                        title="Email Notifications"
                        description="Receive important platform updates through email."
                    />

                    <Toggle
                        name="newUserAlerts"
                        title="New User Alerts"
                        description="Get notified whenever a new user registers."
                    />

                    <Toggle
                        name="jobApprovalAlerts"
                        title="Job Approval Alerts"
                        description="Receive alerts when employers submit jobs for approval."
                    />

                    <Toggle
                        name="applicationAlerts"
                        title="Application Alerts"
                        description="Receive notifications about new job applications."
                    />
                </section>

                {/* Security Settings */}
                <section className={sectionClass}>
                    <div className="mb-2">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Security Settings
                        </h2>

                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Manage your platform's security preferences.
                        </p>
                    </div>

                    <Toggle
                        name="twoFactorAuth"
                        title="Two-Factor Authentication"
                        description="Enable an additional security verification step for admin accounts."
                    />

                    <Toggle
                        name="maintenanceMode"
                        title="Maintenance Mode"
                        description="Enable maintenance mode to temporarily restrict platform access."
                    />
                </section>

                {/* Account Information */}
                <section className={sectionClass}>
                    <div className="mb-5">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Account Information
                        </h2>

                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Review your administrator account settings.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Account Role
                            </label>

                            <input
                                type="text"
                                value="Administrator"
                                readOnly
                                className={`${inputClass} opacity-70 cursor-not-allowed`}
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Account Status
                            </label>

                            <input
                                type="text"
                                value="Active"
                                readOnly
                                className={`${inputClass} opacity-70 cursor-not-allowed`}
                            />
                        </div>
                    </div>
                </section>

                {/* Bottom Save Button */}
                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
                    >
                        Save Changes
                    </button>
                </div>

            </form>
        </div>
    )
}

export default AdminSettings
