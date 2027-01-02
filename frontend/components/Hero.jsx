import Link from "next/link";

export default function Hero({
  title,
  subtitle,
  ctaLabel = "Get Started",
  ctaHref = "/login",
  imageSrc,
  imageAlt = "Hero visual",
}) {
  return (
    <section className="border-b border-neutral-200 bg-neutral-50 py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-semibold text-neutral-900">{title}</h1>
          <p className="mt-3 text-sm text-neutral-600">{subtitle}</p>
          <div className="mt-6">
            <Link
              href={ctaHref}
              className="inline-block rounded bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
            >
              {ctaLabel}
            </Link>
          </div>
        </div>

        {imageSrc ? (
          <div className="overflow-hidden rounded border border-neutral-300 bg-neutral-200">
            <img src={imageSrc} alt={imageAlt} className="h-60 w-full object-cover" />
          </div>
        ) : null}
      </div>
    </section>
  );
}