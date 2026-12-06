import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>

      {/* Hero */}
      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">

          <div className="max-w-3xl">

            <span className="inline-block rounded-full bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-300">
              Learn. Grow. Succeed.
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Learn skills that
              <span className="text-indigo-400">
                {" "}move your career forward.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Learn from experienced trainers through practical,
              high-quality courses designed for real-world skills.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                to="/courses"
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500"
              >
                Explore Courses
              </Link>

              <Link
                to="/signup"
                className="rounded-xl border border-slate-600 px-6 py-3 font-semibold text-white transition hover:bg-slate-800"
              >
                Start Learning
              </Link>

            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="text-3xl">🎓</div>
              <h3 className="mt-5 text-xl font-bold">
                Expert Trainers
              </h3>
              <p className="mt-3 text-slate-600">
                Learn directly from trainers with practical
                industry experience.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="text-3xl">📚</div>
              <h3 className="mt-5 text-xl font-bold">
                Quality Courses
              </h3>
              <p className="mt-3 text-slate-600">
                Discover structured courses designed around
                useful skills.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="text-3xl">🚀</div>
              <h3 className="mt-5 text-xl font-bold">
                Learn at Your Pace
              </h3>
              <p className="mt-3 text-slate-600">
                Access your purchased courses and learn
                whenever you want.
              </p>
            </div>

          </div>
        </div>

      </section>

    </div>
  );
};

export default Home;