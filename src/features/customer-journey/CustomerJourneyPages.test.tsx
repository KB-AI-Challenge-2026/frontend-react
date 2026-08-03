import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import {
  CalendarPage,
  DocumentCameraPage,
  DocumentGalleryPage,
  HomePage,
  OcrChatPage,
  RoadmapAssistancePage,
  RoadmapDetailPage,
  RoadmapPage,
} from './pages/CustomerJourneyPages'

function renderJourney(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/documents" element={<DocumentGalleryPage />} />
        <Route path="/documents/camera" element={<DocumentCameraPage />} />
        <Route path="/documents/chat" element={<OcrChatPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/roadmap/job-start" element={<RoadmapDetailPage />} />
        <Route path="/roadmap/assistance" element={<RoadmapAssistancePage />} />
        <Route path="/calendar" element={<CalendarPage />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('customer journey user flows', () => {
  it('enters the gallery before camera and continues to the OCR chat', async () => {
    const user = userEvent.setup()
    renderJourney()

    await user.click(screen.getByRole('link', { name: 'Agent Documents OCR' }))
    expect(screen.getByRole('heading', { name: 'Choose a document to analyze' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /Open camera/ }))
    await user.click(screen.getByRole('button', { name: '촬영 도움말' }))
    expect(screen.getByRole('dialog', { name: 'Photo Tips' })).toBeInTheDocument()
    await user.click(screen.getByRole('tab', { name: 'How to Capture' }))
    expect(screen.getByText('Fit the entire document in the frame')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '도움말 닫기' }))
    await user.click(screen.getByRole('button', { name: '문서 촬영' }))

    expect(screen.getByRole('heading', { name: /Utility Bill Analysis Results/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Retake Photo' })).toBeInTheDocument()
  })

  it('opens job-life detail and its official assistance sheet', async () => {
    const user = userEvent.setup()
    renderJourney('/roadmap')

    await user.click(screen.getByRole('link', { name: /Start job life/ }))
    expect(screen.getByRole('link', { name: /Check your first salary/ })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /Check your first salary/ }))

    expect(screen.getByRole('heading', { name: 'Korean Financial Assistance' })).toBeInTheDocument()
    expect(screen.getByText(/Ministry of Employment and Labor/)).toBeInTheDocument()
    expect(screen.getByText(/As of 2026.07.31/)).toBeInTheDocument()
  })

  it('shows a confirmed calendar event and links it to preparation', async () => {
    const user = userEvent.setup()
    renderJourney('/calendar')

    await user.click(screen.getByRole('button', { name: '7월 10일' }))
    expect(screen.getByRole('heading', { name: 'Family schedule' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /7월 23일/ }))
    expect(screen.getByRole('heading', { name: /send money to parents/ })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Go to prepare' }))
    expect(screen.getByRole('heading', { name: 'Korean Financial Assistance' })).toBeInTheDocument()
  })
})
