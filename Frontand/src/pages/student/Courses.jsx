import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getImageUrl } from "../../services/api";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.get("/courses");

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

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        <h1 className="text-3xl font-bold text-slate-900">
          Explore Courses
        </h1>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="h-52 animate-pulse bg-slate-200" />

              <div className="space-y-3 p-6">

                <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />

                <div className="h-4 w-full animate-pulse rounded bg-slate-200" />

                <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />

              </div>
            </div>
          ))}

        </div>

      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">

        <div className="mx-auto max-w-md rounded-2xl border border-red-200 bg-red-50 p-8">

          <h2 className="text-xl font-bold text-red-700">
            Something went wrong
          </h2>

          <p className="mt-2 text-red-600">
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

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}

      <section className="border-b border-slate-200 bg-white">

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            LearnHub Courses
          </span>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
            Explore our courses
          </h1>

          <p className="mt-3 max-w-2xl text-lg text-slate-600">
            Learn practical skills from experienced trainers
            through high-quality courses.
          </p>

        </div>

      </section>


      {/* Courses */}

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {courses.length === 0 ? (

          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">

            <div className="text-5xl">
              📚
            </div>

            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              No courses available
            </h2>

            <p className="mt-2 text-slate-500">
              Approved courses will appear here.
            </p>

          </div>

        ) : (

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {courses.map((course) => (

              <Link
                to={`/courses/${course._id}`}
                key={course._id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Image */}

                <div className="relative h-52 overflow-hidden bg-slate-200">

                  {course.courseImage ? (

                    <img
                      src={getImageUrl(course.courseImage)}
                      alt={course.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                  ) : (

                    <div className="flex h-full items-center justify-center text-5xl">
                      📚
                    </div>

                  )}

                </div>


                {/* Content */}

                <div className="p-6">

                  <div className="flex items-center justify-between">

                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                      Course
                    </span>

                    <span className="text-lg font-bold text-slate-900">
                      Rs. {course.fees}
                    </span>

                  </div>

                  <h2 className="mt-4 line-clamp-2 text-xl font-bold text-slate-900 group-hover:text-indigo-600">
                    {course.title}
                  </h2>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                    {course.description}
                  </p>


                  {/* Trainer */}

                  {course.trainerId && (

                    <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">

                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
                        {course.trainerId.name
                          ?.charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>

                        <p className="text-sm font-semibold text-slate-800">
                          {course.trainerId.name}
                        </p>

                        <p className="text-xs text-slate-500">
                          Instructor
                        </p>

                      </div>

                    </div>

                  )}

                </div>

              </Link>

            ))}

          </div>

        )}

      </section>

    </div>
  );
};

export default Courses;