import Image from "next/image";
import Link from "next/link";
import { courses } from "@/data/courses";

export default function HomePage() {
  return (
    <div className="bg-white"> {/* Page background stays white */}

      {/* Hero Section with full background image */}
<section
  className="relative bg-cover bg-center"
  style={{ backgroundImage: "url('/hero.jpg')" }}
>
  {/* Overlay to make text readable */}
  <div className="absolute inset-0 bg-black/40" />

  <div className="relative mx-auto max-w-7xl px-4 py-32 text-center text-white">
    <h1 className="text-3xl md:text-5xl font-bold leading-tight">
      Empower your Career with RealTech IT Academy
    </h1>
    <p className="mt-4 text-lg max-w-2xl mx-auto">
      Where your real time techie teaches. Learn from working
      professionals with hands-on labs and placement support.
    </p>
    <div className="mt-6 flex flex-wrap justify-center gap-4">
      <Link
        href="/courses"
        className="rounded-xl px-6 py-3 bg-[#004AAD] text-white hover:bg-[#003580] transition"
      >
        Explore Courses
      </Link>
      <Link
        href="/contact"
        className="rounded-xl px-6 py-3 border-2 border-[#FDB913] text-[#FDB913] hover:bg-[#FDB913] hover:text-white transition"
      >
        Enroll / Enquire
      </Link>
    </div>
  </div>
</section>

      {/* Highlights */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Real-time Trainers",
              desc: "Classes by working IT professionals with practical use-cases.",
            },
            {
              title: "Hands-on Labs",
              desc: "Projects and practice to make you job-ready.",
            },
            {
              title: "Placement Support",
              desc: "Interview prep, resume help & referrals.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition bg-white"
            >
              <h3 className="font-semibold text-[#004AAD]">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-16">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Popular Courses</h2>
            <Link
              href="/courses"
              className="text-sm text-[#004AAD] hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.slice(0, 6).map((c) => (
              <div
                key={c.id}
                className="rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition bg-white"
              >
                <h3 className="font-semibold text-gray-900">{c.title}</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Instructor-led, project-based training. Online / Classroom.
                </p>
                <div className="mt-4 flex gap-3">
                  <Link
                    href="/contact"
                    className="rounded-xl px-4 py-2 bg-[#004AAD] text-white text-sm hover:bg-[#003580] transition"
                  >
                    Enquire
                  </Link>
                  <Link
                    href="/courses"
                    className="rounded-xl px-4 py-2 border-2 border-[#FDB913] text-[#FDB913] text-sm hover:bg-[#FDB913] hover:text-white transition"
                  >
                    Syllabus
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}