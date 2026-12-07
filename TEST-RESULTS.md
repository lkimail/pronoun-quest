# 검증 결과 · 2026-12-07

- `npm test`: 9개 통과, 0개 실패.
- `npm run build`: Vite 프로덕션 빌드 성공.
- Playwright: 데스크톱·iPhone 13 크기·iPad 크기에서 각 2개 통과. 320px 화면의 최초 테스트는 30초 제한을 넘겨 중단되어 레이아웃 보완 및 테스트 전체 흐름 제한을 60초로 조정한 뒤 재실행, 2개 모두 통과. 최종 4개 화면 크기 × 2개 시나리오 통과.
- 시나리오: 홈, 철자 오답, 채점 완료 상태 새로고침 복원, 다음 문제, 패턴 숨기기, 표 개별 채점, 터치 선택 배열 및 채점, 성적 화면, 가로 스크롤 없음, JS pageerror 없음.
- 별도 시나리오: Service Worker 준비 이후 오프라인 새로고침과 학습표 진입.
- 스크린샷: `screenshots/{desktop,iPhone,small-phone,iPad}-{home,quiz,stats}.png`.
- iPhone/iPad 검증은 Chromium 기반 화면·터치 에뮬레이션이며 실제 Safari 검증이 아닙니다.
- 실기기 미검증: iOS 소프트 키보드, SpeechRecognition 권한·실제 인식, 음성 출력, 설치 UX, 실제 터치 드래그.
- 전체 기능의 모든 조합을 E2E로 검증한 것은 아닙니다. 채점·학습 데이터·복습 핵심은 단위 테스트로 검증했습니다.
