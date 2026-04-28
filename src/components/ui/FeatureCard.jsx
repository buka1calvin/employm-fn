export function FeatureCard({ title, description, endpoints }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm text-slate-600">{description}</p>

      <div className="mt-4 space-y-2">
        {endpoints.map((endpoint) => (
          <div
            key={endpoint}
            className="rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700"
          >
            {endpoint}
          </div>
        ))}
      </div>
    </article>
  )
}
