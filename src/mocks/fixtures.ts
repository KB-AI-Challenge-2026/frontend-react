import type { BriefingResponse, CustomerSearchResponse, EvidenceResponse } from '../features/advisor-briefing/model/types'

export const searchResponse: CustomerSearchResponse = {
  advisor: { advisor_id: 'advisor-demo-001', display_name: '김지혜', branch_id: 'branch-gangnam', branch_name: '강남지점', demo: true },
  items: [
    { customer_id: 'cust_demo_vn_001', masked_customer_number: '2026-****-0001', display_name: 'Nguyen V** M***', nationality_code: 'VN', preferred_language: 'vi', consent_status: 'GRANTED' },
    { customer_id: 'cust_demo_zh_002', masked_customer_number: '2026-****-0002', display_name: 'Li W**', nationality_code: 'CN', preferred_language: 'zh', consent_status: 'GRANTED' },
    { customer_id: 'cust_demo_expired_003', masked_customer_number: '2026-****-0003', display_name: 'Tran T** L**', nationality_code: 'VN', preferred_language: 'vi', consent_status: 'EXPIRED' },
  ],
}

export function briefingFixture(customerId = 'cust_demo_vn_001', name = 'Nguyen Van Minh'): BriefingResponse {
  return {
    briefing_id: customerId === 'cust_demo_vn_001' ? '11111111-1111-1111-1111-111111111111' : '22222222-2222-2222-2222-222222222222',
    advisor: searchResponse.advisor,
    demo: true,
    access: { consent_status: 'GRANTED', purpose: 'BRANCH_CONSULTATION', scope: ['PROFILE', 'ROADMAP'], consent_version: 'advisor-briefing-v1', granted_at: '2026-07-31T04:00:00Z', expires_at: '2026-08-31T14:59:59Z' },
    customer: { customer_id: customerId, display_name: name, nationality_code: customerId.includes('zh') ? 'CN' : 'VN', preferred_language: customerId.includes('zh') ? 'zh' : 'vi', stay_qualification: 'E-9', stay_expires_on: '2027-02-12', consultation_goals: ['AUTO_REMITTANCE', 'START_SAVING'] },
    sections: [{ id: 'income', display_order: 1, title: '근로 · 소득', icon: 'work', facts: [{ id: 'payday', label: '급여', value: '월 2,***,***원 · 매월 25일', status: 'CONFIRMED', source_type: 'VERIFIED_DOCUMENT', source_as_of: '2026-07-31' }] }],
    insights: [{ id: 'insight-payday', display_order: 1, title: '정기 급여 유입 패턴', status: 'CONFIRMED', reason: '확인된 급여일과 최근 입금 주기가 일치합니다.', source_type: 'VERIFIED_DOCUMENT', source_as_of: '2026-07-31', evidence_id: 'ev-payday' }],
    glossary: [{ id: 'g1', korean: '한도계좌', translated: 'Tài khoản giới hạn', pronunciation: '한-도 계-좌', note: '거래 한도가 있는 계좌' }],
    recommendations: [{ id: 'product-wise', display_order: 1, product_name: 'KB WISE 해외송금 준비', readiness_status: 'READY_FOR_PREPARATION', status: 'CONFIRMED', reason: '반복 송금 목표를 확인했습니다.', met_requirements: ['송금 목표'], missing_requirements: [], source_type: 'KB_OFFICIAL_PRODUCT_GUIDE', source_as_of: '2026-07-31', evidence_id: 'ev-product-wise' }],
    actions: [
      { id: 'action-remittance', display_order: 1, title: '자동송금 설정 설명', description: '반복 송금일 기준 준비 절차 안내', recommended_script: '최종 확인 뒤 별도 신청합니다.', status: 'PREPARATION_ONLY' },
      { id: 'action-savings', display_order: 2, title: '적금 준비 조건 안내', description: '급여일 기반 납입일 후보 설명', recommended_script: '가입 가능 확정이 아닙니다.', status: 'PREPARATION_ONLY' },
    ],
    updated_at: '2026-07-31T13:21:00Z',
  }
}

export const evidenceFixture: EvidenceResponse = {
  briefing_id: '11111111-1111-1111-1111-111111111111', evidence_id: 'ev-payday', title: '근로계약·급여일 근거', source_type: 'VERIFIED_DOCUMENT', verification_status: 'CONFIRMED', source_as_of: '2026-07-31', masked_excerpt: '급여일 매월 **일 · 금액 마스킹', disclaimer: '마스킹된 최소 근거입니다.',
}
