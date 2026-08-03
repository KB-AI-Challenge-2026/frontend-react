import { expect, test } from '@playwright/test'

test('고객 검색부터 상담 완료와 후속 상태 반영까지 이어진다', async ({ page }) => {
  await page.goto('/briefing')

  const search = page.getByRole('textbox', { name: '고객명 또는 고객번호 검색' })
  await search.fill('Nguyen')
  await page.getByRole('button', { name: /Nguyen V\*\* M\*\*\*/ }).click()

  await expect(page.getByRole('heading', { name: /외국인 고객 상담 브리핑/ })).toBeVisible()
  await expect(page.getByText('Nguyen Van Minh')).toBeVisible()
  await expect(page.getByText('조회 동의 확인됨').first()).toBeVisible()
  await expect(page.getByText('합성 데모').first()).toBeVisible()

  await page.getByRole('button', { name: '근거 보기' }).first().click()
  const evidenceDialog = page.getByRole('dialog', { name: '근거 보기' })
  await expect(evidenceDialog).toBeVisible()
  await expect(evidenceDialog.getByText(/급여일 매월 \*\*일 · 금액 마스킹/)).toBeVisible()
  await page.getByRole('button', { name: '근거 닫기' }).click()

  await page.getByText(/1 자동송금 설정 설명/).click()
  await expect(page.getByRole('checkbox', { name: /자동송금 설정 설명/ })).toBeChecked()
  await page.getByRole('textbox', { name: '상담 메모' }).fill('합성 데모 상담 메모입니다.')
  await page.getByRole('button', { name: '메모 저장' }).click()
  await expect(page.getByText('메모 저장 완료')).toBeVisible()

  await page.getByRole('button', { name: '상담 완료' }).click()
  const dialog = page.getByRole('dialog', { name: '상담 완료 전 확인' })
  await expect(dialog).toBeVisible()
  await dialog.getByRole('checkbox').check()
  await dialog.getByRole('button', { name: '확인하고 완료' }).click()

  await expect(page.getByRole('heading', { name: '상담 완료' })).toBeVisible()
  await expect(page.getByText(/후속 알림 상태: 앱 내 케어 생성/)).toBeVisible()
  await expect(page.getByText(/실제 금융 실행: 발생하지 않음/)).toBeVisible()
})
