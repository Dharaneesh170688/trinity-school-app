import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SchoolProvider } from './context/SchoolContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import Login from './pages/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import StudentManagement from './pages/admin/StudentManagement';
import StaffManagement from './pages/admin/StaffManagement';
import FeesManagement from './pages/admin/FeesManagement';
import AttendanceMarking from './pages/staff/AttendanceMarking';
import MarksEntry from './pages/staff/MarksEntry';
import StaffDashboard from './pages/staff/StaffDashboard';
import ParentDashboard from './pages/parent/ParentDashboard';
import ParentMarks from './pages/parent/ParentMarks';
import ParentFees from './pages/parent/ParentFees';
import BusTracking from './pages/parent/BusTracking';
import AcademicOverview from './pages/admin/AcademicOverview';
import WorkProgressPage from './pages/staff/WorkProgress';
import ProgressReport from './pages/parent/ProgressReport';

function App() {
  return (
    <AuthProvider>
      <SchoolProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<AdminDashboard />} />
              <Route path="students" element={<StudentManagement />} />
              <Route path="staff" element={<StaffManagement />} />
              <Route path="fees" element={<FeesManagement />} />
              <Route path="academic" element={<AcademicOverview />} />
            </Route>

            {/* Staff Routes */}
            <Route path="/staff" element={
              <ProtectedRoute allowedRoles={['staff']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<StaffDashboard />} />
              <Route path="attendance" element={<AttendanceMarking />} />
              <Route path="marks" element={<MarksEntry />} />
              <Route path="progress" element={<WorkProgressPage />} />
            </Route>

            {/* Parent Routes */}
            <Route path="/parent" element={
              <ProtectedRoute allowedRoles={['parent']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<ParentDashboard />} />
              <Route path="attendance" element={<div className="p-12 bg-white rounded-[40px] border border-slate-100 text-center shadow-sm">
                <h3 className="text-2xl font-black text-slate-900 mb-2">Detailed Attendance Record</h3>
                <p className="text-slate-500 font-medium">Monthly summary accessible via Dashboard analytics.</p>
              </div>} />
              <Route path="marks" element={<ParentMarks />} />
              <Route path="fees" element={<ParentFees />} />
              <Route path="bus" element={<BusTracking />} />
              <Route path="report" element={<ProgressReport />} />
            </Route>

            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </Router>
      </SchoolProvider>
    </AuthProvider>
  );
}

export default App;
