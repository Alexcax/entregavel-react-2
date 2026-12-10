const variants = {
  primary: 'bg-indigo-700 text-white hover:bg-indigo-800',
  danger: 'bg-rose-700 text-white hover:bg-rose-800',
}

export default function Button({ variant = 'primary', children, ...props }) {
  return (
    <button type="button" {...props} className={`rounded-lg px-4 py-2 font-semibold focus-visible:ring-2 focus-visible:ring-indigo-500 ${variants[variant]}`}>
      {children}
    </button>
  )
}
