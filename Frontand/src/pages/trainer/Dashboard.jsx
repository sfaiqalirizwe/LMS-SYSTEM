import { useEffect, useState } from "react";
import api, { getImageUrl } from "../../services/api";

const TrainerDashboard = () => {
  const [courses, setCourses] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [showForm, setShowForm] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    videoLink: "",
    fees: "",
    courseImage: ""
  });

  const [stripeStatus, setStripeStatus] =
  useState("not_connected");

const [stripeLoading, setStripeLoading] =
  useState(false);

  // =========================
  // GET MY COURSES
  // =========================

  const fetchCourses = async () => {
    try {
      setLoading(true);

      const { data } = await api.get("/courses/my-courses");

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


  const fetchStripeStatus = async () => {
  try {

    const { data } = await api.get(
      "/trainer/account-status"
    );

    setStripeStatus(
      data.status
    );

  } catch (error) {

    console.error(
      "Stripe status error:",
      error
    );

  }
};


useEffect(() => {

  fetchCourses();

  fetchStripeStatus();

}, []);

const handleConnectStripe = async () => {
  try {

    setStripeLoading(true);
    setError("");

    const { data } = await api.post(
      "/trainer/connect-account"
    );

    if (data.url) {

      window.location.href =
        data.url;

    }

  } catch (error) {

    console.error(error);

    setError(
      error.response?.data?.message ||
      "Failed to connect Stripe"
    );

  } finally {

    setStripeLoading(false);

  }
};
  // =========================
  // FORM CHANGE
  // =========================

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // =========================
  // IMAGE UPLOAD
  // =========================

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      setUploading(true);
      setError("");

      const formData = new FormData();

      formData.append("courseImage", file);

      const { data } = await api.post(
        "/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      setForm((prev) => ({
        ...prev,
        courseImage: data.imageUrl
      }));

      setSuccess("Image uploaded successfully");
    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
        "Image upload failed"
      );
    } finally {
      setUploading(false);
    }
  };

  // =========================
  // CREATE COURSE
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await api.post("/courses", {
        title: form.title,
        description: form.description,
        videoLink: form.videoLink,
        fees: Number(form.fees),
        courseImage: form.courseImage
      });

      setSuccess(
        "Course created successfully. Waiting for admin approval."
      );

      setForm({
        title: "",
        description: "",
        videoLink: "",
        fees: "",
        courseImage: ""
      });

      setShowForm(false);

      fetchCourses();

    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to create course"
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // DELETE COURSE
  // =========================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/courses/${id}`);

      setCourses((prev) =>
        prev.filter((course) => course._id !== id)
      );

      setSuccess("Course deleted successfully");

    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to delete course"
      );
    }
  };

  // =========================
  // STATS
  // =========================

  const pendingCourses = courses.filter(
    (course) => course.status === "pending"
  ).length;

  const approvedCourses = courses.filter(
    (course) => course.status === "approved"
  ).length;

  const rejectedCourses = courses.filter(
    (course) => course.status === "rejected"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}

      <section className="border-b border-slate-200 bg-white">

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>

              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                Trainer Panel
              </p>

              <h1 className="mt-2 text-3xl font-bold text-slate-900">
                Trainer Dashboard
              </h1>

              <p className="mt-2 text-slate-500">
                Manage your courses and track their approval status.
              </p>

            </div>

            <button
              onClick={() => {
                setShowForm(true);
                setError("");
                setSuccess("");
              }}
              className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              + Add Course
            </button>

          </div>

        </div>

      </section>


      {/* CONTENT */}

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* ALERTS */}

        {success && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-medium text-green-700">
            {success}
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}


        {/* STATS */}

        <div className="grid gap-5 sm:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <p className="text-sm text-slate-500">
              Total Courses
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              {courses.length}
            </p>

          </div>


          <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">

            <p className="text-sm text-slate-500">
              Pending
            </p>

            <p className="mt-2 text-3xl font-bold text-amber-600">
              {pendingCourses}
            </p>

          </div>


          <div className="rounded-2xl border border-green-200 bg-white p-6 shadow-sm">

            <p className="text-sm text-slate-500">
              Approved
            </p>

            <p className="mt-2 text-3xl font-bold text-green-600">
              {approvedCourses}
            </p>

          </div>

        </div>


        {/* STRIPE CARD */}

            <div className="flex items-center gap-4">

  {stripeStatus === "not_connected" && (
    <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-700">
      Not Connected
    </span>
  )}

  {stripeStatus === "pending" && (
    <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">
      Pending
    </span>
  )}

  {stripeStatus === "connected" && (
    <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
      Connected ✓
    </span>
  )}

  {stripeStatus !== "connected" && (
    <button
  
  onClick={handleConnectStripe}
  className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white"
>
  Connect Stripe Account
</button>
   
  )}

