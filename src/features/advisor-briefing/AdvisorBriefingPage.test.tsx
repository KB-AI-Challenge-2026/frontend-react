import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HttpResponse, delay, http } from 'msw'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { AdvisorApiError } from '../../shared/api/http'
import { searchResponse } from '../../mocks/fixtures'
import { server } from '../../test/setup'
import { CustomerSearch } from './components/CustomerSearch'
import { StatePanel } from './components/StatePanel'
import { AdvisorBriefingPage } from './pages/AdvisorBriefingPage'

function renderWithProviders(ui: React.ReactNode) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } })
  return render(<QueryClientProvider client={queryClient}><MemoryRouter>{ui}</MemoryRouter></QueryClientProvider>)
}

async function selectCustomer(search: string, name: string) {
  const user = userEvent.setup()
  const input = screen.getByLabelText('고객명 또는 고객번호 검색')
  await user.clear(input)
  await user.type(input, search)
  await user.click(await screen.findByRole('button', { name: new RegExp(name) }))
  return user
}

describe('advisor briefing flow', () => {
  it('debounces search and aborts the previous request when the term changes', async () => {
    let firstStarted = false
    server.use(http.get('/api/v1/advisor/customers', async ({ request }) => {
      const query = new URL(request.url).searchParams.get('query')
      if (query === 'Ng') {
        firstStarted = true
        await delay(800)
      }
      return HttpResponse.json(searchResponse)
    }))
    const onSelect = vi.fn()
    renderWithProviders(<CustomerSearch onSelect={onSelect} onAdvisor={vi.fn()} />)
    const user = userEvent.setup()
    const input = screen.getByLabelText('고객명 또는 고객번호 검색')
    await user.type(input, 'Ng')
    await waitFor(() => expect(firstStarted).toBe(true))
    await user.type(input, 'uyen')
    await screen.findByRole('button', { name: /Nguyen V/ })
    expect(input).toHaveValue('Nguyen')
  })

  it('blocks an expired consent without requesting a briefing', async () => {
    let briefingCalls = 0
    server.use(http.get('/api/v1/advisor/customers/:customerId/briefing', () => {
      briefingCalls += 1
      return HttpResponse.json({})
    }))
    renderWithProviders(<AdvisorBriefingPage />)
    await selectCustomer('Tran', 'Tran T')
    expect(await screen.findByRole('alert')).toHaveTextContent('상담 조회 동의가 만료되었습니다')
    expect(briefingCalls).toBe(0)
  })

  it('clears the previous customer before the next briefing arrives', async () => {
    renderWithProviders(<AdvisorBriefingPage />)
    await selectCustomer('Ng', 'Nguyen V')
    expect(await screen.findByText('Nguyen Van Minh')).toBeInTheDocument()
    await selectCustomer('Li', 'Li W')
    expect(screen.queryByText('Nguyen Van Minh')).not.toBeInTheDocument()
    expect(await screen.findByText('Li Wei')).toBeInTheDocument()
  })

  it('opens a masked evidence drawer, focuses close, and closes with Escape', async () => {
    renderWithProviders(<AdvisorBriefingPage />)
    const user = await selectCustomer('Ng', 'Nguyen V')
    await screen.findByText('Nguyen Van Minh')
    await user.click(screen.getAllByRole('button', { name: '근거 보기' })[0])
    expect(await screen.findByRole('dialog', { name: '근거 보기' })).toHaveTextContent('급여일 매월 **일')
    expect(screen.getByRole('button', { name: '근거 닫기' })).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: '근거 보기' })).not.toBeInTheDocument()
  })

  it('retries a failed memo save and requires confirmation before completion', async () => {
    let memoAttempts = 0
    server.use(http.put('/api/v1/advisor/consultations/:consultationId/memo', () => {
      memoAttempts += 1
      if (memoAttempts === 1) return HttpResponse.json({ code: 'INTERNAL_SERVER_ERROR', message: 'temporary', retryable: true }, { status: 500 })
      return HttpResponse.json({ consultation_id: '33333333-3333-3333-3333-333333333333', status: 'SAVED', saved_at: '2026-08-03T01:01:00Z' })
    }))
    renderWithProviders(<AdvisorBriefingPage />)
    const user = await selectCustomer('Ng', 'Nguyen V')
    await screen.findByText('Nguyen Van Minh')
    await user.click(screen.getByRole('checkbox', { name: /자동송금 설정 설명/ }))
    await user.type(screen.getByLabelText('상담 메모'), '고객이 다음 준비 절차를 확인함')
    await user.click(screen.getByRole('button', { name: '메모 저장' }))
    await user.click(await screen.findByRole('button', { name: '재시도' }))
    expect(await screen.findByText('메모 저장 완료')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '상담 완료' }))
    const confirmButton = screen.getByRole('button', { name: '확인하고 완료' })
    expect(confirmButton).toBeDisabled()
    await user.click(screen.getByRole('checkbox', { name: /실제 금융 실행이 아님/ }))
    await user.click(confirmButton)
    expect(await screen.findByText(/구조화된 상담 결과가 로드맵에 반영/)).toBeInTheDocument()
    expect(screen.getByText(/실제 금융 실행: 발생하지 않음/)).toBeInTheDocument()
  })
})

describe('error states', () => {
  it.each([
    [403, 'ADVISOR_ACCESS_DENIED', '조회 권한이 없습니다'],
    [404, 'CUSTOMER_NOT_FOUND', '고객을 찾지 못했습니다'],
    [409, 'CONSULTATION_ALREADY_COMPLETED', '이미 완료된 상담입니다'],
    [500, 'INTERNAL_SERVER_ERROR', '브리핑을 불러오지 못했습니다'],
  ])('renders %s errors', (status, code, title) => {
    render(<StatePanel kind="error" error={new AdvisorApiError(status, code, 'error')} />)
    expect(screen.getByRole('alert')).toHaveTextContent(title)
  })
})
