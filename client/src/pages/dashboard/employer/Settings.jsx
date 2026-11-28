
import { useState } from 'react'
import { useTheme } from '../../../context/ThemeContext'

function Settings() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const [profile, setProfile] = useState({
        name: 'John Doe',
        email: 'employer@example.com',
        phone: '+880 1XXXXXXXXX',
        company: 'TechNova',
        website: 'https://technova.com',
        location: 'Dhaka, Bangladesh',
    })

    const [notifications, setNotifications] = useState({
        applications: true,
        interviews: true,
        updates: false,
        newsletter: false,
    })

    const [password, setPassword] = useState({
        current: '',
        new: '',
        confirm: '',
    })

    const [message, setMessage] = useState('')

    const cardClass = `rounded-xl border p-6 ${isDark
            ? 'bg-gray-800 border-gray-700'
            : 'bg-white border-gray-200'
        }`

    const inputClass = `w-full rounded-lg border px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 ${isDark
            ? 'bg-gray-900 border-gray-700 text-white'
            : 'bg-white border-gray-300 text-gray-900'
        }`

    const mutedText = isDark ? 'text-gray-400' : 'text-gray-500'
    const headingText = isDark ? 'text-white' : 'text-gray-900'

    const handleProfileChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value,
        })
    }

    const handleNotificationChange = (name) => {
        setNotifications({
            ...notifications,
            [name]: !notifications[name],
        })
    }

    const handleProfileSubmit = (e) => {
        e.preventDefault()
        setMessage('Profile settings saved successfully!')
    }

    const handlePasswordSubmit = (e) => {
        e.preventDefault()

        if (!password.current || !password.new || !password.confirm) {
            setMessage('Please fill in all password fields.')
            return
        }

        if (password.new !== password.confirm) {
            setMessage('New passwords do not match.')
            return
        }

        if (password.new.length < 8) {
            setMessage('Password must contain at least 8 characters.')
            return
        }

        setMessage('Password updated successfully!')
        setPassword({ current: '', new: '', confirm: '' })
    }

    const handleNotificationSubmit = () => {
        setMessage('Notification preferences saved successfully!')
    }

    return (
        <div className="space-y-8">

            {/* Page Header */}
            <div>
                <h1 className={`text-2xl font-bold ${headingText}`}>
                    Settings
                </h1>
                <p className={`mt-2 ${mutedText}`}>
                    Manage your account, company and preferences.
                </p>
            </div>

            {message && (
                <div className={`rounded-lg border p-4 ${isDark
                        ? 'bg-blue-900/30 border-blue-800 text-blue-300'
                        : 'bg-blue-50 border-blue-200 text-blue-700'
                    }`}>
                    {message}
                    <button
                        onClick={() => setMessage('')}
                        className="float-right font-bold"
                    >
                        ×
                    </button>
                </div>
            )}

            {/* Account & Company Settings */}
            <section className={cardClass}>
                <div className="mb-6">
                    <h2 className={`text-lg font-semibold ${headingText}`}>
                        Account & Company Information
                    </h2>
                    <p className={`text-sm mt-1 ${mutedText}`}>
                        Update your personal and company details.
                    </p>
                </div>

                <form onSubmit={handleProfileSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {[
                            { label: 'Full Name', name: 'name' },
                            { label: 'Email Address', name: 'email', type: 'email' },
                            { label: 'Phone Number', name: 'phone' },
                            { label: 'Company Name', name: 'company' },
                            { label: 'Company Website', name: 'website' },
                            { label: 'Company Location', name: 'location' },
                        ].map((field) => (
                            <div key={field.name}>
                                <label className={`block text-sm font-medium mb-2 ${headingText}`}>
                                    {field.label}
                                </label>

                                <input
                                    type={field.type || 'text'}
                                    name={field.name}
                                    value={profile[field.name]}
                                    onChange={handleProfileChange}
                                    className={inputClass}
                                    required
                                />
                            </div>
                        ))}

                    </div>

                    <button
                        type="submit"
                        className="mt-6 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
                    >
                        Save Changes
                    </button>
                </form>
            </section>

            {/* Notification Settings */}
            <section className={cardClass}>
                <h2 className={`text-lg font-semibold ${headingText}`}>
                    Notification Preferences
                </h2>

                <p className={`text-sm mt-1 mb-6 ${mutedText}`}>
                    Choose which notifications you want to receive.
                </p>

                <div className="space-y-5">
                    {[
                        {
                            name: 'applications',
                            label: 'New Applications',
                            description: 'Get notified when candidates apply for jobs.',
                        },
                        {
                            name: 'interviews',
                            label: 'Interview Updates',
                            description: 'Receive updates about interview schedules.',
                        },
                        {
                            name: 'updates',
                            label: 'Platform Updates',
                            description: 'Stay informed about new platform features.',
                        },
                        {
                            name: 'newsletter',
                            label: 'Newsletter',
                            description: 'Receive news and recruitment tips.',
                        },
                    ].map((item) => (
                        <div
                            key={item.name}
                            className="flex items-center justify-between gap-4"
                        >
                            <div>
                                <h3 className={`font-medium ${headingText}`}>
                                    {item.label}
                                </h3>
                                <p className={`text-sm mt-1 ${mutedText}`}>
                                    {item.description}
                                </p>
                            </div>

                            <button
                                type="button"
                                role="switch"
                                aria-checked={notifications[item.name]}
                                onClick={() => handleNotificationChange(item.name)}
                                className={`relative w-12 h-6 rounded-full transition ${notifications[item.name]
                                        ? 'bg-blue-600'
                                        : 'bg-gray-400'
                                    }`}
                            >
                                <span
                                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition ${notifications[item.name]
                                            ? 'left-7'
                                            : 'left-1'
                                        }`}
                                />
                            </button>
                        </div>
                    ))}
                </div>

                <button
                    onClick={handleNotificationSubmit}
                    className="mt-6 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
                >
                    Save Preferences
                </button>
            </section>

            {/* Security Settings */}
            <section className={cardClass}>
                <h2 className={`text-lg font-semibold ${headingText}`}>
                    Security Settings
                </h2>

                <p className={`text-sm mt-1 mb-6 ${mutedText}`}>
                    Update your account password.
                </p>

                <form onSubmit={handlePasswordSubmit}>
                    <div className="space-y-4 max-w-xl">

                        {[
                            { label: 'Current Password', name: 'current' },
                            { label: 'New Password', name: 'new' },
                            { label: 'Confirm New Password', name: 'confirm' },
                        ].map((field) => (
                            <div key={field.name}>
                                <label className={`block text-sm font-medium mb-2 ${headingText}`}>
                                    {field.label}
                                </label>

                                <input
                                    type="password"
                                    value={password[field.name]}
                                    onChange={(e) =>
                                        setPassword({
                                            ...password,
                                            [field.name]: e.target.value,
                                        })
                                    }
                                    className={inputClass}
                                    required
                                />
                            </div>
                        ))}

                    </div>

                    <button
                        type="submit"
                        className="mt-6 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
                    >
                        Update Password
                    </button>
                </form>
            </section>

            {/* Appearance */}
            <section className={cardClass}>
                <h2 className={`text-lg font-semibold ${headingText}`}>
                    Appearance
                </h2>

                <p className={`text-sm mt-1 ${mutedText}`}>
                    Your current dashboard theme.
                </p>

                <div className="flex items-center gap-3 mt-4">
                    <span className="text-xl">
                        {isDark ? '🌙' : '☀️'}
                    </span>
                    <span className={`font-medium ${headingText}`}>
                        {isDark ? 'Dark Mode Active' : 'Light Mode Active'}
                    </span>
                </div>

                <p className={`text-sm mt-2 ${mutedText}`}>
                    Use the theme toggle in the dashboard navbar to change appearance.
                </p>
            </section>

        </div>
    )
}

export default Settings
