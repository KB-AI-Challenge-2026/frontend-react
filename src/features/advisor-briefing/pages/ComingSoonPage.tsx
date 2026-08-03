import { AdvisorShell } from '../components/AdvisorShell'
import styles from './AdvisorBriefingPage.module.css'

export function ComingSoonPage({ title }: { title: string }) {
  return <AdvisorShell><section className={styles.state}><div className={styles.stateCard}><div className={styles.stateIcon}>◇</div><h1>{title}</h1><p>MVP에서는 상담 브리핑만 동작합니다. 이 메뉴는 P1에서 제공할 예정입니다.</p></div></section></AdvisorShell>
}
