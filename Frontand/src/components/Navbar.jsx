import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-slate-900"
        >
          Learn<span className="text-indigo-600">Hub</span>
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-6 md:flex">

          <Link
            to="/courses"
            className="text-sm font-medium text-slate-600 hover:text-indigo-600"
          >
            Courses
          </Link>

          {user?.role === "student" && (
            <Link
              to="/my-courses"
              className="text-sm font-medium text-slate-600 hover:text-indigo-600"
            >
              My Courses
            </Link>
          )}

          {user?.role === "trainer" && (
            <Link
              to="/trainer/dashboard"
              className="text-sm font-medium text-slate-600 hover:text-indigo-600"
            >
              Trainer Dashboard
            </Link>
          )}

          {user?.role === "admin" && (
            <Link
              to="/admin/dashboard"
              className="text-sm font-medium text-slate-600 hover:text-indigo-600"
            >
              Admin Dashboard
            </Link>
          )}
        </div>

        {/* User */}
        <div className="flex items-center gap-3">

          {user ? (
            <>
              <span className="hidden text-sm font-medium text-slate-700 sm:block">
                {user.name}
              </span>

              <button
                onClick={logout}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Get Started
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;