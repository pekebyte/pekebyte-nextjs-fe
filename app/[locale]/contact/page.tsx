import ContactClient from "./contact-client";
import type { Metadata } from "next";
import { Locale, buildAlternates } from "@/lib/i18n";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';

  const title = isEs ? "Contacta con Pekebyte — WordPress, React y plataformas web" : "Contact Pekebyte — WordPress, React & Web Platforms";
  const description = isEs
    ? "Habla con Pedro Molina sobre desarrollo WordPress y React, mantenimiento y evolución de plataformas web o liderazgo técnico externo."
    : "Discuss WordPress and React development, ongoing web platform maintenance or fractional technical leadership with Pedro Molina.";
  const keywords = isEs
    ? "contactar desarrollador, contratar desarrollador WordPress, contratar desarrollador React, mantenimiento web, liderazgo técnico"
    : "contact developer, hire WordPress developer, hire React developer, platform maintenance, fractional tech lead";
  const ogImageUrl = isEs ? "/metadata/contacto.jpg" : "/metadata/contacto.jpeg";

  return {
    title,
    description,
    keywords,
    alternates: buildAlternates("/contact", locale as Locale),
    openGraph: {
      title,
      description,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: title }],
    },
  };
}

export default function Contact({ params }: Props) {
  return <ContactClient params={params} />;
}