import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AdvisorBriefingPage } from '../../features/advisor-briefing/pages/AdvisorBriefingPage'
import { AdvisorBriefingDemoPage } from '../../features/advisor-briefing/pages/AdvisorBriefingDemoPage'
import { ComingSoonPage } from '../../features/advisor-briefing/pages/ComingSoonPage'
import {
  CalendarPage,
  DocumentCameraPage,
  DocumentGalleryPage,
  OcrChatPage,
  RoadmapAssistancePage,
  RoadmapDetailPage,
  RoadmapPage,
} from '../../features/customer-journey/pages/CustomerJourneyPages'

const router = createBrowserRouter([
  { path: '/', element: <AdvisorBriefingPage /> },
  { path: '/demo', element: <AdvisorBriefingDemoPage /> },
  { path: '/documents', element: <DocumentGalleryPage /> },
  { path: '/documents/camera', element: <DocumentCameraPage /> },
  { path: '/documents/chat', element: <OcrChatPage /> },
  { path: '/roadmap', element: <RoadmapPage /> },
  { path: '/roadmap/job-start', element: <RoadmapDetailPage /> },
  { path: '/roadmap/assistance', element: <RoadmapAssistancePage /> },
  { path: '/calendar', element: <CalendarPage /> },
  { path: '/briefing', element: <AdvisorBriefingPage /> },
  { path: '/briefing/documents', element: <ComingSoonPage title="고객 서류" /> },
  { path: '/briefing/roadmap', element: <ComingSoonPage title="금융 로드맵" /> },
  { path: '/briefing/follow-ups', element: <ComingSoonPage title="후속 알림" /> },
  { path: '/briefing/settings', element: <ComingSoonPage title="설정" /> },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