</div>

        {/* COURSES */}

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-200 px-6 py-5">

            <h2 className="text-xl font-bold text-slate-900">
              My Courses
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Courses created by you.
            </p>

          </div>


          {loading ? (

            <div className="p-6">

              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="mb-4 h-20 animate-pulse rounded-xl bg-slate-100"
                />
              ))}

            </div>

          ) : courses.length === 0 ? (

            <div className="px-6 py-16 text-center">

              <div className="text-5xl">
                📚
              </div>

              <h3 className="mt-4 text-xl font-bold text-slate-900">
                No courses yet
              </h3>

              <p className="mt-2 text-slate-500">
                Create your first course to get started.
              </p>

              <button
                onClick={() => setShowForm(true)}
                className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white"
              >
                Add Your First Course
              </button>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[850px]">

                <thead className="bg-slate-50">

                  <tr>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-slate-500">
                      Course
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-slate-500">
                      Price
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-slate-500">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-slate-500">
                      Action
                    </th>

                  </tr>

                </thead>


                <tbody className="divide-y divide-slate-100">

                  {courses.map((course) => (

                    <tr
                      key={course._id}
                      className="hover:bg-slate-50"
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

                            <div className="flex h-14 w-20 items-center justify-center rounded-lg bg-slate-100">
                              📚
                            </div>

                          )}

                          <div>

                            <p className="font-semibold text-slate-900">
                              {course.title}
                            </p>

                            <p className="mt-1 max-w-xs truncate text-sm text-slate-500">
                              {course.description}
                            </p>

                          </div>

                        </div>

                      </td>


                      {/* PRICE */}

                      <td className="px-6 py-5 font-semibold text-slate-900">
                        Rs. {course.fees}
                      </td>


                      {/* STATUS */}

                      <td className="px-6 py-5">

                        {course.status === "pending" && (
                          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                            Pending
                          </span>
                        )}

                        {course.status === "approved" && (
                          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                            Approved
                          </span>
                        )}

                        {course.status === "rejected" && (
                          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                            Rejected
                          </span>
                        )}

                      </td>


                      {/* DELETE */}

                      <td className="px-6 py-5 text-right">

                        <button
                          onClick={() =>
                            handleDelete(course._id)
                          }
                          className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </main>


      {/* ADD COURSE MODAL */}

      {showForm && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-8">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

              <div>

                <h2 className="text-xl font-bold text-slate-900">
                  Add New Course
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Submit your course for admin approval.
                </p>

              </div>

              <button
                onClick={() => setShowForm(false)}
                className="text-2xl text-slate-400 hover:text-slate-700"
              >
                ×
              </button>

            </div>


            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-6"
            >

              {/* TITLE */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Course Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Complete React JS Course"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

              </div>


              {/* DESCRIPTION */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Describe what students will learn..."
                  className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

              </div>


              {/* VIDEO */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Video Link
                </label>

                <input
                  type="url"
                  name="videoLink"
                  value={form.videoLink}
                  onChange={handleChange}
                  required
                  placeholder="https://youtube.com/..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

              </div>


              {/* PRICE */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Course Fee (PKR)
                </label>

                <input
                  type="number"
                  name="fees"
                  value={form.fees}
                  onChange={handleChange}
                  required
                  min="0"
                  placeholder="5000"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

              </div>


              {/* IMAGE */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Course Image
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm"
                />

                {uploading && (
                  <p className="mt-2 text-sm text-indigo-600">
                    Uploading image...
                  </p>
                )}

                {form.courseImage && (

                  <div className="mt-4">

                    <p className="mb-2 text-sm font-medium text-slate-600">
                      Preview
                    </p>

                    <img
                      src={getImageUrl(form.courseImage)}
                      alt="Course preview"
                      className="h-48 w-full rounded-xl object-cover"
                    />

                  </div>

                )}

              </div>


              {/* BUTTONS */}

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving ? "Creating..." : "Create Course"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
};

export default TrainerDashboard;