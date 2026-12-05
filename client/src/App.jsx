
import { Routes, Route, Navigate } from 'react-router-dom'

// Main Pages
import Home from './pages/Home'
import Jobs from './pages/jobs/Jobs'
import JobDetails from './pages/jobs/JobDetails'

// Company Pages
import Companies from './pages/companies/Companies'

// Authentication Pages
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'

// Candidate Dashboard Pages
import CandidateDashboard from './pages/dashboard/candidate/CandidateDashboard'
import MyProfile from './pages/dashboard/candidate/MyProfile'
import MyApplications from './pages/dashboard/candidate/MyApplications'
import AppliedJobs from './pages/dashboard/candidate/AppliedJobs'
import SavedJobs from './pages/dashboard/candidate/SavedJobs'
import Notifications from './pages/dashboard/candidate/Notifications'

// Employer Dashboard Pages
import EmployerDashboard from './pages/dashboard/employer/EmployerDashboard'
import CompanyProfile from './pages/dashboard/employer/CompanyProfile'
import PostJob from './pages/dashboard/employer/PostJob'
import ManageJobs from './pages/dashboard/employer/ManageJobs'
import Applicants from './pages/dashboard/employer/Applicants'
import Settings from './pages/dashboard/employer/Settings'

// Admin Dashboard Pages
import AdminDashboard from './pages/dashboard/admin/AdminDashboard'
import AdminSettings from './pages/dashboard/admin/AdminSettings'
import ManageUsers from './pages/dashboard/admin/ManageUsers'
import AdminManageJobs from './pages/dashboard/admin/ManageJobs'
import ManageCompanies from './pages/dashboard/admin/ManageCompanies'
import ManageApplications from './pages/dashboard/admin/ManageApplications'
import ReportsAnalytics from './pages/dashboard/admin/ReportsAnalytics'

// Layouts
import MainLayout from './layouts/MainLayout'
import CandidateLayout from './layouts/CandidateLayout'
import EmployerLayout from './layouts/EmployerLayout'
import AdminLayout from './layouts/AdminLayout'

// Route Protection
import ProtectedRoute from './routes/ProtectedRoute'

// General Pages
import About from './pages/general/About'
import Contact from './pages/general/Contact'
import CareerResources from './pages/general/CareerResources'
import FAQ from './pages/general/FAQ'
import NotFound from './pages/NotFound'

function App() {
    return (
        <Routes>
            {/* Main Website Routes - Public */}
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/jobs" element={<Jobs />} />
                <Route path="/jobs/:id" element={<JobDetails />} />

                {/* Company Routes */}
                <Route path="/companies" element={<Companies />} />

                {/* General Routes */}
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route
                    path="/career-resources"
                    element={<CareerResources />}
                />
                <Route path="/faq" element={<FAQ />} />
            </Route>

            {/* Authentication Routes - Public */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Candidate Dashboard - Candidate Only */}
            <Route element={<ProtectedRoute allowedRoles={['candidate']} />}>
                <Route path="/candidate" element={<CandidateLayout />}>
                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />
                    <Route
                        path="dashboard"
                        element={<CandidateDashboard />}
                    />
                    <Route path="profile" element={<MyProfile />} />
                    <Route
                        path="applications"
                        element={<MyApplications />}
                    />
                    <Route path="applied-jobs" element={<AppliedJobs />} />
                    <Route path="saved-jobs" element={<SavedJobs />} />
                    <Route
                        path="notifications"
                        element={<Notifications />}
                    />
                </Route>
            </Route>

            {/* Employer Dashboard - Employer Only */}
            <Route element={<ProtectedRoute allowedRoles={['employer']} />}>
                <Route path="/employer" element={<EmployerLayout />}>
                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />
                    <Route
                        path="dashboard"
                        element={<EmployerDashboard />}
                    />
                    <Route
                        path="company-profile"
                        element={<CompanyProfile />}
                    />
                    <Route path="post-job" element={<PostJob />} />
                    <Route path="manage-jobs" element={<ManageJobs />} />
                    <Route path="applicants" element={<Applicants />} />
                    <Route path="settings" element={<Settings />} />
                </Route>
            </Route>

            {/* Admin Dashboard - Admin Only */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route path="/admin" element={<AdminLayout />}>
                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="users" element={<ManageUsers />} />
                    <Route path="jobs" element={<AdminManageJobs />} />
                    <Route path="companies" element={<ManageCompanies />} />
                    <Route
                        path="applications"
                        element={<ManageApplications />}
                    />
                    <Route path="reports" element={<ReportsAnalytics />} />
                    <Route path="settings" element={<AdminSettings />} />
                </Route>
            </Route>

            {/* Not Found Route */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default App
