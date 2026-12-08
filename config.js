// 전자 게시판 설정
// API_URL: 구글 Apps Script 웹 앱 주소 (README의 2단계 참고).
//          비워두면 "로컬 모드"로 동작합니다 (이 PC 브라우저에만 저장, 미리보기용).
window.BOARD_CONFIG = {
  API_URL: '',

  SLIDE_SECONDS: 15,   // 슬라이드 기본 표시 시간(초) - 관리 페이지 설정이 우선
  REFRESH_MINUTES: 3,  // 수정 내용 확인 주기(분)
  RELOAD_HOUR: 4       // 매일 이 시각(0~23시)에 페이지 새로고침 (장시간 구동 안정용)
};
