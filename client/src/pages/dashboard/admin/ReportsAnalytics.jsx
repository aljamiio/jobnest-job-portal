
function ReportsAnalytics() {
    const stats = [
        {
            title: 'Total Users',
            value: '2,450',
            change: '+12.5%',
            icon: '👥',
            color: 'blue',
        },
        {
            title: 'Total Jobs',
            value: '1,280',
            change: '+8.2%',
            icon: '💼',
            color: 'green',
        },
        {
            title: 'Applications',
            value: '5,680',
            change: '+18.4%',
            icon: '📄',
            color: 'purple',
        },
        {
            title: 'Companies',
            value: '340',
            change: '+6.8%',
            icon: '🏢',
            color: 'orange',
        },
    ]

    const monthlyApplications = [
        { month: 'Jan', value: 35 },
        { month: 'Feb', value: 48 },
        { month: 'Mar', value: 42 },
        { month: 'Apr', value: 65 },
        { month: 'May', value: 55 },
        { month: 'Jun', value: 78 },
        { month: 'Jul', value: 68 },
        { month: 'Aug', value: 85 },
        { month: 'Sep', value: 72 },
        { month: 'Oct', value: 92 },
        { month: 'Nov', value: 80 },
        { month: 'Dec', value: 100 },
    ]

    const jobCategories = [
        { name: 'Software Development', percentage: 85, total: 420 },
        { name: 'Design & Creative', percentage: 65, total: 280 },
        { name: 'Marketing', percentage: 50, total: 210 },
        { name: 'Business & Finance', percentage: 40, total: 160 },
        { name: 'Customer Support', percentage: 30, total: 120 },
    ]

    const activities = [
        {
            title: 'New user registered',
            description: 'A new candidate joined JobNest.',
            time: '10 minutes ago',
            icon: '👤',
        },
        {
            title: 'New job posted',
            description: 'Frontend Developer position was posted.',
            time: '35 minutes ago',
            icon: '💼',
        },
        {
            title: 'New company registered',
            description: 'A company joined the platform.',
            time: '1 hour ago',
            icon: '🏢',
        },
        {
            title: 'New application received',
            description: 'A candidate submitted a job application.',
            time: '2 hours ago',
            icon: '📄',
        },
    ]

    const statColors = {
        blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
        green: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
        purple: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
        orange: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
    }

    return (
        <div className="space-y-8">

            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Reports & Analytics
                </h1>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Monitor platform performance and analyze important statistics.
                </p>
            </div>

            {/* Overview Statistics */}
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

                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${statColors[stat.color]}`}>
                                {stat.icon}
                            </div>
                        </div>

                        <p className="mt-4 text-sm">
                            <span className="font-semibold text-green-600 dark:text-green-400">
                                {stat.change}
                            </span>
                            <span className="ml-2 text-gray-500 dark:text-gray-400">
                                vs previous month
                            </span>
                        </p>
                    </div>
                ))}
            </div>

            {/* Monthly Applications Chart */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">

                <div className="mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Monthly Applications
                    </h2>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Application growth throughout the year
                    </p>
                </div>

                <div className="flex h-64 items-end justify-between gap-2 border-b border-gray-200 px-2 dark:border-gray-700">
                    {monthlyApplications.map((item) => (
                        <div
                            key={item.month}
                            className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
                        >
                            <span className="text-xs text-gray-500 opacity-0 transition-opacity group-hover:opacity-100 dark:text-gray-400">
                                {item.value * 12}
                            </span>

                            <div
                                className="w-full max-w-10 rounded-t-md bg-blue-500 transition-all duration-300 hover:bg-blue-600"
                                style={{ height: `${item.value}%` }}
                                title={`${item.month}: ${item.value * 12} applications`}
                            />

                            <span className="mb-2 text-xs text-gray-500 dark:text-gray-400">
                                {item.month}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Category Analytics and Recent Activity */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                {/* Job Categories */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">

                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Job Category Analytics
                    </h2>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Job distribution by category
                    </p>

                    <div className="mt-7 space-y-6">
                        {jobCategories.map((category) => (
                            <div key={category.name}>
                                <div className="mb-2 flex items-center justify-between gap-3">
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        {category.name}
                                    </span>

                                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                        {category.total}
                                    </span>
                                </div>

                                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                                    <div
                                        className="h-full rounded-full bg-blue-500 transition-all duration-500"
                                        style={{ width: `${category.percentage}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">

                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Recent Platform Activity
                    </h2>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Latest activities across JobNest
                    </p>

                    <div className="mt-6 space-y-6">
                        {activities.map((activity, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-4"
                            >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-xl dark:bg-gray-800">
                                    {activity.icon}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                                        {activity.title}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                        {activity.description}
                                    </p>

                                    <p className="mt-2 text-xs text-gray-400">
                                        {activity.time}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Footer Note */}
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-5 dark:border-blue-900/40 dark:bg-blue-900/10">
                <h3 className="font-semibold text-blue-800 dark:text-blue-400">
                    Analytics Overview
                </h3>

                <p className="mt-2 text-sm text-blue-700 dark:text-blue-300">
                    These analytics provide an overview of JobNest platform
                    performance. All statistics currently use demonstration
                    data and will be connected to the backend in a future phase.
                </p>
            </div>

        </div>
    )
}

export default ReportsAnalytics
