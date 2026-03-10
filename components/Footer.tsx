import Link from "next/link";

export default function Footer() {
  return (
    <footer className="text-white" style={{ backgroundColor: "#141B34" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="font-bold text-xs" style={{ color: "#141B34" }}>PS</span>
              </div>
              <p className="font-bold text-white text-sm">Pradeshiya Sabha</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Committed to responsive, transparent services. File complaints, track progress and
              join us in improving our community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white text-base mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {["Home", "Add Complaint", "Track Complaint", "Contact Us"].map((link) => (
                <li key={link}>
                  <Link
                    href={`/${link.toLowerCase().replace(/ /g, "-")}`}
                    className="text-gray-400 hover:text-yellow-400 text-sm transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Hours & Subscribe */}
          <div>
            <h3 className="font-bold text-white text-base mb-4">Office Hours</h3>
            <p className="text-gray-400 text-sm mb-1">Mon - Fri: 8:30 AM - 4:00 PM</p>
            <p className="text-gray-400 text-sm mb-6">Sat - Sun: Closed</p>

            <h3 className="font-bold text-white text-base mb-3">Subscribe</h3>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 border rounded-md px-3 py-2 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-yellow-400"
                style={{ backgroundColor: "#1e2647", borderColor: "#2e3a5c" }}
              />
              <button
                className="bg-yellow-400 hover:bg-yellow-500 font-bold px-4 py-2 rounded-md text-sm transition-colors"
                style={{ color: "#141B34" }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t py-4" style={{ borderColor: "#1e2647" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-gray-500 text-xs">
            © 2025 Kolaichenai Pradeshiya Sabha. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
