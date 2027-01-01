import { App } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import { pageFromHash } from './types/navigation'

/** Android 뒤로가기 버튼·제스처. 열린 창 → 화면 왼쪽 위 뒤로가기 → 홈 → 앱 내리기 순서로 처리한다 */
export function handleBackButton(minimize: () => void) {
  const openModal = [...document.querySelectorAll<HTMLElement>('.MuiModal-root')].filter((modal) => !modal.classList.contains('MuiModal-hidden') && modal.getAttribute('aria-hidden') !== 'true').at(-1)
  if (openModal) {
    // MUI 창은 Escape 로 닫힌다. 처리 중이라 닫으면 안 되는 창은 각 화면의 onClose 가 막는다
    const focused = document.activeElement
    const target = focused && openModal.contains(focused) ? focused : openModal
    target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    return
  }
  const back = document.querySelector<HTMLAnchorElement>('.app-bar a[aria-label="뒤로가기"]')
  if (back) { back.click(); return }
  const page = pageFromHash()
  if (page === 'home' || page === 'welcome') minimize()
  else window.location.hash = '#home'
}

/** 웹 브라우저에서는 아무 일도 하지 않는다 */
export function setupNativeApp() {
  if (Capacitor.getPlatform() !== 'android') return
  void App.addListener('backButton', () => handleBackButton(() => void App.minimizeApp()))
}
