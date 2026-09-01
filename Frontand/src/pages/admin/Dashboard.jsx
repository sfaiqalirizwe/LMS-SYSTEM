import { useEffect, useState } from "react";
import api, { getImageUrl } from "../../services/api";

const AdminDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [error, setError] = useState("");

  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.get("/admin/courses");

      setCourses(data.courses || []);
    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to load courses"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // ==============================
  // APPROVE COURSE
  // ==============================

  const handleApprove = async (courseId) => {
    try {
      setActionLoading(courseId);

      await api.put(
        `/admin/courses/${courseId}/approve`
      );

      setCourses((prevCourses) =>
        prevCourses.map((course) =>
          course._id === courseId
            ? {
                ...course,
                status: "approved"
              }
            : course
        )
      );
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to approve course"
      );
    } finally {
      setActionLoading(null);
    }
  };

  // ==============================
  // REJECT COURSE
  // ==============================

  const handleReject = async (courseId) => {
    try {
      setActionLoading(courseId);

      await api.put(
        `/admin/courses/${courseId}/reject`
      );

      setCourses((prevCourses) =>
        prevCourses.map((course) =>
          course._id === courseId
            ? {
                ...course,
                status: "rejected"
              }
            : course
        )
      );
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to reject course"
      );
    } finally {
      setActionLoading(null);
    }
  };

  // ==============================
  // LOADING
  // ==============================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-12">

        <div className="mx-auto max-w-7xl">

          <div className="h-10 w-64 animate-pulse rounded bg-slate-200" />

          <div className="mt-3 h-5 w-96 animate-pulse rounded bg-slate-200" />

          <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm">

            <div className="h-10 animate-pulse rounded bg-slate-200" />

            <div className="mt-4 h-16 animate-pulse rounded bg-slate-200" />

            <div className="mt-4 h-16 animate-pulse rounded bg-slate-200" />

          </div>

        </div>

      </div>
    );
  }

  // ==============================
  // ERROR
  // ==============================

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-16">

        <div className="mx-auto max-w-md rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

          <h2 className="text-xl font-bold text-red-700">
            Failed to load dashboard
          </h2>

          <p className="mt-3 text-red-600">
            {error}
          </p>

          <button
            onClick={fetchCourses}
            className="mt-6 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
          >
            Try Again
          </button>

        </div>

      </div>
    );
  }

  // ==============================
  // COUNTS
  // ==============================

  const pendingCount = courses.filter(
    (course) => course.status === "pending"
  ).length;

  const approvedCount = courses.filter(
    (course) => course.status === "approved"
  ).length;

  const rejectedCount = courses.filter(
    (course) => course.status === "rejected"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}

      <section className="border-b border-slate-200 bg-white">

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Administration
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Review and manage trainer courses.
          </p>

        </div>

      </section>


      {/* MAIN */}

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* STAT CARDS */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {/* Pending */}

          <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Pending
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {pendingCount}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-2xl">
                ⏳
              </div>

            </div>

          </div>


          {/* Approved */}

          <div className="rounded-2xl border border-green-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Approved
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {approvedCount}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-2xl">
                ✓
              </div>

            </div>

          </div>


          {/* Rejected */}

          <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Rejected
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {rejectedCount}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-2xl">
                ✕
              </div>

            </div>

          </div>

        </div>


        {/* COURSE TABLE */}

        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Table Header */}

          <div className="border-b border-slate-200 px-6 py-5">

            <h2 className="text-xl font-bold text-slate-900">
              Course Management
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Review all courses submitted by trainers.
            </p>

          </div>


          {courses.length === 0 ? (

            <div className="px-6 py-16 text-center">

              <div className="text-5xl">
                📚
              </div>

              <h3 className="mt-4 text-xl font-bold text-slate-900">
                No courses found
              </h3>

              <p className="mt-2 text-slate-500">
                Trainer courses will appear here.
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[900px]">

                <thead className="bg-slate-50">

                  <tr>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Course
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Trainer
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Price
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Actions
                    </th>

                  </tr>

                </thead>


                <tbody className="divide-y divide-slate-100">

                  {courses.map((course) => (

                    <tr
                      key={course._id}
                      className="transition hover:bg-slate-50"
                    >

                      {/* COURSE */}

                      <td className="px-6 py-5">

                        <div className="flex items-center gap-4">

                          {course.courseImage ? (

                            <img
                              src={getImageUrl(course.courseImage)}
                              alt={course.title}
                              className="h-14 w-20 rounded-lg object-cover"
                            />

                          ) : (

                            <div className="flex h-14 w-20 items-center justify-center rounded-lg bg-slate-100 text-2xl">
                              📚
                            </div>

                          )}

                          <div>

                            <p className="max-w-xs truncate font-semibold text-slate-900">
                              {course.title}
                            </p>

                            <p className="mt-1 max-w-xs truncate text-sm text-slate-500">
                              {course.description}
                            </p>

                          </div>

                        </div>

                      </td>


                      {/* TRAINER */}

                      <td className="px-6 py-5">

                        <p className="font-medium text-slate-800">
                          {course.trainerId?.name || "Unknown"}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          {course.trainerId?.email || "-"}
                        </p>

                      </td>


                      {/* PRICE */}

                      <td className="px-6 py-5">

                        <span className="font-semibold text-slate-900">
                          Rs. {course.fees}
                        </span>

                      </td>


                      {/* STATUS */}

                      <td className="px-6 py-5">

                        {course.status === "pending" && (

                          <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                            Pending
                          </span>

                        )}

                        {course.status === "approved" && (

                          <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                            Approved
                          </span>

                        )}

                        {course.status === "rejected" && (

                          <span className="inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                            Rejected
                          </span>

                        )}

                      </td>


                      {/* ACTIONS */}

                      <td className="px-6 py-5">

                        <div className="flex justify-end gap-2">

                          {course.status !== "approved" && (

                            <button
                              onClick={() =>
                                handleApprove(course._id)
                              }
                              disabled={
                                actionLoading === course._id
                              }
                              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {actionLoading === course._id
                                ? "..."
                                : "Approve"}
                            </button>

                          )}

                          {course.status !== "rejected" && (

                            <button
                              onClick={() =>
                                handleReject(course._id)
                              }
                              disabled={
                                actionLoading === course._id
                              }
                              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {actionLoading === course._id
                                ? "..."
                                : "Reject"}
                            </button>

                          )}

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </main>

    </div>
  );
};

export default AdminDashboard;