export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Céginfó */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Full Bútor Kft.</h3>
          <p className="text-sm leading-relaxed">
            Egyedi bútorok tervezése és kivitelezése prémium minőségben, 
            az Ön igényeire szabva.
          </p>
        </div>

        {/* Gyorslinkek */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">Információk</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Rólunk</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Kapcsolat</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Adatvédelmi tájékoztató</a></li>
          </ul>
        </div>

        {/* Kapcsolat */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">Elérhetőség</h3>
          <ul className="space-y-2 text-sm">
            <li>📍 1234 Budapest, Bútor u. 1.</li>
            <li>📞 +36 30 123 4567</li>
            <li>✉️ info@fullbutor.hu</li>
          </ul>
        </div>

      </div>
      
      {/* Copyright sáv */}
      <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
        <p>© {currentYear} Full Bútor Kft. Minden jog fenntartva.</p>
      </div>
    </footer>
  );
}