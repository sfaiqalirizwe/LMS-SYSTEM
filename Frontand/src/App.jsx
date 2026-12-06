import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Courses from "./pages/student/Courses";
import MyCourses from "./pages/student/MyCourses";

import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

import TrainerDashboard from "./pages/trainer/Dashboard";
import AdminDashboard from "./pages/admin/Dashboard";

import CourseDetail from "./pages/student/CourseDetail";
import PaymentSuccess from "./pages/payment/PaymentSuccess";

function App() {
  return (
    <BrowserRouter>

      <AuthProvider>

        <Navbar />

        <main>

          <Routes>

            {/* Public Routes */}

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/courses"
              element={<Courses />}
            />

            <Route
              path="/courses/:id"
              element={<CourseDetail />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/signup"
              element={<Signup />}
            />

            <Route
              path="/payment-success"
              element={<PaymentSuccess />}
            />


            {/* Student Routes */}

            <Route
              element={
                <ProtectedRoute
                  allowedRoles={["student"]}
                />
              }
            >
              <Route
                path="/my-courses"
                element={<MyCourses />}
              />
            </Route>


            {/* Trainer Routes */}

            <Route
              element={
                <ProtectedRoute
                  allowedRoles={["trainer"]}
                />
              }
            >
              <Route
                path="/trainer/dashboard"
                element={<TrainerDashboard />}
              />
            </Route>


            {/* Admin Routes */}

            <Route
              element={
                <ProtectedRoute
                  allowedRoles={["admin"]}
                />
              }
            >
              <Route
                path="/admin/dashboard"
                element={<AdminDashboard />}
              />
            </Route>

          </Routes>

        </main>

      </AuthProvider>

    </BrowserRouter>
  );
}

export default App;