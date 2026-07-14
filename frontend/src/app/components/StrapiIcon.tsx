import React from "react";

// Csak azokat az ikonokat importáljuk be, amiket valóban használni szeretnénk!
import { 
  Award, 
  Hammer,
  Leaf,
  Clock,
  ShieldCheck,
  Handshake,
  HelpCircle, // Ezt használjuk majd általános "fallback" ikonként
  CircleUser,
  Users
} from "lucide-react";

// 1. Definiáljuk a fehérlistát (milyen ikonokat engedünk meg a Strapi-ból)
export const allowedIcons = {
  Award,
  Hammer,
  Leaf,
  Clock,
  ShieldCheck,
  Handshake,
  CircleUser,
  Users
} as const;

// TypeScript típus a megengedett ikon neveknek
export type AllowedIconName = keyof typeof allowedIcons;

export type StrapiIconProps = React.ComponentPropsWithoutRef<typeof HelpCircle> & {
  name?: string | null;
  fallback?: React.ComponentType<any>;
};

export default function StrapiIcon({ name, fallback: Fallback = HelpCircle, ...props }: StrapiIconProps) {
  if (!name) {
    return <Fallback {...props} />;
  }

  // Megnézzük, hogy a Strapi-ból jött string szerepel-e a fehérlistánkon
  const IconComponent = allowedIcons[name as AllowedIconName];

  if (!IconComponent) { 
    // a konzolban látni fogom, de a felhasználónak nem törik össze a UI.
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `[StrapiIcon Warning]: Az "${name}" ikon nincs regisztrálva a StrapiIcon.tsx fehérlistáján.`
      );
    }
    // Visszaadjuk a fallback ikont (alapértelmezetten a kérdőjelet)
    return <Fallback {...props} />;
  }

  // Ha minden szuper, rendereljük a megfelelő Lucide ikont a kapott props-okkal (méret, szín, stb.)
  return <IconComponent {...props} />;
}