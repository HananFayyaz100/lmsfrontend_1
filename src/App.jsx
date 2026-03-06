import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./pages/Home.jsx"
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx"
import AppNavbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/protectedRoute.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import InstructorDashboard from "./pages/InstructorDashboard.jsx";
import CreateCourse from "./pages/CreateCourse.jsx";
import CourseList from "./pages/CourseList.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import ManageCourses from "./pages/ManageCourses.jsx";
import EditCourse from "./pages/EditCourse.jsx";

function App() {
  return (
 <Router>
  <AppNavbar />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/register" element={<Register />} />
    <Route path="/login" element={<Login />} />
      <Route 
      path="/instructor-dashboard" 
      element={
          <ProtectedRoute allowedRoles={['Instructor']}>
              <InstructorDashboard />
          </ProtectedRoute>
      } 
  />
  <Route 
      path="/student-dashboard" 
      element={
          <ProtectedRoute allowedRoles={['Student']}>
              <StudentDashboard />
          </ProtectedRoute>
      } 
  />
  <Route 
    path="/create-course" 
    element={
        <ProtectedRoute allowedRoles={['Instructor']}>
            <CreateCourse />
        </ProtectedRoute>
    } 
/>
 <Route path="/manage-courses" element={<ProtectedRoute allowedRoles={['Instructor']}><ManageCourses /></ProtectedRoute>} />
    <Route path="/browse-courses" element={<CourseList />} /> [cite: 45]
    <Route path="/admin-dashboard" element={
        <ProtectedRoute allowedRoles={['Admin']}>
            <AdminDashboard />
        </ProtectedRoute>
    } />
    <Route path="/edit-course/:id" element={<ProtectedRoute allowedRoles={['Instructor', 'Admin']}><EditCourse /></ProtectedRoute>} />
  </Routes>
 </Router>  
  )
}

export default App
