import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  // 스토어에 올린 뒤에는 바꿀 수 없다
  appId: 'com.wolgyedebugging.chagok',
  appName: '차곡차곡',
  webDir: 'dist',
  backgroundColor: '#F7F8FA',
  plugins: {
    // 앱은 밝은 화면만 있으므로 기기가 다크 모드여도 상태 표시줄 글자를 어둡게 둔다
    SystemBars: { style: 'LIGHT' },
  },
}

export default config
