import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useState } from 'react'
import { AdvisorApiError } from '../../../shared/api/http'
import { getBriefing } from '../api/advisorApi'
import { AdvisorShell } from '../components/AdvisorShell'
import { ConsultationPanel } from '../components/ConsultationPanel'
import { CustomerSearch } from '../components/CustomerSearch'
import { EvidenceDrawer } from '../components/EvidenceDrawer'
import { StatePanel } from '../components/StatePanel'
import type { AdvisorInfo, BriefingResponse, CustomerSearchItem } from '../model/types'
import styles from './AdvisorBriefingPage.module.css'

const nationalityLabels: Record<string, string> = { VN: '베트남', CN: '중국' }
const languageLabels: Record<string, string> = { vi: 'Tiếng Việt', zh: '简体中文' }
const goalLabels: Record<string, string> = {
  AUTO_REMITTANCE: '자동송금', START_SAVING: '저축 시작', LIMITED_ACCOUNT_REVIEW: '한도계좌 검토',
}
const readinessLabels = {
  READY_FOR_PREPARATION: '준비 상담 가능', NEEDS_INFORMATION: '추가 정보 필요', CONSULT_REQUIRED: '상담 확인 필요',
} as const
const sectionIcons: Record<string, string> = {
  identity: '☷', income: '▤', living: '⌂', remittance: '↔',
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(new Date(value)).replace(/\. /g, '.').replace(/\.$/, '')
}

function blockedError(customer: CustomerSearchItem) {
  const code = customer.consent_status === 'EXPIRED'
    ? 'ADVISOR_CONSENT_EXPIRED'
    : customer.consent_status === 'REVOKED'
      ? 'ADVISOR_CONSENT_REVOKED'
      : 'ADVISOR_CONSENT_REQUIRED'
  return new AdvisorApiError(403, code, '상담 조회 동의 상태를 확인해 주세요.')
}

export function AdvisorBriefingPage() {
  const queryClient = useQueryClient()
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerSearchItem>()
  const [advisor, setAdvisor] = useState<AdvisorInfo>()
  const [evidenceId, setEvidenceId] = useState<string>()
  const [selectedActions, setSelectedActions] = useState<string[]>([])
  const briefing = useQuery({
    queryKey: ['advisor', 'briefing', selectedCustomer?.customer_id],
    queryFn: ({ signal }) => getBriefing(selectedCustomer!.customer_id, signal),
    enabled: selectedCustomer?.consent_status === 'GRANTED',
    retry: (count, error) => error instanceof AdvisorApiError && error.status >= 500 && count < 1,
  })

  const selectCustomer = useCallback(async (customer: CustomerSearchItem) => {
    setSelectedCustomer(undefined)
    setEvidenceId(undefined)
    setSelectedActions([])
    await Promise.all([
      queryClient.cancelQueries({ queryKey: ['advisor', 'briefing'] }),
      queryClient.cancelQueries({ queryKey: ['advisor', 'evidence'] }),
    ])
    queryClient.removeQueries({ queryKey: ['advisor', 'briefing'] })
    queryClient.removeQueries({ queryKey: ['advisor', 'evidence'] })
    setSelectedCustomer(customer)
  }, [queryClient])

  const toggleAction = (id: string) => {
    setSelectedActions((current) => current.includes(id)
      ? current.filter((actionId) => actionId !== id)
      : [...current, id])
  }

  const search = <CustomerSearch onSelect={(customer) => void selectCustomer(customer)} onAdvisor={setAdvisor} />
  let content
  if (!selectedCustomer) content = <StatePanel kind="empty" />
  else if (selectedCustomer.consent_status !== 'GRANTED') content = <StatePanel kind="error" error={blockedError(selectedCustomer)} />
  else if (briefing.isPending) content = <StatePanel kind="loading" />
  else if (briefing.isError) content = <StatePanel kind="error" error={briefing.error} onRetry={() => void briefing.refetch()} />
  else if (briefing.data) content = (
    <BriefingDashboard
      briefing={briefing.data}
      selectedActions={selectedActions}
      onToggleAction={toggleAction}
      onEvidence={setEvidenceId}
    />
  )

  return (
    <AdvisorShell
      search={search}
      advisor={briefing.data?.advisor ?? advisor}
      consentGranted={briefing.data?.access.consent_status === 'GRANTED'}
    >
      {content}
      {briefing.data && evidenceId && (
        <EvidenceDrawer briefingId={briefing.data.briefing_id} evidenceId={evidenceId} onClose={() => setEvidenceId(undefined)} />
      )}
    </AdvisorShell>
  )
}

