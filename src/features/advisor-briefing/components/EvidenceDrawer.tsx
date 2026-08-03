import { useQuery } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { getEvidence } from '../api/advisorApi'
import styles from './EvidenceDrawer.module.css'

export function EvidenceDrawer({
  briefingId,
  evidenceId,
  onClose,
}: {
  briefingId: string
  evidenceId: string
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const query = useQuery({
    queryKey: ['advisor', 'evidence', briefingId, evidenceId],
    queryFn: ({ signal }) => getEvidence(briefingId, evidenceId, signal),
  })
  useEffect(() => {
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div className={styles.backdrop} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <aside className={styles.drawer} role="dialog" aria-modal="true" aria-labelledby="evidence-title">
        <div className={styles.top}>
          <h2 id="evidence-title">근거 보기</h2>
          <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label="근거 닫기">×</button>
        </div>
        {query.isPending && <p className={styles.loading}>마스킹된 근거를 불러오는 중…</p>}
        {query.isError && <div className={styles.error} role="alert"><p>근거를 불러오지 못했습니다.</p><button type="button" onClick={() => query.refetch()}>다시 시도</button></div>}
        {query.data && <>
          <span className={styles.status}>{query.data.verification_status}</span>
          <h3>{query.data.title}</h3>
          <div className={styles.excerpt}>{query.data.masked_excerpt}</div>
          <dl className={styles.meta}>
            <div><dt>근거 유형</dt><dd>{query.data.source_type}</dd></div>
            <div><dt>기준일</dt><dd>{query.data.source_as_of}</dd></div>
            <div><dt>확인 상태</dt><dd>{query.data.verification_status}</dd></div>
          </dl>
          <p className={styles.notice}>{query.data.disclaimer}</p>
        </>}
      </aside>
    </div>
  )
}
