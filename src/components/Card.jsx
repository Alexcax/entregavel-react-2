export default function Card({ titulo, descricao, children }) {
  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">{titulo}</h2>
      {descricao && <p className="text-slate-600">{descricao}</p>}
      {children}
    </section>
  )
}
