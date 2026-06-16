import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContentProvider } from "@/lib/content/local";
import { getImageUrl } from "@/lib/utils/image";

interface ExpeditionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const provider = getContentProvider();
  const expeditions = await provider.getExpeditions();
  return expeditions.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: ExpeditionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const provider = getContentProvider();
  const expeditions = await provider.getExpeditions();
  const expedition = expeditions.find((e) => e.slug === slug);

  if (!expedition) return { title: "Expedition Not Found" };

  return {
    title: expedition.title,
    description: expedition.excerpt,
  };
}

export default async function ExpeditionPage({ params }: ExpeditionPageProps) {
  const { slug } = await params;
  const provider = getContentProvider();
  const expeditions = await provider.getExpeditions();
  const expedition = expeditions.find((e) => e.slug === slug);

  if (!expedition) notFound();

  return (
    <article className="min-h-screen bg-mountain-deep">
      <div className="section-padding mx-auto max-w-4xl">
        <Link
          href="/#logbook"
          className="mb-8 inline-block text-xs uppercase tracking-[0.2em] text-summit-gold hover:text-summit-gold-light"
        >
          ← Back to Logbook
        </Link>

        <div className="relative mb-10 aspect-video overflow-hidden rounded-2xl">
          <Image
            src={getImageUrl(expedition.coverImage)}
            alt={expedition.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>

        <p className="text-xs uppercase tracking-[0.3em] text-summit-gold">
          {expedition.region} · {expedition.dates}
        </p>
        <h1 className="mt-4 font-display text-4xl text-snow md:text-5xl">
          {expedition.title}
        </h1>
        <p className="mt-2 text-sm text-snow-muted">
          {expedition.elevation.toLocaleString()}m
        </p>
        <p className="mt-8 text-lg leading-relaxed text-snow-muted">
          {expedition.story}
        </p>

        {expedition.gallery.length > 0 && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {expedition.gallery.map((img, i) => (
              <div key={i} className="relative aspect-video overflow-hidden rounded-xl">
                <Image
                  src={getImageUrl(img)}
                  alt={`${expedition.title} gallery ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 448px"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
