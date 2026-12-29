// Business details shown across the page. Edit here to update every section at once.
export const site = {
  name: "Sakura Sushi",
  tagline: "Tradição japonesa, sabor incomparável",
  whatsappNumber: "5511999990000",
  phoneDisplay: "(11) 99999-0000",
  email: "reservas@sakurasushi.com.br",
  addressLines: ["Rua dos Pinheiros, 1240", "Pinheiros — São Paulo, SP", "CEP 05422-002"],
  mapsQuery: "Rua dos Pinheiros, 1240, Pinheiros, São Paulo",
  hours: [
    { days: "Terça a quinta", time: "19h00 — 23h00" },
    { days: "Sexta e sábado", time: "12h00 — 15h00 · 19h00 — 00h00" },
    { days: "Domingo", time: "12h00 — 16h00" },
    { days: "Segunda", time: "Fechado" },
  ],
  social: {
    instagram: "https://instagram.com/sakurasushi",
    facebook: "https://facebook.com/sakurasushi",
    tiktok: "https://tiktok.com/@sakurasushi",
  },
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const reservationLink = whatsappLink(
  "Olá! Gostaria de fazer uma reserva no Sakura Sushi.",
);

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;
