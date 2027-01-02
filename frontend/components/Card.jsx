export default function Card({ title, description, image, action }) {
  return (
    <article className="flex flex-col rounded border border-neutral-300 bg-white p-4">
      {image ? (
        <div className="mb-3 h-40 w-full overflow-hidden rounded bg-neutral-200">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>
      ) : (
        <div className="mb-3 flex h-40 w-full items-center justify-center rounded bg-neutral-200 text-xs text-neutral-500">
          Image Placeholder
        </div>
      )}

      <h2 className="text-base font-semibold text-neutral-900">{title}</h2>
      <p className="mt-1.5 text-sm text-neutral-600">{description}</p>

      {action ? <div className="mt-4">{action}</div> : null}
    </article>
  );
}