import { delay, http, HttpResponse } from 'msw'
import { briefingFixture, evidenceFixture, searchResponse } from './fixtures'

export const handlers = [
  http.get('/api/v1/advisor/customers', () => HttpResponse.json(searchResponse)),
  http.get('/api/v1/advisor/customers/:customerId/briefing', async ({ params }) => {
    if (params.customerId === 'cust_demo_zh_002') await delay(180)
    return HttpResponse.json(briefingFixture(String(params.customerId), params.customerId === 'cust_demo_zh_002' ? 'Li Wei' : 'Nguyen Van Minh'))
  }),
  http.get('/api/v1/advisor/briefings/:briefingId/evidence/:evidenceId', () => HttpResponse.json(evidenceFixture)),
  http.post('/api/v1/advisor/customers/:customerId/consultations', () => HttpResponse.json({ consultation_id: '33333333-3333-3333-3333-333333333333', customer_id: 'cust_demo_vn_001', status: 'IN_PROGRESS', updated_at: '2026-08-03T01:00:00Z' })),
  http.put('/api/v1/advisor/consultations/:consultationId/memo', () => HttpResponse.json({ consultation_id: '33333333-3333-3333-3333-333333333333', status: 'SAVED', saved_at: '2026-08-03T01:01:00Z' })),
  http.post('/api/v1/advisor/consultations/:consultationId/complete', () => HttpResponse.json({ consultation_id: '33333333-3333-3333-3333-333333333333', status: 'COMPLETED', roadmap_updated: true, follow_up_status: 'CREATED', financial_execution_occurred: false, completed_at: '2026-08-03T01:02:00Z' })),
]
