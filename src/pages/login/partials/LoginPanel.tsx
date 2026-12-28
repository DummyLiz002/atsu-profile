import { motion } from 'motion/react'
import { Button } from '../../../components/ui/Button'
import { useSignIn } from '../useSignIn'

export function LoginPanel() {
  const { status, error, signIn, retry } = useSignIn()

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex w-full max-w-90 flex-col gap-6 rounded-xl bg-paper-light p-8 shadow-card"
    >
      <h1 className="font-display text-[2.375rem] leading-none font-semibold">Masuk</h1>
      {status === 'unprepared' ? (
        <Button onClick={retry} className="w-full">
          Coba lagi
        </Button>
      ) : (
        <Button onClick={signIn} disabled={status !== 'ready'} aria-busy={status === 'preparing'} className="w-full">
          {status === 'preparing' ? 'Menyambung…' : 'Masuk dengan Google'}
        </Button>
      )}
      {error !== null && (
        <p role="alert" className="text-danger">
          {error}
        </p>
      )}
    </motion.section>
  )
}
