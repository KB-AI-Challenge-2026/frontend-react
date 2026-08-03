import { AdvisorApiError } from '../../../shared/api/http'
import styles from '../pages/AdvisorBriefingPage.module.css'

const errorMessages: Record<string, { title: string; body: string }> = {
  ADVISOR_AUTHENTICATION_REQUIRED: { title: '상담원 인증이 필요합니다', body: '운영 인증 어댑터가 없어 접근을 차단했습니다.' },
  ADVISOR_ACCESS_DENIED: { title: '조회 권한이 없습니다', body: '현재 지점과 역할로는 이 고객을 조회할 수 없습니다.' },
  ADVISOR_CONSENT_REQUIRED: { title: '상담 조회 동의가 없습니다', body: '고객의 상담 조회 동의를 먼저 확인해 주세요.' },
  ADVISOR_CONSENT_EXPIRED: { title: '상담 조회 동의가 만료되었습니다', body: '고객에게 새로운 상담 조회 동의를 요청해 주세요.' },
  ADVISOR_CONSENT_REVOKED: { title: '상담 조회 동의가 철회되었습니다', body: '철회된 고객 정보는 더 이상 표시하지 않습니다.' },
  CUSTOMER_NOT_FOUND: { title: '고객을 찾지 못했습니다', body: '검색 결과를 다시 확인해 주세요.' },
  CONSULTATION_ALREADY_COMPLETED: { title: '이미 완료된 상담입니다', body: '중복 완료 요청은 반영하지 않았습니다.' },
}

export function StatePanel({
  kind,
  error,
  onRetry,
}: {
  kind: 'empty' | 'loading' | 'error'
  error?: Error | null
  onRetry?: () => void
}) {
  if (kind === 'loading') {
    return <div aria-label="브리핑 불러오는 중"><div className={styles.skeleton} /><div className={styles.skeleton} /><div className={styles.skeleton} /></div>
  }
  const apiError = error instanceof AdvisorApiError ? error : null
  const copy = apiError ? errorMessages[apiError.code] : null
  const title = kind === 'empty' ? '고객을 검색해 상담을 시작하세요' : copy?.title ?? '브리핑을 불러오지 못했습니다'
  const body = kind === 'empty'
    ? '고객명 또는 고객번호로 검색하면 동의 상태를 먼저 확인합니다.'
    : copy?.body ?? (apiError?.status && apiError.status >= 500 ? '서버 연결 상태를 확인한 뒤 다시 시도해 주세요.' : apiError?.message ?? '잠시 후 다시 시도해 주세요.')
  return (
    <section className={styles.state} role={kind === 'error' ? 'alert' : undefined}>
      <div className={styles.stateCard}>
        <div className={styles.stateIcon} aria-hidden="true">{kind === 'empty' ? '⌕' : '!'}</div>
        <h1>{title}</h1><p>{body}</p>
        {onRetry && <button type="button" className={styles.retry} onClick={onRetry}>다시 시도</button>}
      </div>
    </section>
  )
}
