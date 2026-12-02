
function AdminDashboard() {

    const stats = [
        {
            title: 'Total Users',
            value: '1,250',
            icon: '👥',
            color: 'blue',
        },
        {
            title: 'Total Jobs',
            value: '486',
            icon: '💼',
            color: 'green',
        },
        {
            title: 'Companies',
            value: '128',
            icon: '🏢',
            color: 'purple',
        },
        {
            title: 'Applications',
            value: '3,240',
            icon: '📄',
            color: 'orange',
        },
    ]

    const activities = [
        {
            title: 'New candidate registered',
            description: 'A new candidate joined JobNest.',
            time: '10 minutes ago',
        },
        {
            title: 'New job posted',
            description: 'A new job is waiting for approval.',
            time: '30 minutes ago',
        },
        {
            title: 'Company registered',
            description: 'A new company joined the platform.',
            time: '1 hour ago',
        },
        {
            title: 'New application received',
            description: 'A candidate submitted a job application.',
            time: '2 hours ago',
        },
    ]

    const colorClasses = {
        blue: 'bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400',
        green: 'bg-green-100 dark:bg-green-950 text-green-600 dark:text-green-400',
        purple: 'bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400',
        orange: 'bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400',
    }

    return (
        <div className="space-y-8">

            {/* Page Heading */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Dashboard Overview
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    Welcome to your JobNest administration panel.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                {stats.map((stat) => (
                    <div
                        key={stat.title}
                        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm"
                    >
                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {stat.title}
                                </p>

                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                                    {stat.value}
                                </h3>
                            </div>

                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${colorClasses[stat.color]}`}>
                                {stat.icon}
                            </div>

                        </div>
                    </div>
                ))}

            </div>

            {/* Dashboard Content */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Recent Activities */}
                <div className="xl:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">

                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                        Recent Activities
                    </h3>

                    <div className="space-y-6">

                        {activities.map((activity, index) => (
                            <div
                                key={index}
                                className="flex gap-4 items-start"
                            >
                                <div className="w-10 h-10 shrink-0 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 flex items-center justify-center">
                                    ✓
                                </div>

                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                                        {activity.title}
                                    </h4>

                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        {activity.description}
                                    </p>

                                    <p className="text-xs text-gray-400 mt-2">
                                        {activity.time}
                                    </p>
                                </div>
                            </div>
                        ))}

                    </div>

                </div>

                {/* Quick Summary */}
                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">

                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                        Platform Summary
                    </h3>

                    <div className="space-y-5">

                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-600 dark:text-gray-400">
                                    Active Users
                                </span>
                                <span className="font-semibold text-gray-900 dark:text-white">
                                    850
                                </span>
                            </div>

                            <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full">
                                <div className="w-[68%] h-2 bg-blue-600 rounded-full"></div>
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-600 dark:text-gray-400">
                                    Approved Jobs
                                </span>
                                <span className="font-semibold text-gray-900 dark:text-white">
                                    320
                                </span>
                            </div>

                            <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full">
                                <div className="w-[75%] h-2 bg-green-500 rounded-full"></div>
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-600 dark:text-gray-400">
                                    Pending Jobs
                                </span>
                                <span className="font-semibold text-gray-900 dark:text-white">
                                    45
                                </span>
                            </div>

                            <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full">
                                <div className="w-[30%] h-2 bg-orange-500 rounded-full"></div>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default AdminDashboard
