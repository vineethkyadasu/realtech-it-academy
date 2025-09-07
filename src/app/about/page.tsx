import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero / Intro */}
      <section className="relative bg-gradient-to-r from-blue-50 to-white py-16">
        <div className="mx-auto max-w-7xl px-4 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
              About RealTech IT Academy
            </h1>
            <p className="mt-4 text-lg text-slate-700">
              RealTech IT Academy is a professional training institute in Hyderabad
              where real-time IT engineers teach the technologies they work on daily.
              Our approach is <span className="font-semibold">hands-on</span> —
              labs, projects, and interview preparation that make you job-ready.
            </p>
          </div>
          <div className="flex justify-center md:justify-end">
            <Image
              src="/about-hero.jpg"
              alt="Students learning at RealTech IT Academy"
              width={500}
              height={350}
              className="rounded-2xl shadow-md"
            />
          </div>
        </div>
      </section>

      {/* Highlights / What We Offer */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center">
          What We Offer
        </h2>
        <p className="mt-2 text-center text-slate-600 max-w-2xl mx-auto">
          At RealTech, we focus on preparing you for real-world IT challenges with
          practical training and placement support.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Instructor-led Training",
              desc: "Live online & classroom sessions led by experienced IT professionals.",
              icon: "👨‍🏫",
            },
            {
              title: "Hands-on Projects",
              desc: "Work on labs and projects that simulate real-time industry scenarios.",
              icon: "💻",
            },
            {
              title: "Career Support",
              desc: "Resume guidance, mock interviews, and placement assistance.",
              icon: "🎯",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition bg-white text-center"
            >
              <div className="text-4xl">{f.icon}</div>
              <h3 className="mt-3 font-semibold text-[#004AAD]">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Address */}
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-xl font-semibold text-gray-900">Visit Us</h2>
          <p className="mt-2 text-slate-700">
            103, MIG-65, KPHB PHASE-1, NEAR KPHB METRO STATION, HYDERABAD-500072.
          </p>
          <a
            href="https://maps.app.goo.gl/QQeK2GuvpXzqGEEn6?g_st=ipc"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-xl bg-[#004AAD] px-5 py-3 text-white hover:bg-[#003580] transition"
          >
            View on Google Maps
          </a>
        </div>
      </section>
    </div>
  );
}