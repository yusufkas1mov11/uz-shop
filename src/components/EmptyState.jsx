import { Link } from 'react-router-dom'

// Bo'sh holat — savat bo'sh, natija topilmadi va h.k.
export default function EmptyState({ icon = '📭', title, text, action }) {
  return (
    <div className="text-center py-20 px-4">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      {text && <p className="text-gray-500 mb-6">{text}</p>}
      {action && (
        <Link to={action.to} className="inline-block px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition">
          {action.label}
        </Link>
      )}
    </div>
  )
}
