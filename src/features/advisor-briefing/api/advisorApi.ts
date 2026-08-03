import { requestJson } from '../../../shared/api/http'
import type {
  BriefingResponse,
  CompleteResponse,
  ConsultationResponse,
  CustomerSearchResponse,
  EvidenceResponse,
} from '../model/types'

export function searchCustomers(query: string, signal?: AbortSignal) {
  const params = new URLSearchParams({ query, limit: '10' })
  return requestJson<CustomerSearchResponse>(`/api/v1/advisor/customers?${params}`, { signal })
}

export function getBriefing(customerId: string, signal?: AbortSignal) {
  return requestJson<BriefingResponse>(
    `/api/v1/advisor/customers/${encodeURIComponent(customerId)}/briefing?purpose=BRANCH_CONSULTATION`,
    { signal },
  )
}

export function getEvidence(briefingId: string, evidenceId: string, signal?: AbortSignal) {
  return requestJson<EvidenceResponse>(
    `/api/v1/advisor/briefings/${briefingId}/evidence/${encodeURIComponent(evidenceId)}`,
    { signal },
  )
}

export function createConsultation(customerId: string, briefingId: string) {
  return requestJson<ConsultationResponse>(
    `/api/v1/advisor/customers/${encodeURIComponent(customerId)}/consultations`,
    { method: 'POST', body: JSON.stringify({ briefing_id: briefingId }) },
  )
}

export function saveMemo(consultationId: string, memo: string) {
  return requestJson<{ consultation_id: string; status: string; saved_at: string }>(
    `/api/v1/advisor/consultations/${consultationId}/memo`,
    {
      method: 'PUT',
      body: JSON.stringify({ memo, retention_class: 'CONSULTATION_SHORT' }),
    },
  )
}

export function completeConsultation(
  consultationId: string,
  outcomes: string[],
  actionIds: string[],
) {
  return requestJson<CompleteResponse>(
    `/api/v1/advisor/consultations/${consultationId}/complete`,
    {
      method: 'POST',
      body: JSON.stringify({
        outcomes,
        customer_confirmed_action_ids: actionIds,
        follow_up: {
          required: true,
          type: 'IN_APP_CARE',
          not_before: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        },
      }),
    },
  )
}
