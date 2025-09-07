import Link from "next/link";
export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold">Contact / Enroll</h1>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <form
          className="rounded-2xl border p-6 shadow-sm"
          action="mailto:info@rtia.com"
          method="post"
          encType="text/plain"
        >
          <div className="grid gap-4">
            <div>
              <label className="block text-sm mb-1">Name</label>
              <input required name="name" className="w-full rounded-xl border px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm mb-1">Email</label>
              <input required type="email" name="email" className="w-full rounded-xl border px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm mb-1">Phone</label>
              <input name="phone" className="w-full rounded-xl border px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm mb-1">Course</label>
              <input name="course" className="w-full rounded-xl border px-3 py-2" placeholder="e.g., AZ-104 + AVD" />
            </div>
            <div>
              <label className="block text-sm mb-1">Message</label>
              <textarea name="message" rows={4} className="w-full rounded-xl border px-3 py-2" />
            </div>
            <button className="rounded-xl px-5 py-3 bg-blue-600 text-white hover:bg-blue-700">
              Send Enquiry
            </button>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            (Tip: we can later hook this to a backend or Google Sheet.)
          </p>
        </form>

        <div className="space-y-4">
  <div className="rounded-2xl border p-6 shadow-sm">
    <h3 className="font-semibold">Address</h3>
    <p className="mt-2 text-sm text-slate-700">
      103, MIG-65, KPHB PHAS-1, NEAR KPHB METRO STATION, HYDERABAD-500072.
    </p>
  </div>
  <div className="rounded-2xl border overflow-hidden shadow-sm">
    <a
      href="https://maps.app.goo.gl/QQeK2GuvpXzqGEEn6?g_st=ipc"
      target="_blank"
      rel="noopener noreferrer"
    >
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.3652730471085!2d78.4017363!3d17.490068299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb930023509d01%3A0xf81f664212c8cb17!2sRealTech%20It%20Academy!5e0!3m2!1sen!2sin!4v1757281035472!5m2!1sen!2sin"
        className="w-full h-72 pointer-events-none"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </a>
          </div>
        </div>
      </div>
    </section>
  );
}