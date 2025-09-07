import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-50 border-t">
      <div className="mx-auto max-w-7xl px-4 py-12 grid gap-10 md:grid-cols-3">
        {/* Brand / About */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900">RealTech IT Academy</h4>
          <p className="mt-3 text-sm text-gray-600">
            103, MIG-65, KPHB PHAS-1, NEAR KPHB METRO STATION, HYDERABAD-500072.
          </p>
          <p className="mt-2 text-xs italic text-gray-500">
            “Where your real time techie teaches”
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-[#004AAD] transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#004AAD] transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/courses" className="hover:text-[#004AAD] transition">
                Courses
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#004AAD] transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-gray-600">
            <li>
              <span className="font-medium">Email:</span>{" "}
              info@rtia.com
            </li>
            <li>
              <span className="font-medium">Phone:</span> +91-8121270670
            </li>
            <li>Hyderabad, Telangana</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t bg-gray-100 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} RealTech IT Academy. All rights reserved.
      </div>
    </footer>
  );
}