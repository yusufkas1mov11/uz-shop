import EmptyState from '../components/EmptyState'

export default function NotFound() {
  return (
    <EmptyState
      icon="🔍"
      title="404 — Sahifa topilmadi"
      text="Siz qidirgan sahifa mavjud emas."
      action={{ to: '/', label: 'Bosh sahifaga' }}
    />
  )
}
