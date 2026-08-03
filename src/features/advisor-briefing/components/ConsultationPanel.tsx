import { useMutation } from '@tanstack/react-query'
import { useCallback, useEffect, useRef, useState } from 'react'
import { completeConsultation, createConsultation, saveMemo } from '../api/advisorApi'
import type { CompleteResponse, ConsultationAction } from '../model/types'
import styles from './ConsultationPanel.module.css'

const outcomeByAction: Record<string, string> = {
  'action-domain-next': 'DOCUMENTS_REQUESTED',
  'action-remittance': 'AUTO_REMITTANCE_EXPLAINED',
  'action-savings': 'SAVINGS_READINESS_REVIEWED',
  'action-rent': 'LIMITED_ACCOUNT_REQUIREMENTS_REVIEWED',
}

export function ConsultationPanel({
  customerId,
  briefingId,
  actions,
  selectedActionIds,
}: {
  customerId: string
  briefingId: string
  actions: ConsultationAction[]
  selectedActionIds: string[]
}) {
  const [memo, setMemo] = useState('')
  const [consultationId, setConsultationId] = useState<string>()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [completed, setCompleted] = useState<CompleteResponse>()
  const confirmRef = useRef<HTMLInputElement>(null)

  const ensureConsultation = useCallback(async () => {
    if (consultationId) return consultationId
    const consultation = await createConsultation(customerId, briefingId)
    setConsultationId(consultation.consultation_id)
    return consultation.consultation_id
  }, [briefingId, consultationId, customerId])

  const memoMutation = useMutation({
    mutationFn: async () => saveMemo(await ensureConsultation(), memo),
  })
  const completeMutation = useMutation({
    mutationFn: async () => {
      const id = await ensureConsultation()
      const outcomes = [...new Set(selectedActionIds.map((actionId) => outcomeByAction[actionId]).filter(Boolean))]
      return completeConsultation(id, outcomes, selectedActionIds)
    },
    onSuccess: (result) => { setCompleted(result); setDialogOpen(false) },
  })

  useEffect(() => {
    if (dialogOpen) confirmRef.current?.focus()
  }, [dialogOpen])

  if (completed) {
    return (
      <section className={styles.panel} aria-live="polite">
        <h2>상담 완료</h2>
        <div className={styles.success}>
          구조화된 상담 결과가 로드맵에 반영되었습니다.<br />
          후속 알림 상태: {completed.follow_up_status === 'CREATED' ? '앱 내 케어 생성' : '생성 없음'} · 실제 금융 실행: 발생하지 않음
        </div>
      </section>
    )
  }

  return (
    <section className={styles.panel}>
      <h2>상담 메모</h2>
      <p className={styles.hint}>상담 메모는 서비스 운영 목적으로만 저장되며 감사로그·분석·AI로 전송되지 않습니다.</p>
      <label htmlFor="consultation-memo" className="sr-only">상담 메모</label>
      <textarea
        id="consultation-memo"
        className={styles.textarea}
        maxLength={4000}
        value={memo}
        placeholder="상담 중 확인한 내용을 입력하세요. 고유식별정보와 계좌번호는 입력하지 마세요."
        onChange={(event) => setMemo(event.target.value)}
      />
      <div className={styles.footer}>
        <div aria-live="polite">
          {memoMutation.isSuccess && <span className={styles.status}>메모 저장 완료</span>}
          {memoMutation.isError && <span className={styles.error}>메모 저장에 실패했습니다.<button type="button" className={styles.retry} onClick={() => memoMutation.mutate()}>재시도</button></span>}
        </div>
        <div>
          <button type="button" className={styles.save} disabled={!memo.trim() || memoMutation.isPending} onClick={() => memoMutation.mutate()}>
            {memoMutation.isPending ? '저장 중…' : '메모 저장'}
          </button>{' '}
          <button type="button" className={styles.complete} disabled={selectedActionIds.length === 0} onClick={() => { setConfirmed(false); setDialogOpen(true) }}>상담 완료</button>
        </div>
      </div>
      <p className={styles.warning}>상담 완료는 송금·계좌 개설·상품 가입을 실행하거나 완료 상태로 만들지 않습니다.</p>
      {dialogOpen && (
        <div className={styles.dialogBackdrop} role="presentation">
          <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="complete-title">
            <h2 id="complete-title">상담 완료 전 확인</h2>
            <p>선택한 액션만 구조화 결과로 저장하고 로드맵·후속 알림에 반영합니다.</p>
            <div className={styles.checks}>
              {actions.filter((action) => selectedActionIds.includes(action.id)).map((action) => <div key={action.id}>✓ {action.title}</div>)}
            </div>
            <label className={`${styles.check} ${styles.confirmBox}`}>
              <input ref={confirmRef} type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} />
              고객에게 준비 단계이며 실제 금융 실행이 아님을 설명했습니다.
            </label>
            {completeMutation.isError && <p className={styles.error} role="alert">상담 완료 처리에 실패했습니다. 상태를 확인하고 다시 시도해 주세요.</p>}
            <div className={styles.dialogActions}>
              <button type="button" className={styles.cancel} onClick={() => setDialogOpen(false)}>취소</button>
              <button type="button" className={styles.complete} disabled={!confirmed || completeMutation.isPending} onClick={() => completeMutation.mutate()}>
                {completeMutation.isPending ? '반영 중…' : '확인하고 완료'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
