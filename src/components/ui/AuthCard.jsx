export function AuthCard({
  title,
  subtitle,
  fields,
  submitLabel,
  helperText,
  formData = {},
  onFieldChange,
  onSubmit,
  isLoading = false,
}) {
  return (
    <section className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 text-sm text-slate-600">{subtitle}</p>

      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        {fields.map((field) => (
          <label key={field.name} className="block text-sm">
            <span className="mb-1.5 block font-medium text-slate-700">
              {field.label}
            </span>
            <input
              name={field.name}
              type={field.type}
              value={formData[field.name] ?? ''}
              onChange={onFieldChange}
              placeholder={field.placeholder}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />
          </label>
        ))}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 font-semibold text-white transition hover:bg-indigo-500"
        >
          {isLoading ? 'Please wait...' : submitLabel}
        </button>
      </form>

      <p className="mt-4 text-xs text-slate-500">{helperText}</p>
    </section>
  )
}
