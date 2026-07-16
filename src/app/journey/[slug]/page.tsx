import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContentProvider } from "@/lib/content/local";
import { getImageUrl } from "@/lib/utils/image";

interface JourneyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const provider = getContentProvider();
  const chapters = await provider.getJourneyChapters();
  return chapters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: JourneyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const provider = getContentProvider();
  const chapters = await provider.getJourneyChapters();
  const chapter = chapters.find((c) => c.slug === slug);

  if (!chapter) return { title: "Chapter Not Found" };

  return {
    title: chapter.title,
    description: chapter.excerpt,
  };
}

export default async function JourneyPage({ params }: JourneyPageProps) {
  const { slug } = await params;
  const provider = getContentProvider();
  const chapters = await provider.getJourneyChapters();
  const chapter = chapters.find((c) => c.slug === slug);

  if (!chapter) notFound();

  const storyParagraphs = chapter.story.split(/\n\n+/).filter(Boolean);

  return (
    <article className="min-h-screen bg-alpine-white">
      <div className="section-padding mx-auto max-w-4xl">
        <Link
          href="/#journey"
          className="mb-8 inline-block text-xs uppercase tracking-[0.2em] text-expedition-gold hover:text-expedition-gold-light"
        >
          ← Back to Journey
        </Link>

        <div className="relative mb-10 aspect-video overflow-hidden">
          <Image
            src={getImageUrl(chapter.image)}
            alt={chapter.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>

        <p className="text-xs uppercase tracking-[0.3em] text-expedition-gold">
          Chapter {String(chapter.index).padStart(2, "0")} · {chapter.subheading}
        </p>
        <h1 className="mt-4 font-display text-4xl text-slate-charcoal md:text-5xl">
          {chapter.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-mountain-blue">
          {chapter.excerpt}
        </p>

        <div className="mt-8 space-y-6">
          {storyParagraphs.map((paragraph, i) => (
            <p
              key={i}
              className="text-base leading-relaxed text-mountain-blue md:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {chapter.gallery.length > 0 && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {chapter.gallery.map((img, i) => (
              <div key={i} className="relative aspect-video overflow-hidden">
                <Image
                  src={getImageUrl(img)}
                  alt={`${chapter.title} gallery ${i + 1}`}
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
