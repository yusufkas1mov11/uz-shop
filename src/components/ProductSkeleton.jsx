// Yuklanish paytida ko'rsatiladigan skeleton
export default function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-card overflow-hidden">
      <div className="aspect-square skeleton" />
      <div className="p-3 space-y-2">
        <div className="h-4 skeleton rounded w-full" />
        <div className="h-4 skeleton rounded w-2/3" />
        <div className="h-5 skeleton rounded w-1/2 mt-3" />
        <div className="h-9 skeleton rounded-xl w-full mt-2" />
      </div>
    </div>
  )
}
