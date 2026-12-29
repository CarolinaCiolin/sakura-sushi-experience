import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";

import ambiente from "@/assets/ambiente.jpg";
import combinado from "@/assets/combinado-especial.jpg";
import chirashi from "@/assets/galeria-chirashi.jpg";
import gunkan from "@/assets/galeria-gunkan.jpg";
import nigiri from "@/assets/galeria-nigiri.jpg";
import sobremesa from "@/assets/galeria-sobremesa.jpg";
import tataki from "@/assets/galeria-tataki.jpg";
import uramaki from "@/assets/galeria-uramaki.jpg";
import hero from "@/assets/hero-sushi.jpg";
import sashimi from "@/assets/sashimi-premium.jpg";
import temaki from "@/assets/temaki-artesanal.jpg";
import {
  FacebookIcon,
  InstagramIcon,
  SakuraMark,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/site/icons";
import { Button } from "@/components/ui/button";
import { mapsLink, reservationLink, site, whatsappLink } from "@/lib/site";

const description =
  "Tradição japonesa, sabor incomparável. Sashimi, combinados e temakis artesanais preparados com ingredientes importados do Japão. Reserve sua mesa.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sakura Sushi — Restaurante japonês premium" },
      { name: "description", content: description },
      { property: "og:title", content: "Sakura Sushi — Restaurante japonês premium" },
      { property: "og:description", content: description },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navLinks = [
  { href: "#especialidades", label: "Especialidades" },
  { href: "#sobre", label: "Sobre nós" },
  { href: "#galeria", label: "Galeria" },
  { href: "#localizacao", label: "Localização" },
];

const specialties = [
  {
    image: sashimi,
    name: "Sashimi Premium",
    description:
      "Cortes generosos de atum bluefin, salmão e hamachi, selecionados diariamente e servidos na temperatura ideal.",
  },
  {
    image: combinado,
    name: "Combinado Especial",
    description:
      "A seleção do chef: niguiris, uramakis e sashimis em uma composição pensada para ser compartilhada.",
  },
  {
    image: temaki,
    name: "Temaki Artesanal",
    description:
      "Enrolado na hora com nori crocante de Ariake, arroz temperado na medida e recheios frescos.",
  },
];

const gallery = [
  { image: nigiri, alt: "Niguiris de salmão maçaricado" },
  { image: uramaki, alt: "Uramaki com abacate e tobiko" },
  { image: chirashi, alt: "Chirashi com peixes variados e ikura" },
  { image: tataki, alt: "Tataki de atum em crosta de gergelim" },
  { image: gunkan, alt: "Gunkan de ikura e uni" },
  { image: sobremesa, alt: "Mochi de matcha e sakura" },
];

const socials = [
  { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: site.social.tiktok, label: "TikTok", Icon: TikTokIcon },
];

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-6 font-display text-4xl leading-[1.1] font-light text-balance sm:text-5xl md:text-6xl">
        {title}
      </h2>
    </div>
  );
}

