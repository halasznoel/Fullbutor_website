import Link from "next/link";

export default function ContactCTA() {
  return (
    <div className="bg-gray-50 my-20 py-16 px-6 rounded-2xl text-center">
      <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-6">
        Megvalósítjuk elképzeléseit!
      </h2>
      <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-10 font-light">
        Minden bútorunk egyedi méretben és stílusban készül. 
        Vegye fel velünk a kapcsolatot!
      </p>
      
      <Link 
        href="/kapcsolat" 
        className="inline-block bg-gray-900 text-white px-8 py-4 rounded-full font-medium 
                   transition-all duration-300 hover:bg-gray-700 hover:scale-105 hover:shadow-lg"
      >
        Kapcsolatfelvétel →
      </Link>
    </div>
  );
}