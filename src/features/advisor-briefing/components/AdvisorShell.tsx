import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import type { AdvisorInfo } from '../model/types'
import styles from './AdvisorShell.module.css'

const navItems: ReadonlyArray<{ to: string; icon: string; label: string; live?: boolean }> = [
  { to: '/briefing', icon: '▥', label: '상담 브리핑', live: true },
  { to: '/briefing/documents', icon: '▣', label: '고객 서류' },
  { to: '/briefing/roadmap', icon: '◨', label: '금융 로드맵' },
  { to: '/briefing/follow-ups', icon: '◕', label: '후속 알림' },
  { to: '/briefing/settings', icon: '⚙', label: '설정' },
]

export function AdvisorShell({
  search,
  advisor,
  consentGranted = false,
  children,
}: {
  search?: ReactNode
  advisor?: AdvisorInfo
  consentGranted?: boolean
  children: ReactNode
}) {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar} aria-label="주 메뉴">
        <div className={styles.brand}><span className={styles.brandMark}>Kb</span><span>KB국민은행</span></div>
        <p className={styles.product}>고객 금융 상담 대시보드</p>
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              <span aria-hidden="true">{item.icon}</span><span>{item.label}</span>
              {!item.live && <span className={styles.soon}>준비 중</span>}
            </NavLink>
          ))}
        </nav>
        <div className={styles.advisorCard} aria-label="상담원 정보">
          <div className={styles.avatar} aria-hidden="true">👩🏻‍💼</div>
          <div>
            <div className={styles.advisorName}>{advisor ? `${advisor.display_name} 행원` : '상담원 정보 대기'}</div>
            <div className={styles.branch}>{advisor ? `${advisor.demo ? '합성 데모 · ' : ''}${advisor.branch_name}` : '고객 검색 후 확인'}</div>
          </div>
        </div>
      </aside>
      <main className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.searchSlot}>{search}</div>
          <div className={styles.topActions}>
            <span className={styles.consentBadge}>{consentGranted ? '조회 동의 확인됨' : '조회 동의 확인'}</span>
            <button type="button" className={styles.notification} aria-label="알림 1건" title="알림">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></svg>
              <span aria-hidden="true" />
            </button>
            <span>{advisor ? `${advisor.display_name} 행원 · ${advisor.branch_name}` : '상담원 정보 대기'}</span>
          </div>
        </header>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  )
}
