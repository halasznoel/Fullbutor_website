const STRAPI_URL = process.env.STRAPI_API_URL;
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

interface StrapiFetchOptions extends RequestInit {
  path: string;
}

export async function strapiFetch<T>({ path, ...options }: StrapiFetchOptions): Promise<T | null> {
  if (!STRAPI_URL) {
    console.error("Hiányzó STRAPI_API_URL környezeti változó!");
    return null;
  }

  try {
    const res = await fetch(`${STRAPI_URL}/api/${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
        ...options.headers,
      },
    });

    if (!res.ok) {
      console.error(`Strapi API hiba [${res.status}] az útvonalon: /api/${path}`);
      return null;
    }

    return await res.json();
  } catch (error) {
    console.error(`Hálózati hiba a Strapi elérése közben (/api/${path}):`, error);
    return null;
  }
}

export function getStrapiMedia(url: string | null | undefined): string {
  if (!url) return "";
  
  // Ha már eleve teljes URL (pl. Cloudinary-n vagy külső szerveren van), ne nyúljunk hozzá
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  
  // Egyébként hozzáfűzzük a Strapi URL-t (biztosítva a fallback-et a helyi Docker/Strapi címre)
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "http://127.0.0.1:1337";
  return `${strapiUrl}${url}`;
}