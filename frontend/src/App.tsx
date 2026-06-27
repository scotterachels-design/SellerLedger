export default function App() {
  return (
    <main className="min-h-screen bg-slate-100 p-8 text-slate-900">
      <section className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-600">
          SellerLedger Setup Check
        </p>

        <h1 className="text-2xl font-bold">
          Tailwind is working!
        </h1>

        <p className="mt-4 text-lg text-slate-600">
          This page is styled with Tailwind utility classes. The white card,
          rounded corners, soft shadow, spacing, and colors are all coming from
          className values in the JSX.
        </p>

        <button className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-blue-700">
          I have achieved styling
        </button>
      </section>
    </main>
  )
}