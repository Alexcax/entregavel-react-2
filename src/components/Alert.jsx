const variants = {
  success: 'bg-emerald-100 text-emerald-950',
  error: 'bg-rose-100 text-rose-950',
  warning: 'bg-amber-100 text-amber-950',
}

export default function Alert({ variant = 'warning', children }) {
  return <p className={`rounded-lg px-4 py-3 ${variants[variant]}`}>{children}</p>
}
