import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          {/* Logó (kattintható, a főoldalra visz) */}
          <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
            Full Bútor Kft.
          </Link>

          {/* Menüpontok */}
          <div className="flex space-x-8">
            <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              Kezdőlap
            </Link>
            <Link href="/#szolgaltatasok" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              Szolgáltatások
            </Link>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Ajánlatkérés
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}