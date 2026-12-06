import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getImageUrl } from "../../services/api";

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMyCourses = async () => {
    try {
      setLoading(true);
      setError("");
      const { data } = await api.get("/purchases/my-courses");
      setCourses(data.courses || []);
    } catch (err) {
      console.error("My Courses Error:", err);
      setError(err.response?.data?.message || "Failed to load your courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyCourses();
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="text-3xl font-bold text-slate-900">My Courses</h1>
        <p className="mt-4 text-slate-500">Loading your courses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <h1 className="text-2xl font-bold text-red-700">My Courses</h1>
          <p className="mt-2 text-red-600">{error}</p>
          <button onClick={fetchMyCourses} className="mt-4 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">Student Panel</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">My Courses</h1>
          <p className="mt-2 text-slate-600">Access all the courses you have purchased.</p>
        </div>

        {courses.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <div className="text-6xl">📚</div>
            <h2 className="mt-5 text-2xl font-bold text-slate-900">No Purchased Courses</h2>
            <p className="mt-2 text-slate-500">You haven't purchased any courses yet.</p>
            <Link to="/courses" className="mt-6 inline-block rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white">Browse Courses</Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((purchase) => {
              const course = purchase.courseId;
              if (!course) return null;

              return (
                <article key={purchase._id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  {course.courseImage ? (
                    <img src={getImageUrl(course.courseImage)} alt={course.title || "Course"} className="h-48 w-full object-cover" />
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-slate-100 text-5xl">📚</div>
                  )}

                  <div className="p-6">
                    <h2 className="line-clamp-2 text-xl font-bold text-slate-900">{course.title}</h2>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-500">{course.description}</p>
                    <p className="mt-4 text-lg font-bold text-slate-900">${purchase.amount}</p>
                    <span className="mt-3 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">✓ Purchased</span>
                    {purchase.trainerId?.name && (
                      <p className="mt-4 text-sm text-slate-500">Trainer: <span className="font-medium text-slate-700">{purchase.trainerId.name}</span></p>
                    )}
<<<<<<< HEAD
                    
            
                    <Link to={`/courses/${course._id}`} className="mt-5 block w-full rounded-xl bg-indigo-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-indigo-700">open Course</Link>

                    
=======
                    <Link to={`/courses/${course._id}`} className="mt-5 block w-full rounded-xl bg-indigo-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-indigo-700">Open Course</Link>
>>>>>>> 37de7caa29246a514bf8d7c38df39d9a985cf825
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCourses;
