export type ConsentStatus = 'GRANTED' | 'NOT_GRANTED' | 'EXPIRED' | 'REVOKED'
export type VerificationStatus = 'CONFIRMED' | 'REVIEW_REQUIRED' | 'UNAVAILABLE'
export type ReadinessStatus =
  | 'READY_FOR_PREPARATION'
  | 'NEEDS_INFORMATION'
  | 'CONSULT_REQUIRED'

export interface AdvisorInfo {
  advisor_id: string
  display_name: string
  branch_id: string
  branch_name: string
  demo: boolean
}

export interface CustomerSearchItem {
  customer_id: string
  masked_customer_number: string
  display_name: string
  nationality_code: string
  preferred_language: string
  consent_status: ConsentStatus
}

export interface CustomerSearchResponse {
  advisor: AdvisorInfo
  items: CustomerSearchItem[]
}

export interface BriefingFact {
  id: string
  label: string
  value: string
  status: VerificationStatus
  source_type: string
  source_as_of: string
}

export interface BriefingSection {
  id: string
  display_order: number
  title: string
  icon: string
  facts: BriefingFact[]
}

export interface Insight {
  id: string
  display_order: number
  title: string
  status: VerificationStatus
  reason: string
  source_type: string
  source_as_of: string
  evidence_id: string
}

export interface GlossaryItem {
  id: string
  korean: string
  translated: string
  pronunciation: string
  note: string
}

export interface Recommendation {
  id: string
  display_order: number
  product_name: string
  readiness_status: ReadinessStatus
  status: VerificationStatus
  reason: string
  met_requirements: string[]
  missing_requirements: string[]
  source_type: string
  source_as_of: string
  evidence_id: string
}

export interface ConsultationAction {
  id: string
  display_order: number
  title: string
  description: string
  recommended_script: string
  status: 'PREPARATION_ONLY'
}

export interface BriefingResponse {
  briefing_id: string
  advisor: AdvisorInfo
  demo: boolean
  access: {
    consent_status: 'GRANTED'
    purpose: string
    scope: string[]
    consent_version: string
    granted_at: string
    expires_at: string
  }
  customer: {
    customer_id: string
    display_name: string
    nationality_code: string
    preferred_language: string
    stay_qualification: string
    stay_expires_on: string
    consultation_goals: string[]
  }
  sections: BriefingSection[]
  insights: Insight[]
  glossary: GlossaryItem[]
  recommendations: Recommendation[]
  actions: ConsultationAction[]
  updated_at: string
}

export interface EvidenceResponse {
  briefing_id: string
  evidence_id: string
  title: string
  source_type: string
  verification_status: VerificationStatus
  source_as_of: string
  masked_excerpt: string
  disclaimer: string
}

export interface ConsultationResponse {
  consultation_id: string
  customer_id: string
  status: 'IN_PROGRESS'
  updated_at: string
}

export interface CompleteResponse {
  consultation_id: string
  status: 'COMPLETED'
  roadmap_updated: boolean
  follow_up_status: 'CREATED' | 'NOT_REQUIRED'
  financial_execution_occurred: false
  completed_at: string
}