export function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-6 md:px-10 lg:flex lg:justify-between">
          <a href="#inicio" className="flex min-w-0 items-center gap-3">
            <SakuraMark className="size-6 shrink-0 text-primary" />
            <span className="font-display text-base tracking-[0.14em] whitespace-nowrap uppercase sm:text-lg sm:tracking-[0.2em]">
              {site.name}
            </span>
          </a>
          <nav aria-label="Principal" className="hidden items-center gap-10 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-[0.22em] text-foreground/75 uppercase transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <Button asChild variant="ghostLine" className="h-11 shrink-0 px-5">
            <a href={reservationLink} target="_blank" rel="noopener noreferrer">
              Reservar
            </a>
          </Button>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="inicio" className="relative flex min-h-svh items-center">
          <img
            src={hero}
            alt="Seleção de niguiris sobre pedra escura, com ramo de cerejeira ao fundo"
            width={1920}
            height={1088}
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-[78%_center]"
          />
          <div className="absolute inset-0 bg-hero-overlay" />
          <div className="absolute inset-0 bg-fade-bottom" />

          <div className="relative mx-auto w-full max-w-7xl px-6 pt-32 pb-24 md:px-10">
            <div className="max-w-2xl">
              <p className="eyebrow animate-rise">Restaurante japonês · São Paulo</p>
              <h1 className="animate-rise mt-8 font-display text-6xl leading-[0.95] font-extralight tracking-tight [animation-delay:120ms] sm:text-7xl md:text-8xl lg:text-9xl">
                Sakura
                <span className="block text-primary italic">Sushi</span>
              </h1>
              <p className="animate-rise mt-8 max-w-md text-lg leading-relaxed text-foreground/85 [animation-delay:240ms] md:text-xl">
                {site.tagline}
              </p>
              <div className="animate-rise mt-12 flex flex-wrap items-center gap-4 [animation-delay:360ms]">
                <Button asChild variant="reserve" size="xl">
                  <a href={reservationLink} target="_blank" rel="noopener noreferrer">
                    Fazer Reserva
                  </a>
                </Button>
                <Button asChild variant="ghostLine" size="xl">
                  <a href="#especialidades">Conhecer o menu</a>
                </Button>
              </div>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="absolute right-6 bottom-28 hidden font-display text-2xl tracking-[0.5em] text-foreground/40 [writing-mode:vertical-rl] md:right-10 lg:block"
          >
            桜寿司
          </span>
        </section>

        {/* Especialidades */}
        <section id="especialidades" className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
          <SectionHeading eyebrow="Especialidades" title="O melhor da casa, preparado à sua frente" />
          <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-3 md:gap-8 lg:gap-12">
            {specialties.map((item, index) => (
              <article key={item.name} className="group">
                <div className="overflow-hidden bg-card">
                  <img
                    src={item.image}
                    alt={item.name}
                    width={1024}
                    height={1280}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-8 flex items-baseline gap-4">
                  <span className="font-display text-sm text-primary">0{index + 1}</span>
                  <h3 className="font-display text-3xl font-normal">{item.name}</h3>
                </div>
                <p className="mt-4 leading-relaxed text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Sobre nós */}
        <section id="sobre" className="bg-surface">
          <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 md:px-10 md:py-40 lg:grid-cols-2 lg:gap-24">
            <div className="relative">
              <img
                src={ambiente}
                alt="Balcão de hinoki do Sakura Sushi, iluminado por lanternas de papel"
                width={1024}
                height={1280}
                loading="lazy"
                className="relative z-10 aspect-[4/5] w-full object-cover shadow-soft"
              />
              <div className="absolute -right-5 -bottom-5 hidden size-48 border border-primary/40 md:block" />
            </div>
            <div>
              <SectionHeading eyebrow="Sobre nós" title="Três gerações dedicadas à arte do sushi" />
              <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p>
                  O Sakura Sushi nasceu de uma receita de família. Há mais de quarenta anos, o
                  mesmo cuidado com o arroz, o corte e o tempo de cada peixe é passado de pai
                  para filho — e hoje é servido, peça por peça, no nosso balcão.
                </p>
                <p>
                  Trabalhamos com ingredientes importados diretamente do Japão: atum do mercado
                  de Toyosu, nori de Ariake, wasabi fresco de Shizuoka e shoyu envelhecido em
                  barris de cedro. O restante é silêncio, técnica e respeito pelo produto.
                </p>
              </div>
              <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-border pt-10">
                {[
                  { value: "40+", label: "anos de tradição" },
                  { value: "3", label: "gerações de itamae" },
                  { value: "12", label: "lugares no balcão" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-display text-4xl text-primary md:text-5xl">{stat.value}</dt>
                    <dd className="mt-2 text-sm text-muted-foreground">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Galeria */}
        <section id="galeria" className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
          <SectionHeading eyebrow="Galeria" title="Cada prato, uma composição" />
          <ul className="mt-16 grid grid-cols-2 gap-3 md:mt-24 md:grid-cols-3 md:gap-5">
            {gallery.map((photo) => (
              <li key={photo.alt} className="group overflow-hidden bg-card">
                <img
                  src={photo.image}
                  alt={photo.alt}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              </li>
            ))}
          </ul>
        </section>

        {/* Localização e horário */}
        <section id="localizacao" className="bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
            <SectionHeading eyebrow="Localização e horário" title="Esperamos por você" />
            <div className="mt-16 grid gap-px overflow-hidden border border-border bg-border md:mt-24 lg:grid-cols-2">
              <div className="bg-surface p-8 md:p-14">
                <MapPin className="size-5 text-primary" strokeWidth={1.25} />
                <h3 className="mt-6 font-display text-3xl">Endereço</h3>
                <address className="mt-6 space-y-1 text-lg leading-relaxed text-muted-foreground not-italic">
                  {site.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 border-b border-primary/50 pb-1 text-xs font-medium tracking-[0.22em] text-primary uppercase transition-colors hover:border-primary"
                >
                  Como chegar
                  <ArrowUpRight className="size-4" strokeWidth={1.5} />
                </a>
                <div className="mt-12 flex items-center gap-3 border-t border-border pt-8 text-muted-foreground">
                  <Phone className="size-4 shrink-0 text-primary" strokeWidth={1.25} />
                  <a
                    href={`tel:+${site.whatsappNumber}`}
                    className="transition-colors hover:text-foreground"
                  >
                    {site.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="bg-surface p-8 md:p-14">
                <Clock className="size-5 text-primary" strokeWidth={1.25} />
                <h3 className="mt-6 font-display text-3xl">Horário de funcionamento</h3>
                <dl className="mt-6 divide-y divide-border">
                  {site.hours.map((row) => (
                    <div
                      key={row.days}
                      className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4"
                    >
                      <dt className="text-lg">{row.days}</dt>
                      <dd className="text-muted-foreground">{row.time}</dd>
                    </div>
                  ))}
                </dl>
                <Button asChild variant="reserve" size="xl" className="mt-10 w-full sm:w-auto">
                  <a href={reservationLink} target="_blank" rel="noopener noreferrer">
                    Fazer Reserva
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="flex flex-col items-center gap-10 text-center">
            <SakuraMark className="size-8 text-primary" />
            <p className="font-display text-2xl tracking-[0.22em] uppercase">{site.name}</p>
            <p className="max-w-sm text-muted-foreground">{site.tagline}</p>
            <ul className="flex items-center gap-4">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-12 items-center justify-center rounded-full border border-border text-foreground/80 transition-colors hover:border-primary hover:text-primary"
                  >
                    <Icon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
            <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-foreground">
              {site.email}
            </a>
          </div>
        </div>
      </footer>

      <a
        href={whatsappLink("Olá! Vim pelo site do Sakura Sushi.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar pelo WhatsApp"
        className="fixed right-5 bottom-5 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-soft transition-transform duration-300 hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden md:right-8 md:bottom-8"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  );
}
