import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './CustomerJourneyPages.module.css'

const asset = (name: string) => `/assets/user-flow/${name}`

function StatusBar() {
  return (
    <div className={styles.statusBar} aria-hidden="true">
      <span>9:41</span>
      <span className={styles.statusIcons}>▮▮▮ ◉ ▰</span>
    </div>
  )
}

function IconButton({ label, children, onClick }: { label: string; children: ReactNode; onClick?: () => void }) {
  return <button type="button" className={styles.iconButton} aria-label={label} onClick={onClick}>{children}</button>
}

function MobilePage({
  title,
  children,
  backTo,
  className = '',
}: {
  title: string
  children: ReactNode
  backTo?: string
  className?: string
}) {
  const navigate = useNavigate()
  return (
    <div className={styles.appBackdrop}>
      <main className={`${styles.phone} ${className}`}>
        <StatusBar />
        <header className={styles.pageHeader}>
          {backTo
            ? <IconButton label="이전 화면" onClick={() => navigate(backTo)}>←</IconButton>
            : <span className={styles.headerSpacer} />}
          <h1>{title}</h1>
          <div className={styles.headerActions}>
            <IconButton label="홈으로 이동" onClick={() => navigate('/')}>⌂</IconButton>
            <IconButton label="메뉴 열기">☰</IconButton>
          </div>
        </header>
        {children}
      </main>
    </div>
  )
}

const quickMenus: ReadonlyArray<{ label: string; image: string; to?: string }> = [
  { label: 'Send via\nWestern\nUnion', image: 'western-union.png' },
  { label: 'My\nKB Calendar', image: 'calendar-menu.png', to: '/calendar' },
  { label: 'Agent\nDocuments\nOCR', image: 'ocr-menu.png', to: '/documents' },
  { label: 'KB Youth\nClub', image: 'youth-menu.png' },
  { label: 'KB Global\nRoadMap', image: 'roadmap-menu.png', to: '/roadmap' },
]

