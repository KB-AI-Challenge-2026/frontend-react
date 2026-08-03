import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './AdvisorBriefingDemoPage.module.css'

const asset = (name: string) => `/assets/advisor-briefing/figma/${name}`

const navItems = [
  { to: '/', icon: 'nav-briefing.svg', label: '상담 브리핑', active: true },
  { to: '/briefing/documents', icon: 'nav-documents.svg', label: '고객 서류', active: false },
  { to: '/briefing/roadmap', icon: 'nav-roadmap.svg', label: '금융 로드맵', active: false },
  { to: '/briefing/follow-ups', icon: 'nav-alerts.svg', label: '후속 알림', active: false },
  { to: '/briefing/settings', icon: 'nav-settings.svg', label: '설정', active: false },
] as const

const customerFacts = [
  {
    title: '신원 · 체류', icon: 'info-identity.svg', lines: [
      '외국인등록증 확인 완료',
      '체류자격 E-9  /  만료 2027.02.12',
      '공식 문서 정보와 일치',
    ],
  },
  {
    title: '근로 · 소득', icon: 'info-income.svg', lines: [
      '근로계약서 확인 완료',
      '월급 2,350,000원  /  매월 25일',
      '최근 3개월 급여 입금 확인',
    ],
  },
  {
    title: '주거 · 생활비', icon: 'info-living.svg', lines: [
      '임대차계약서 확인 완료',
      '보증금 2,••원  /  월세 3•• 원',
      '납부일 5일  ·  자동이체 미설정',
    ],
  },
  {
    title: '송금 · 통신', icon: 'info-remittance.svg', lines: [
      '최근 베트남 송금 4건  /  평균 7••원',
      '반복 송금일: 매월 28일 전후',
      'Liiv M LTE 실속 7GB+  ·  19,900원',
    ],
  },
] as const

const insights = [
  { tone: 'salary', text: '[확인]  정기 급여 유입 패턴  ·  신뢰도 96%' },
  { tone: 'remittance', text: '[제안]  반복 해외송금 기반 자동송금 적합' },
  { tone: 'rent', text: '[확인]  월세 자동이체 미설정  ·  납부 편의 개선' },
  { tone: 'budget', text: '[제안]  생활비와 저축계좌 분리 필요' },
] as const

const terms = [
  '한도계좌  ·  Tài khoản giới hạn  (따이 코안 지어이 한)',
  '자동송금  ·  Chuyển tiền tự động  (쭈옌 띠엔 뜨 동)',
  '만기  ·  Đáo hạn  (다오 한)',
  '급여이체  ·  Chuyển lương vào tài khoản  (쭈옌 르엉 바오 따이 코안)',
] as const

const actions = [
  ['1  자동송금 설정 설명', '반복 송금일 28일 전후'],
  ['2  적금 가입 조건 안내', '급여일 기반 납입일 제안'],
  ['3  월세 자동이체 확인', '고객 승인 후 등록'],
] as const

