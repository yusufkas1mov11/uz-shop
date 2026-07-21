import { Link } from 'react-router-dom'

// Kategoriyalar gorizontal ro'yxati
export default function CategoryPills({ categories }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
      {categories.map((c) => (
        <Link
          key={c.id}
          to={`/category/${c.slug}`}
          className="shrink-0 flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl shadow-card hover:shadow-hover hover:text-primary transition font-medium text-sm"
        >
          <span className="text-lg">{c.icon}</span>
          {c.name}
        </Link>
      ))}
    </div>
  )
}
