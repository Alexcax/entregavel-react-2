import { useId } from 'react'

const variants = {
  default: 'border-slate-300 focus:border-indigo-700',
  error: 'border-rose-600 focus:border-rose-700',
}

export default function Input({ label, variant = 'default', ...props }) {
  const id = useId()

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">{label}</label>
      <input {...props} id={id} aria-invalid={variant === 'error'} className={`w-full rounded-lg border px-3 py-2 ${variants[variant]}`} />
    </div>
  )
}
