import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { searchCustomers } from '../api/advisorApi'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import type { AdvisorInfo, CustomerSearchItem } from '../model/types'
import styles from './CustomerSearch.module.css'

const consentLabels = {
  GRANTED: '동의 유효',
  NOT_GRANTED: '동의 없음',
  EXPIRED: '동의 만료',
  REVOKED: '동의 철회',
} as const

export function CustomerSearch({
  onSelect,
  onAdvisor,
}: {
  onSelect: (customer: CustomerSearchItem) => void
  onAdvisor: (advisor: AdvisorInfo) => void
}) {
  const [value, setValue] = useState('')
  const [open, setOpen] = useState(false)
  const debounced = useDebouncedValue(value.trim(), 300)
  const query = useQuery({
    queryKey: ['advisor', 'customers', debounced],
    queryFn: ({ signal }) => searchCustomers(debounced, signal),
    enabled: debounced.length >= 2,
  })

  useEffect(() => {
    if (query.data?.advisor) onAdvisor(query.data.advisor)
  }, [onAdvisor, query.data?.advisor])

  const select = (customer: CustomerSearchItem) => {
    setValue('')
    setOpen(false)
    onSelect(customer)
  }

  return (
    <div className={styles.wrap}>
      <label htmlFor="customer-search" className="sr-only">고객명 또는 고객번호 검색</label>
      <div className={styles.inputWrap}>
        <span className={styles.icon} aria-hidden="true" />
        <input
          id="customer-search"
          className={styles.input}
          value={value}
          placeholder="고객명 · 고객번호 검색"
          autoComplete="off"
          onFocus={() => setOpen(true)}
          onChange={(event) => { setValue(event.target.value); setOpen(true) }}
          aria-expanded={open && debounced.length >= 2}
          aria-controls="customer-results"
        />
        {value && <button type="button" className={styles.clear} aria-label="검색어 지우기" onClick={() => { setValue(''); setOpen(false) }}>×</button>}
      </div>
      {open && debounced.length >= 2 && (
        <ul id="customer-results" className={styles.list} aria-label="고객 검색 결과">
          {query.isPending && <li className={styles.message}>검색 중…</li>}
          {query.isError && <li className={styles.message}>{query.error instanceof Error ? query.error.message : '검색에 실패했습니다. 잠시 후 다시 시도해 주세요.'}</li>}
          {query.data?.items.length === 0 && <li className={styles.message}>일치하는 고객이 없습니다.</li>}
          {query.data?.items.map((customer) => (
            <li key={customer.customer_id}>
              <button type="button" className={styles.itemButton} onClick={() => select(customer)}>
                <span className={styles.name}>{customer.display_name}</span>
                <span className={styles.meta}>{customer.masked_customer_number} · {customer.nationality_code} · {customer.preferred_language}</span>
                <span className={`${styles.status} ${customer.consent_status === 'GRANTED' ? '' : styles.blocked}`}>
                  {consentLabels[customer.consent_status]}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
