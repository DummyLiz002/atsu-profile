import { Button } from '../../../components/ui/Button'

export function LoadFailed({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="absolute inset-x-0 bottom-16 flex flex-col items-center gap-4 px-6 text-center" role="alert">
      <p className="text-lg">Link belum bisa dimuat.</p>
      <Button onClick={onRetry}>Coba lagi</Button>
    </div>
  )
}
