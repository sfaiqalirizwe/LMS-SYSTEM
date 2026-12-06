import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api, { getImageUrl } from "../../services/api";

const CourseDetail = () => {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [purchaseLoading, setPurchaseLoading] = useState(false);
  const [error, setError] = useState("");

  // ==============================
  // FETCH COURSE
  // ==============================

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const { data } = await api.get(
          `/courses/${id}`
        );

        setCourse(data.course);

      } catch (error) {
        console.error(error);

        setError(
          error.response?.data?.message ||
          "Failed to load course"
        );

      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);


  // ==============================
  // PURCHASE COURSE
  // ==============================



const handlePurchase = async () => {
  try {
    setPurchaseLoading(true);

    const { data } = await api.post("/payment/create-checkout-session", {
      courseId: course._id
    });

    if (data.success && data.url) {
      window.location.href = data.url;
    }
  } catch (error) {
    console.error("Purchase Error:", error);
    alert(error.response?.data?.message || "Failed to start payment");
  } finally {
    setPurchaseLoading(false);
  }
};

<<<<<<< HEAD
const getYouTubeEmbedUrl = (url) => {
  if (!url) return "";

  try {
    const parsedUrl = new URL(url);

    let videoId = "";

    if (parsedUrl.hostname.includes("youtu.be")) {
      videoId = parsedUrl.pathname.slice(1);
    } else if (parsedUrl.hostname.includes("youtube.com")) {
      videoId = parsedUrl.searchParams.get("v");

      if (!videoId && parsedUrl.pathname.startsWith("/embed/")) {
        videoId = parsedUrl.pathname.split("/embed/")[1];
      }
    }

    if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return "";
    }

    return `https://www.youtube.com/embed/${videoId}`;
  } catch {
    return "";
  }
};

=======
>>>>>>> 37de7caa29246a514bf8d7c38df39d9a985cf825
  // ==============================
  // LOADING
  // ==============================

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16">

        <div className="h-80 animate-pulse rounded-2xl bg-slate-200" />

        <div className="mt-8 h-8 w-2/3 animate-pulse rounded bg-slate-200" />

        <div className="mt-4 h-5 w-full animate-pulse rounded bg-slate-200" />

      </div>
    );
  }


  // ==============================
  // ERROR
  // ==============================

  if (error || !course) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center">

        <h1 className="text-2xl font-bold text-slate-900">
          Course not found
        </h1>

        <p className="mt-2 text-slate-500">
          {error}
        </p>

        <Link
          to="/courses"
          className="mt-6 inline-block rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white"
        >
          Back to Courses
        </Link>

      </div>
    );
  }


  // ==============================
  // PAGE
  // ==============================

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =========================
          HERO
      ========================== */}

      <section className="bg-slate-950">

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">

            {/* LEFT SIDE */}

            <div>

              <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-sm font-semibold text-indigo-300">
                Course
              </span>

              <h1 className="mt-5 text-4xl font-bold leading-tight text-white lg:text-5xl">
                {course.title}
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
                {course.description}
              </p>


              {/* TRAINER */}

              {course.trainerId && (
                <div className="mt-8 flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold text-white">

                    {course.trainerId.name
                      ?.charAt(0)
                      .toUpperCase()}

                  </div>

                  <div>

                    <p className="font-semibold text-white">
                      {course.trainerId.name}
                    </p>

                    <p className="text-sm text-slate-400">
                      {course.trainerId.email}
                    </p>

                  </div>

                </div>
              )}

            </div>


            {/* =========================
                PURCHASE CARD
            ========================== */}

            <div className="rounded-2xl bg-white p-6 shadow-2xl">

              {/* COURSE IMAGE */}

              {course.courseImage ? (

                <img
                  src={getImageUrl(course.courseImage)}
                  alt={course.title}
                  className="h-52 w-full rounded-xl object-cover"
                />

              ) : (

                <div className="flex h-52 items-center justify-center rounded-xl bg-slate-100 text-6xl">
                  📚
                </div>

              )}


              <div className="mt-6">

                {/* PRICE */}

                <p className="text-3xl font-bold text-slate-900">
                  Rs. {course.fees}
                </p>


                {/* =========================
                    PURCHASE BUTTON
                ========================== */}

                <button
                  onClick={handlePurchase}
                  disabled={purchaseLoading}
                  className="mt-5 w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {purchaseLoading
                    ? "Starting payment..."
                    : `Buy Course - $${course.fees}`}
                </button>


                <p className="mt-3 text-center text-xs text-slate-500">
                  Secure payment via Stripe
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          COURSE INFORMATION
      ========================== */}

<<<<<<< HEAD
      {/* COURSE VIDEO */}

<section className="mx-auto max-w-7xl px-4 py-10">

  <div className="rounded-2xl bg-white p-6 shadow-sm">

    <h2 className="mb-6 text-2xl font-bold text-slate-900">
      Course Preview
    </h2>

    {course.videoLink && getYouTubeEmbedUrl(course.videoLink) ? (

      <div className="aspect-video overflow-hidden rounded-xl bg-black">

        <iframe
          src={getYouTubeEmbedUrl(course.videoLink)}
          title={course.title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />

      </div>

    ) : (

      <p className="rounded-xl bg-yellow-50 p-5 text-yellow-700">
        Course video is not available or the YouTube link is invalid.
      </p>

    )}

  </div>

</section>
=======
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        <div className="grid gap-8 lg:grid-cols-3">

>>>>>>> 37de7caa29246a514bf8d7c38df39d9a985cf825

          {/* ABOUT */}

          <div className="lg:col-span-2">

            <div className="rounded-2xl border border-slate-200 bg-white p-8">

              <h2 className="text-2xl font-bold text-slate-900">
                About this course
              </h2>

              <p className="mt-5 whitespace-pre-line leading-8 text-slate-600">
                {course.description}
              </p>

            </div>

          </div>


          {/* COURSE INFO */}

          <div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">

              <h3 className="text-lg font-bold text-slate-900">
                Course information
              </h3>


              <div className="mt-5 space-y-4">


                {/* INSTRUCTOR */}

                <div className="flex justify-between border-b border-slate-100 pb-4">

                  <span className="text-slate-500">
                    Instructor
                  </span>

                  <span className="font-semibold text-slate-800">
                    {course.trainerId?.name}
                  </span>

                </div>


                {/* PRICE */}

                <div className="flex justify-between border-b border-slate-100 pb-4">

                  <span className="text-slate-500">
                    Price
                  </span>

                  <span className="font-semibold text-slate-800">
                    Rs. {course.fees}
                  </span>

                </div>


                {/* STATUS */}

                <div className="flex justify-between">

                  <span className="text-slate-500">
                    Status
                  </span>

                  <span className="font-semibold text-green-600">
                    Approved
                  </span>

<<<<<<< HEAD
                  

=======
>>>>>>> 37de7caa29246a514bf8d7c38df39d9a985cf825
                </div>

              </div>

            </div>

          </div>

        </div>

<<<<<<< HEAD


    
=======
      </section>

    </div>
>>>>>>> 37de7caa29246a514bf8d7c38df39d9a985cf825
  );
};

export default CourseDetail;