export function AdvisorBriefingDemoPage() {
  const [search, setSearch] = useState('')

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar} aria-label="주 메뉴">
        <img className={styles.logo} src={asset('kb-logo.png')} alt="KB국민은행" />
        <p className={styles.productName}>고객 금융 상담 대시보드</p>
        <nav className={styles.navigation}>
          {navItems.map((item) => (
            <Link className={`${styles.navItem} ${item.active ? styles.navActive : ''}`} to={item.to} key={item.label}>
              <img src={asset(item.icon)} alt="" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className={styles.advisor}>
          <img src={asset('advisor-avatar.jpg')} alt="" />
          <div>
            <strong>김지혜 행원</strong>
            <span>KB국민은행 강남지점</span>
          </div>
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.topbar}>
          <label className={styles.searchBox}>
            <span className="sr-only">고객명 또는 고객번호 검색</span>
            <img src={asset('search.svg')} alt="" aria-hidden="true" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="고객명 · 고객번호 검색" />
          </label>
          <div className={styles.topActions}>
            <span className={styles.consent}>조회 동의 확인됨</span>
            <button className={styles.notification} type="button" aria-label="알림">
              <img src={asset('notification.svg')} alt="" />
            </button>
            <span>김지혜 행원&nbsp; · &nbsp;강남지점</span>
          </div>
        </header>

        <div className={styles.content}>
          <section className={styles.briefingHeader} aria-labelledby="briefing-title">
            <div className={styles.titleRow}>
              <h1 id="briefing-title">KB Global Bridge&nbsp; | &nbsp;외국인 고객 상담 브리핑</h1>
              <p>[조회 동의 확인됨]&nbsp; 2026.07.31 22:10&nbsp; | &nbsp;조회 목적: 오늘 영업점 상담&nbsp; | &nbsp;조회 범위: 신원·근로·주거·송금</p>
              <small>앱·서류·KB 거래 기반 자동 정리&nbsp; · &nbsp;2026.07.31 22:21 업데이트</small>
            </div>
            <dl className={styles.customerSummary}>
              <div><dt>고객명</dt><dd>Nguyen Van Minh</dd></div>
              <div><dt>국적</dt><dd>베트남 🇻🇳</dd></div>
              <div><dt>언어</dt><dd>Tiếng Việt</dd></div>
              <div><dt>체류자격</dt><dd>E-9</dd></div>
              <div><dt>체류만료일</dt><dd>2027.02.12</dd></div>
              <div><dt>상담목적</dt><dd>자동송금 · 저축 시작 · 한도계좌 해제</dd></div>
            </dl>
            <span className={styles.mascot} aria-hidden="true"><img src={asset('moa-strip.png')} alt="" /></span>
          </section>

          <div className={styles.dashboard}>
            <div className={styles.leftColumn}>
              <section className={`${styles.card} ${styles.customerInfo}`} aria-labelledby="customer-info-title">
                <h2 id="customer-info-title">고객 정보</h2>
                <p className={styles.description}>서류 인식 결과와 KB 거래·서비스 데이터를 상담 목적별로 정리했습니다.</p>
                <div className={styles.factGrid}>
                  {customerFacts.map((fact) => (
                    <article className={styles.factCard} key={fact.title}>
                      <div className={styles.factTitle}><img src={asset(fact.icon)} alt="" /><h3>{fact.title}</h3></div>
                      <ul>{fact.lines.map((line) => <li key={line}>• {line}</li>)}</ul>
                    </article>
                  ))}
                </div>
              </section>

              <section className={`${styles.card} ${styles.actionSection}`} aria-labelledby="actions-title">
                <h2 id="actions-title">오늘 상담 액션</h2>
                <p className={styles.description}>고객 승인 후에만 실행하며, 안내 → 확인 → 등록 순서로 진행합니다.</p>
                <div className={styles.actionGrid}>
                  {actions.map(([title, detail]) => (
                    <article className={styles.actionCard} key={title}>
                      <strong>{title}</strong><span>{detail}</span>
                      <button type="button">추천 멘트 보기</button>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            <aside className={styles.rightColumn} aria-label="상담 지원 정보">
              <section className={`${styles.card} ${styles.insightSection}`}>
                <h2>상담 핵심 인사이트</h2>
                <div className={styles.insightList}>
                  {insights.map((insight) => (
                    <div className={`${styles.insight} ${styles[insight.tone]}`} key={insight.text}>
                      <span>{insight.text}</span><button type="button">근거 보기</button>
                    </div>
                  ))}
                </div>
              </section>

              <section className={`${styles.card} ${styles.languageSection}`}>
                <div className={styles.cardHeading}><h2>모국어 설명 카드</h2><span>음성 · 발음 가이드</span></div>
                <div className={styles.termList}>
                  {terms.map((term) => <div className={styles.term} key={term}><img src={asset('speaker.svg')} alt="" /><span>{term}</span></div>)}
                </div>
              </section>

              <section className={`${styles.card} ${styles.productSection}`}>
                <div className={styles.productHeading}><h2>맞춤형 상품 추천</h2><span>고객의 맞춤 추천 동의가 있을 때만 활성화됩니다.</span></div>
                <div className={styles.products}>
                  <button className={styles.recommended} type="button">KB WISE AUTO&nbsp; · &nbsp;반복 송금 패턴&nbsp; | &nbsp;오늘 설정 가능</button>
                  <button type="button">KB Global Star 적금&nbsp; · &nbsp;급여이체 + 저축 시작</button>
                  <button type="button">생활비·저축 분리 통장&nbsp; · &nbsp;월세·생활비 관리 최적화</button>
                </div>
              </section>

              <section className={`${styles.card} ${styles.memoSection}`}>
                <h2>상담 메모</h2>
                <p>상담 결과는 고객 금융계획·후속 알림에 반영</p>
                <textarea aria-label="상담 메모" />
              </section>
            </aside>
          </div>
        </div>
      </main>
    </div>
  )
}
