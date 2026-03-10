import Link from "next/link";

export default function ComplaintActions() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
        {/* Add Complaint Button */}
        <Link
          href="/complaint/add"
          className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-lg text-base transition-colors shadow-md"
        >
          <span className="text-xl">+</span>
          Add Complaint
        </Link>

        {/* Track Complaint Button */}
        <Link
          href="/complaint/track"
          className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-blue-700 font-bold py-4 rounded-lg text-base border-2 border-blue-700 transition-colors shadow-sm"
        >
          Track Complaint
        </Link>
      </div>
    </section>
  );
}