function BriefingDashboard({
  briefing,
  selectedActions,
  onToggleAction,
  onEvidence,
}: {
  briefing: BriefingResponse
  selectedActions: string[]
  onToggleAction: (id: string) => void
  onEvidence: (id: string) => void
}) {
  const [openScripts, setOpenScripts] = useState<string[]>([])
  const customer = briefing.customer
  return <>
    <section className={styles.headerCard} aria-labelledby="briefing-title">
      <span className={styles.mascot} aria-hidden="true">
        <img src="/assets/advisor-briefing/moa-mascot.png" alt="" />
      </span>
      <div className={styles.headline}>
        <h1 id="briefing-title">KB Global Bridge <span aria-hidden="true">|</span> 외국인 고객 상담 브리핑</h1>
        <div className={styles.accessSummary}>
          <span>[조회 동의 확인됨]</span>
          <span>{formatDateTime(briefing.updated_at)}</span>
          <span>조회 목적: 오늘 영업점 상담</span>
          <span>조회 범위: 신원·근로·주거·송금</span>
        </div>
      </div>
      <div className={styles.headlineMeta}>
        앱·서류·KB 거래 기반 자동 정리 <span aria-hidden="true">·</span> {formatDateTime(briefing.updated_at)} 업데이트
        <span aria-hidden="true"> · </span>동의 {briefing.access.consent_version} / {formatDateTime(briefing.access.expires_at)}까지
        {briefing.demo && <span className={styles.demo}>합성 데모</span>}
      </div>
      <div className={styles.customerMeta}>
        <Meta label="고객명" value={customer.display_name} />
        <Meta label="국적" value={nationalityLabels[customer.nationality_code] ?? customer.nationality_code} />
        <Meta label="선호 언어" value={languageLabels[customer.preferred_language] ?? customer.preferred_language} />
        <Meta label="체류자격" value={customer.stay_qualification} />
        <Meta label="체류 만료일" value={customer.stay_expires_on} />
        <Meta label="상담 목적" value={customer.consultation_goals.map((goal) => goalLabels[goal] ?? goal).join(' · ')} />
      </div>
    </section>

    <div className={styles.dashboard}>
      <div className={styles.left}>
        <section className={`${styles.panel} ${styles.factsPanel}`} aria-labelledby="customer-facts-title">
          <h2 id="customer-facts-title">고객 정보</h2>
          <p className={styles.sub}>검증된 문서·정착 컨텍스트와 합성 데모 뱅킹 데이터를 목적 범위 안에서 최소화했습니다.</p>
          <div className={styles.factGrid}>
            {briefing.sections.map((section) => <article className={styles.factCard} key={section.id}>
              <div className={styles.factTitle}><span className={styles.factIcon} aria-hidden="true">{sectionIcons[section.id] ?? section.display_order}</span>{section.title}</div>
              <ul className={styles.factList}>
                {section.facts.map((fact) => <li key={fact.id} className={fact.status === 'REVIEW_REQUIRED' ? styles.review : ''}>
                  <span aria-hidden="true">•</span><span><span className={styles.factLabel}>{fact.label}</span> {fact.value}</span>
                </li>)}
              </ul>
            </article>)}
          </div>
        </section>

        <section className={`${styles.panel} ${styles.actionsPanel}`} aria-labelledby="actions-title">
          <h2 id="actions-title">오늘 상담 액션</h2>
          <p className={styles.sub}>고객과 확인한 액션만 구조화 결과에 반영됩니다.</p>
          <div className={styles.actionGrid}>
            {briefing.actions.map((action) => <article className={styles.actionCard} key={action.id}>
              <label className={styles.actionTitle}><input type="checkbox" checked={selectedActions.includes(action.id)} onChange={() => onToggleAction(action.id)} /><span>{action.display_order}</span> {action.title}</label>
              <p className={styles.actionDesc}>{action.description}</p>
              <button type="button" className={styles.scriptButton} aria-expanded={openScripts.includes(action.id)} onClick={() => setOpenScripts((current) => current.includes(action.id) ? current.filter((id) => id !== action.id) : [...current, action.id])}>추천 멘트 보기</button>
              {openScripts.includes(action.id) && <div className={styles.script}>{action.recommended_script}</div>}
            </article>)}
          </div>
        </section>
      </div>

      <aside className={styles.right} aria-label="상담 지원 정보">
        <section className={`${styles.panel} ${styles.insightsPanel}`} aria-labelledby="insights-title">
          <h2 id="insights-title">상담 핵심 인사이트</h2>
          <div className={styles.insightList}>
            {briefing.insights.map((insight) => <article className={`${styles.insight} ${insight.status === 'REVIEW_REQUIRED' ? styles.insightReview : ''}`} key={insight.id}>
              <div className={styles.insightTitle}>[{insight.status === 'CONFIRMED' ? '확인' : '검토'}] {insight.title}</div>
              <div className={styles.insightReason} title={insight.reason}>{insight.reason} · {insight.source_type} · 기준 {insight.source_as_of}</div>
              <button type="button" className={styles.evidenceButton} onClick={() => onEvidence(insight.evidence_id)}>근거 보기</button>
            </article>)}
          </div>
        </section>

        <section className={`${styles.panel} ${styles.glossaryPanel}`} aria-labelledby="glossary-title">
          <div className={styles.sectionHeading}><h2 id="glossary-title">모국어 설명 카드</h2><span>음성 · 발음 가이드</span></div>
          <div className={styles.glossaryList}>{briefing.glossary.map((item) => <div className={styles.glossary} key={item.id} title={item.note}>
            <span className={styles.speaker} aria-hidden="true">◖</span><span className={styles.glossaryKo}>{item.korean}</span><span className={styles.glossaryTranslation}>{item.translated} <small>({item.pronunciation})</small></span>
          </div>)}</div>
        </section>

        <section className={`${styles.panel} ${styles.productsPanel}`} aria-labelledby="products-title">
          <div className={styles.sectionHeading}><h2 id="products-title">맞춤형 상품 추천</h2><span>가입 확정이 아닌 준비도</span></div>
          <div className={styles.productList}>{briefing.recommendations.map((recommendation) => (
            <button
              type="button"
              className={`${styles.product} ${recommendation.readiness_status === 'READY_FOR_PREPARATION' ? styles.productReady : ''}`}
              key={recommendation.id}
              onClick={() => onEvidence(recommendation.evidence_id)}
              aria-label={`${recommendation.product_name} 근거 보기`}
              title={`${recommendation.reason} · ${recommendation.source_type} · 기준 ${recommendation.source_as_of}`}
            >
              <span className={styles.productName}>{recommendation.product_name}</span>
              <span className={styles.productReason}>{recommendation.missing_requirements[0] ?? recommendation.reason} · 기준 {recommendation.source_as_of}</span>
              <span className={styles.readiness}>{readinessLabels[recommendation.readiness_status]}</span>
            </button>
          ))}</div>
        </section>

        <ConsultationPanel customerId={customer.customer_id} briefingId={briefing.briefing_id} actions={briefing.actions} selectedActionIds={selectedActions} />
      </aside>
    </div>
  </>
}

function Meta({ label, value }: { label: string; value: string }) {
  return <div><div className={styles.metaLabel}>{label}</div><div className={styles.metaValue}>{value}</div></div>
}
