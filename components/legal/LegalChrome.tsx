import { Footer } from '@/components/PostCard/Shared'
import styles from './legal.module.css'

export default function LegalChrome({
  kicker,
  children,
}: {
  kicker: string
  children: React.ReactNode
}) {
  return (
    <>
      <article className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.kicker}>{kicker}</p>
          {children}
        </div>
      </article>
      <Footer />
    </>
  )
}
