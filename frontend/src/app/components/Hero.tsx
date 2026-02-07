import Link from 'next/link';

export default function Hero() {
  return (
    <div className="max-w-[1920px] mx-auto">
      {/* A Rács (Grid) konténer: Mobilon 1 oszlop, nagy képernyőn 12 oszlopos beosztás */}
      <div className="grid grid-cols-1 md:grid-cols-12 h-auto md:h-[600px]">
        
        {/* 1. BAL OLDALI NAGY BLOKK (Konyhakép) - 7 egység széles */}
        <div className="relative md:col-span-7 h-[400px] md:h-full bg-gray-100 group overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1600" 
            alt="Modern konyha" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute bottom-0 left-0 p-8 md:p-12 bg-gradient-to-t from-black/70 to-transparent w-full">
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              A bútor lelke <br /> nálunk születik...
            </h2>
          </div>
        </div>

        {/* 2. JOBB OLDALI SZEKCIÓ - 5 egység széles */}
        <div className="md:col-span-5 grid grid-rows-2 h-[400px] md:h-full">
          
          {/* Jobb Felső: Szöveges blokk (Beige háttér) */}
          <div className="bg-[#bcaaa4] p-8 flex flex-col justify-center items-center text-center">
            <p className="text-white text-lg font-medium mb-2">évente</p>
            <h3 className="text-5xl md:text-6xl font-bold text-white mb-2">25 000</h3>
            <p className="text-white text-xl md:text-2xl font-light">
              családnak szerzünk <br /> örömet
            </p>
          </div>

          {/* Jobb Alsó: Két kisebb blokk egymás mellett */}
          <div className="grid grid-cols-2">
            
            {/* Bal kicsi: Irodabútor */}
            <div className="relative group overflow-hidden bg-gray-800">
               <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800" 
                alt="Iroda" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute bottom-4 left-4">
                 <p className="text-white font-medium">Falpanelek irodákba</p>
              </div>
            </div>

            {/* Jobb kicsi: Világos doboz gombbal */}
            <div className="bg-gray-100 p-6 flex flex-col justify-center">
              <h4 className="text-xl font-bold text-gray-900 mb-2">Ikea</h4>
              <p className="text-sm text-gray-600 mb-4">vázakkal kompatibilis bútorfrontok</p>
              <Link href="/#szolgaltatasok">
                <button className="border border-gray-400 text-gray-700 px-4 py-1 rounded-full text-sm hover:bg-gray-900 hover:text-white transition-colors">
                  részletek
                </button>
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}