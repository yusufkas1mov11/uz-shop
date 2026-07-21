// Xatolik holati
export default function ErrorState({ onRetry }) {
  return (
    <div className="text-center py-20 px-4">
      <div className="text-6xl mb-4">⚠️</div>
      <h3 className="text-xl font-semibold mb-2">Xatolik yuz berdi</h3>
      <p className="text-gray-500 mb-6">
        Ma'lumotlarni yuklab bo'lmadi. json-server ishlab turganini tekshiring (port 3001).
      </p>
      {onRetry && (
        <button onClick={onRetry} className="px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition">
          Qayta urinish
        </button>
      )}
    </div>
  )
}
