interface FooterProps {
  data: {
    site_title: string;
    navbar_button_text: string;
    footer_description: string;
    footer_address: string;
    footer_phone: string;
    footer_email: string;
  }
}
export default function Footer({ data }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Bal oldal: Cím és Leírás */}
        <div>
          <h2 className="text-2xl font-bold mb-6">
             {/* Megint a biztonsági ellenőrzés: data?.mezo */}
             {data?.site_title}
          </h2>
          <p className="text-gray-400 leading-relaxed max-w-sm">
            {data?.footer_description}
          </p>
        </div>

        {/* Jobb oldal: Kapcsolat */}
        <div className="flex flex-col gap-4 text-gray-400">
          <h3 className="text-white font-bold mb-2">Kapcsolat</h3>
          <p>📍 {data?.footer_address}</p>
          <p>📞 {data?.footer_phone}</p>
          <p>✉️ {data?.footer_email}</p>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        &copy; 2024 {data?.site_title}. Minden jog fenntartva.
      </div>
    </footer>
  );
}