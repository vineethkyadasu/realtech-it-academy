import { courses } from '@/data/courses';
import Link from 'next/link';
import Image from 'next/image';

export default function CoursesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold">All Courses</h1>
      <p className="mt-2 text-slate-600">
        Choose a program and get trained by real-time techies.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl border shadow-sm overflow-hidden hover:shadow-md transition"
          >
            <Image
              src={c.image}
              alt={c.title}
              width={600}
              height={400}
              className="h-40 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-600">
                Duration & fees on request. Weekday / Weekend / Fast-track.
              </p>
              <div className="mt-4 flex gap-3">
                <Link
                  href="/contact"
                  className="rounded-xl px-4 py-2 bg-blue-600 text-white text-sm hover:bg-blue-700"
                >
                  Enquire
                </Link>
                <Link
                  href="/contact"
                  className="rounded-xl px-4 py-2 border text-sm hover:bg-slate-50"
                >
                  Request Syllabus
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}