export function HomePage() {
  const navigate = useNavigate()
  const [paydayNotice, setPaydayNotice] = useState(false)

  return (
    <div className={styles.appBackdrop}>
      <main className={`${styles.phone} ${styles.home}`}>
        <StatusBar />
        <header className={styles.homeHeader}>
          <img src={asset('kb-logo.png')} alt="KB Kookmin Bank" />
          <div className={styles.homeHeaderActions}>
            <IconButton label="문서 OCR 열기" onClick={() => navigate('/documents')}><img src={asset('ocr-top.png')} alt="" /></IconButton>
            <IconButton label="KB 에이전트 알림 열기" onClick={() => setPaydayNotice((value) => !value)}><img src={asset('agent-top.png')} alt="" /><span className={styles.notificationDot} /></IconButton>
            <IconButton label="메뉴 열기">☰</IconButton>
          </div>
        </header>

        {paydayNotice && (
          <button type="button" className={styles.paydayToast} onClick={() => navigate('/roadmap/assistance')} aria-label="급여일 알림: 송금 계획 검토">
            <span><strong>Your Payday is tomorrow</strong><small>Review your transfer plan</small></span><b aria-hidden="true">›</b>
          </button>
        )}

        <section className={styles.careCard} aria-labelledby="care-title">
          <div>
            <small>I’ll take care of it for you.</small>
            <h1 id="care-title">You can prepare for new finances.</h1>
            <p>Now that the employment contract is confirmed,<br />I’ve found actions you can take.</p>
            <Link to="/roadmap/assistance">Check it on the roadmap. <span aria-hidden="true">›</span></Link>
          </div>
          <div className={styles.careIllustration} aria-hidden="true">📁<span>₩</span></div>
        </section>

        <section className={styles.accountSection} aria-label="계좌 요약">
          <button type="button" className={styles.allAccounts}>View all my accounts <span aria-hidden="true">›</span></button>
          <article className={styles.accountCard}>
            <div className={styles.accountName}><span>✳</span><div>KB Patriot Preferred Account<small>939302-01-077451 ▣</small></div><b>⋮</b></div>
            <strong className={styles.balance}>4,852,310<span>Won</span></strong>
            <div className={styles.accountActions}><button type="button">Account transfer</button><button type="button">Contact transfer</button></div>
          </article>
          <div className={styles.pager}>‹ &nbsp; 2/4 &nbsp; ›</div>
        </section>

        <section className={styles.homeActions} aria-label="주요 금융 업무">
          <button type="button"><span aria-hidden="true">🏦</span>Designate a foreign exchange<br />transaction bank</button>
          <button type="button"><span aria-hidden="true">💸</span>Send money abroad</button>
        </section>

        <nav className={styles.quickGrid} aria-label="빠른 메뉴">
          {quickMenus.map((menu) => {
            const content = <><span>{menu.label.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</span><img src={asset(menu.image)} alt="" /></>
            return menu.to
              ? <Link key={menu.label} to={menu.to} aria-label={menu.label.replaceAll('\n', ' ')}>{content}</Link>
              : <button type="button" key={menu.label}>{content}</button>
          })}
          <button type="button" className={styles.addMenu}><span>Add Menu</span><b aria-hidden="true">＋</b></button>
        </nav>

        <section className={styles.exchangeRates} aria-label="환율 정보">
          <h2>FX Rates</h2><small>2026.07.28 00:24:46</small>
          <table><thead><tr><th>Currency</th><th>Buying cash</th><th>Selling cash</th></tr></thead><tbody>
            <tr><td>🇺🇸 USD</td><td>1,480.15</td><td>1,429.25</td></tr>
            <tr><td>🇯🇵 JPY</td><td>904.01</td><td>872.93</td></tr>
            <tr><td>🇪🇺 EUR</td><td>1,690.30</td><td>1,624.68</td></tr>
          </tbody></table>
        </section>
      </main>
    </div>
  )
}

const documentSamples = [
  { title: 'Employment contract', type: 'Work & Pay', date: '2026.07.28', tone: 'yellow' },
  { title: 'Alien registration card', type: 'Identity & Residency', date: '2026.06.14', tone: 'blue' },
  { title: 'Utility bill', type: 'Finance & Remittance', date: '2026.05.31', tone: 'mint' },
] as const

export function DocumentGalleryPage() {
  const navigate = useNavigate()
  const fileInput = useRef<HTMLInputElement>(null)

  return (
    <MobilePage title="Agent Documents OCR" backTo="/" className={styles.galleryPage}>
      <section className={styles.galleryIntro}>
        <span className={styles.eyebrow}>DOCUMENT WALLET</span>
        <h2>Choose a document to analyze</h2>
        <p>Select a photo from your gallery or take a new one. The original image is used only for this document analysis.</p>
      </section>
      <div className={styles.galleryGrid}>
        {documentSamples.map((document) => (
          <button type="button" key={document.title} onClick={() => navigate('/documents/chat')} className={styles.galleryItem}>
            <span className={`${styles.documentThumb} ${styles[document.tone]}`}><b>{document.type}</b><i /><i /><i /><i /></span>
            <strong>{document.title}</strong><small>{document.date}</small>
          </button>
        ))}
      </div>
      <input
        ref={fileInput}
        className="sr-only"
        type="file"
        accept="image/*"
        aria-label="갤러리에서 문서 사진 선택"
        onChange={(event) => event.target.files?.length && navigate('/documents/chat')}
      />
      <div className={styles.galleryActions}>
        <button type="button" onClick={() => fileInput.current?.click()}><span aria-hidden="true">▧</span>Choose from gallery</button>
        <Link to="/documents/camera"><span aria-hidden="true">◎</span>Open camera</Link>
      </div>
      <p className={styles.privacyNote}>For your privacy, document text is not added to analytics events.</p>
    </MobilePage>
  )
}

const documentGroups = [
  ['Work & Pay', 'Employment Contract · Pay Slip'],
  ['Identity & Residency', 'Passport · Alien Registration Card · Residence Report · Permanent Resident Card'],
  ['Housing & Study', 'Lease Agreement · Proof of Residence · Enrollment Certificate'],
  ['Finance & Remittance', 'Overseas Remittance Confirmation · Balance Certificate'],
] as const

const captureTips = [
  ['Fit the entire document in the frame', 'Make sure all four corners are within the guidelines.'],
  ['Use a well-lit area', 'Avoid glare and shadows on the document.'],
  ['Hold the camera steady and parallel', 'Keep your phone still to reduce blur.'],
  ['Do not cover important text', 'Avoid covering text, photos, or signatures with your fingers.'],
  ['Capture multiple pages one at a time', 'You can add more pages after each photo.'],
] as const

export function DocumentCameraPage() {
  const navigate = useNavigate()
  const [tipPanel, setTipPanel] = useState<'documents' | 'capture' | null>(null)

  return (
    <div className={styles.cameraPage}>
      <img className={styles.cameraPhoto} src={asset('document-camera.png')} alt="카메라 프레임 안의 표준근로계약서 예시" />
      <div className={styles.cameraShade} />
      <div className={styles.cameraTop}>
        <button type="button" aria-label="촬영 타이머">◴</button><button type="button" aria-label="플래시 끄기">ϟ</button>
        <button type="button" aria-label="카메라 전환">▣</button><button type="button" aria-label="카메라 닫기" onClick={() => navigate('/documents')}>×</button>
      </div>
      <p className={styles.cameraGuideText}>Please align the four corners with the guidelines.</p>
      <div className={styles.scanFrame} aria-hidden="true"><i /><i /><i /><i /></div>
      <div className={styles.cameraBottom}>
        <button type="button" aria-label="갤러리 열기" onClick={() => navigate('/documents')}>▧</button>
        <button type="button" className={styles.shutter} aria-label="문서 촬영" onClick={() => navigate('/documents/chat')}><span /></button>
        <button type="button" aria-label="촬영 도움말" onClick={() => setTipPanel('documents')}>?</button>
      </div>
      {tipPanel && (
        <div className={styles.tipOverlay} role="dialog" aria-modal="true" aria-labelledby="photo-tips-title">
          <button type="button" className={styles.tipBackdrop} aria-label="배경을 눌러 도움말 닫기" onClick={() => setTipPanel(null)} />
          <section className={styles.tipSheet}>
            <span className={styles.sheetHandle} />
            <div className={styles.tipHeading}><h1 id="photo-tips-title">Photo Tips</h1><button type="button" aria-label="도움말 닫기" onClick={() => setTipPanel(null)}>×</button></div>
            <div className={styles.tipTabs} role="tablist">
              <button type="button" role="tab" aria-selected={tipPanel === 'documents'} onClick={() => setTipPanel('documents')}>{tipPanel === 'capture' ? 'Required Documents' : 'Documents Guide'}</button>
              <button type="button" role="tab" aria-selected={tipPanel === 'capture'} onClick={() => setTipPanel('capture')}>How to Capture</button>
            </div>
            {tipPanel === 'documents' ? (
              <div className={styles.documentGuide}>
                <p>You can take a photo of the documents below or select from your album.</p>
                {documentGroups.map(([title, description]) => <article key={title}><strong>{title}</strong><span>{description}</span></article>)}
                <small>ⓘ &nbsp; Key details in the employment contract are automatically verified.</small>
              </div>
            ) : (
              <div className={styles.captureGuide}>
                <p>Please take a clear photo of your documents following the steps below.</p>
                {captureTips.map(([title, description], index) => <article key={title}><b>{index + 1}</b><span><strong>{title}</strong><small>{description}</small></span></article>)}
                <p>ⓘ &nbsp; Check that all text is clear after taking the photo.</p>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

const analysisCopy = 'All key payment details, including the amount due, payment deadline, and electronic payment number, have been clearly identified.'

function useTypewriter(text: string) {
  const [visible, setVisible] = useState('')
  useEffect(() => {
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(text)
      return
    }
    setVisible('')
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setVisible(text.slice(0, index))
      if (index >= text.length) window.clearInterval(timer)
    }, 16)
    return () => window.clearInterval(timer)
  }, [text])
  return visible
}

export function OcrChatPage() {
  const navigate = useNavigate()
  const typedCopy = useTypewriter(analysisCopy)
  const [helpful, setHelpful] = useState<'yes' | 'no' | null>(null)
  return (
    <MobilePage title="Agent? chat?" backTo="/documents" className={styles.chatPage}>
      <div className={styles.chatToolbar}><strong>KB Kookmin Bank</strong><span><button type="button">New Chat</button><button type="button" onClick={() => navigate('/')}>Exit</button></span></div>
      <div className={styles.chatBody}>
        <div className={styles.userBubble}>Requested KB Agents Docs.</div>
        <div className={styles.agentLabel}><img src={asset('kb-agent.png')} alt="" /><span>KB Kookmin Bank Agent?</span><time>11:21 PM</time></div>
        <article className={styles.analysisCard}>
          <h2>✅ Utility Bill Analysis Results</h2>
          <p className={styles.typewriter} aria-label={analysisCopy}>{typedCopy}<span aria-hidden="true" /></p>
          <h3>Key Verified Details</h3>
          <ul><li>Utility Fee: 120,000 KRW</li><li>Due Date: 2026.08.01</li><li>Penalty Date: 2027.07.31</li></ul>
          <aside>※ For asset repatriation or migration fees, please visit a KB Kookmin Bank branch to register other designated bank transactions.</aside>
          <div className={styles.analysisActions}><button type="button" onClick={() => navigate('/documents/camera')}>Retake Photo</button><button type="button">Prepare with KB Pay</button></div>
        </article>
        <div className={styles.suggestionChips}><button type="button">Frequently Asked</button><button type="button">How to Use the Agent</button><button type="button">Connect with an advisor</button></div>
        <section className={styles.feedbackCard}>
          <strong>Was this explanation helpful?</strong><small>Leave feedback to help us improve.</small>
          <div><button type="button" aria-pressed={helpful === 'yes'} onClick={() => setHelpful('yes')}>♧ &nbsp; Recommend</button><button type="button" aria-pressed={helpful === 'no'} onClick={() => setHelpful('no')}>♧ &nbsp; Not Recommend</button></div>
          <form onSubmit={(event) => event.preventDefault()}><input aria-label="상세 피드백" placeholder="Please enter detailed feedback. (Optional)" /><button type="submit">Send</button></form>
        </section>
      </div>
      <form className={styles.chatComposer} onSubmit={(event) => event.preventDefault()}><button type="button" aria-label="파일 추가">＋</button><input aria-label="에이전트에게 질문" placeholder="Please enter your question." /><button type="submit" aria-label="질문 보내기">➤</button></form>
    </MobilePage>
  )
}

function RoadmapHeader({ completed = '3 / 8' }: { completed?: string }) {
  return <div className={styles.roadmapBanner}><span aria-hidden="true">⚑</span><strong>My Financial Settlement Roadmap<small>{completed} complete</small></strong><b aria-hidden="true">▤</b></div>
}

export function RoadmapPage() {
  return (
    <MobilePage title="Daily Mission Road" backTo="/" className={styles.roadmapPage}>
      <RoadmapHeader />
      <div className={styles.roadmapCanvas}>
        <img src={asset('roadmap-overview.png')} alt="금융 정착의 네 단계를 잇는 섬 로드맵" />
        <button type="button" className={`${styles.stage} ${styles.stageOne}`}><strong>Preparing to settle in Korea</strong><small>◉ &nbsp; 2 / 4 complete</small></button>
        <Link to="/roadmap/job-start" className={`${styles.stage} ${styles.stageTwo}`}><strong>Start job life</strong><small>◔ &nbsp; 3 / 6</small></Link>
        <button type="button" className={`${styles.stage} ${styles.stageThree}`}><strong>Living finance</strong><small>○ &nbsp; 0 / 11</small></button>
        <button type="button" className={`${styles.stage} ${styles.stageFour}`}><strong>Settlement management</strong><small>○ &nbsp; 0 / 8</small></button>
      </div>
    </MobilePage>
  )
}

export function RoadmapDetailPage() {
  return (
    <div className={styles.appBackdrop}>
      <main className={`${styles.phone} ${styles.fullRoadmapPage}`}>
        <h1 className="sr-only">Start job life roadmap</h1>
        <img src={asset('roadmap-job.png')} alt="근로계약서 확인에서 금융 정착 완료까지 이어지는 구직 생활 로드맵" />
        <Link to="/roadmap" className={`${styles.roadmapHotspot} ${styles.backHotspot}`} aria-label="로드맵 개요로 돌아가기" />
        <Link to="/roadmap/assistance" className={`${styles.roadmapHotspot} ${styles.paydayHotspot}`} aria-label="Check your first salary - salary date mission" />
      </main>
    </div>
  )
}

export function RoadmapAssistancePage() {
  const navigate = useNavigate()
  const [topic, setTopic] = useState('Employment')
  return (
    <div className={styles.appBackdrop}>
      <main className={`${styles.phone} ${styles.fullRoadmapPage}`}>
        <img src={asset('roadmap-job.png')} alt="구직 생활 로드맵" />
        <div className={styles.assistanceDim} />
        <Link to="/roadmap/job-start" className={`${styles.roadmapHotspot} ${styles.backHotspot}`} aria-label="구직 생활 로드맵으로 돌아가기" />
        <section className={styles.assistanceSheet} aria-labelledby="assistance-title">
        <div className={styles.assistanceHeading}><div><h2 id="assistance-title">Korean Financial Assistance</h2><p>Guiding you through necessary procedures with official references.</p></div><span aria-hidden="true">⌃</span></div>
        <div className={styles.topicTabs}>{['Employment', 'Stay', 'Transfer', 'for Departure'].map((item) => <button type="button" aria-pressed={topic === item} onClick={() => setTopic(item)} key={item}>{item}</button>)}</div>
        <article className={styles.guidanceCard}>
          <span className={styles.officialBadge}>Official Guidance</span>
          <h3>Three Things to Check Before</h3>
          <ol><li>Confirm Salary Date in Contract</li><li>Provide Salary Account Information</li><li>Keep Salary Statement Safe</li></ol>
          <img src={asset('official-guidance.png')} alt="체크리스트와 공식 기관" />
          <small>Source &nbsp; Ministry of Employment and Labor · KB Kookmin Bank &nbsp; As of 2026.07.31</small>
          <div><button type="button">Connect to Consultation</button><button type="button" onClick={() => navigate('/documents/chat')}>Check with KB Agent</button></div>
        </article>
        <button type="button" className={styles.requiredDocs}><span aria-hidden="true">📁</span><strong>Required Documents</strong><small>Employment Contract · Alien Registration Card</small><b aria-hidden="true">›</b></button>
        </section>
      </main>
    </div>
  )
}

const calendarDays = Array.from({ length: 35 }, (_, index) => index - 2)

export function CalendarPage() {
  const navigate = useNavigate()
  const [selectedDay, setSelectedDay] = useState(23)
  const selectedEvent = selectedDay === 23 ? 'Transfer' : selectedDay === 10 ? 'Family schedule' : 'No confirmed event'
  return (
    <MobilePage title="KB My Finance Calendar" backTo="/" className={styles.calendarPage}>
      <section className={styles.calendarSummary}><div className={styles.monthPicker}>‹ &nbsp; July 2026 &nbsp; ›<small>This Month Summary</small></div><div><span>This Month’s Finance<strong>5 items</strong></span><span>Events to Check<strong>1 item</strong></span></div></section>
      <div className={styles.calendarFilters}><button type="button" aria-pressed="true">All</button><button type="button">Salary</button><button type="button">Transfer</button><button type="button">Savings</button></div>
      <section className={styles.calendar} aria-label="2026년 7월 달력">
        <div className={styles.calendarMonth}>‹ <strong>2026.07</strong> ›</div>
        <div className={styles.weekdays}>{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <span key={day}>{day}</span>)}</div>
        <div className={styles.dayGrid}>{calendarDays.map((day, index) => day > 0 && day <= 31
          ? <button type="button" key={day} className={selectedDay === day ? styles.selectedDay : ''} onClick={() => setSelectedDay(day)} aria-label={`7월 ${day}일${day === 23 ? ', 송금 일정 1건' : ''}`}><span>{day}</span>{day === 10 && <small>Parents</small>}{day === 13 && <small>Visa</small>}{day === 23 && <small>Transfer</small>}</button>
          : <span key={`empty-${index}`} />)}</div>
      </section>
      <article className={styles.eventCard} aria-live="polite">
        <div><small>July {selectedDay} Events</small><span>{selectedDay === 23 ? '1 Transfer' : selectedEvent}</span></div>
        <h2>{selectedDay === 23 ? 'Today is the day to send money to parents.' : selectedEvent}</h2>
        <p>{selectedDay === 23 ? 'You have a planned transfer with KB Agent.' : 'Only verified financial schedules appear here.'}</p>
        <ul><li>▧ &nbsp; Check overseas transfer docs</li><li>ⓘ &nbsp; No transactions until confirmed.</li></ul>
        <div><button type="button">Remind me later</button><button type="button" onClick={() => selectedDay === 23 && navigate('/roadmap/assistance')}>Go to prepare</button></div>
      </article>
    </MobilePage>
  )
}
