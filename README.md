# Areum By Lim - 다국어 홈페이지

Areum By Lim의 프리미엄 K-Beauty 화장품 브랜드를 위한 다국어 홈페이지입니다.

## 프로젝트 개요

이 프로젝트는 Areum By Lim 브랜드의 제품을 홍보하기 위한 모던하고 우아한 다국어 웹사이트입니다. 참고 사이트인 [Oclearien](https://oclearien.co.kr/index.html)의 디자인 철학을 바탕으로 개발되었습니다.

## 주요 기능

- **다국어 지원**: 한국어, 영어, 중국어, 일본어 지원
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기 지원
- **모던한 UI/UX**: 깔끔하고 세련된 디자인
- **제품 필터링**: 카테고리별 제품 필터 기능
- **스크롤 애니메이션**: AOS(Animate On Scroll) 라이브러리 활용

## 프로젝트 구조

```
ABL/
├── index.html          # 메인 HTML 파일
├── css/
│   └── style.css       # 메인 스타일시트
├── js/
│   ├── main.js         # 메인 JavaScript 로직
│   └── i18n.js         # 다국어 지원 시스템
└── README.md           # 프로젝트 설명서
```

## 사용 기술

- **HTML5**: 시맨틱 마크업
- **CSS3**: 모던 CSS 스타일링 (Flexbox, Grid)
- **JavaScript (ES6+)**: 인터랙티브 기능
- **Swiper.js**: 이미지 슬라이더
- **AOS**: 스크롤 애니메이션
- **Google Fonts**: Noto Sans KR, Roboto

## 설치 및 실행

1. 프로젝트를 로컬에 클론하거나 다운로드합니다.

2. 웹 서버를 통해 실행합니다.
   - 로컬 개발 서버 사용 예시:
   ```bash
   # Python 3 사용 시
   python -m http.server 8000
   
   # Node.js http-server 사용 시
   npx http-server -p 8000
   ```

3. 브라우저에서 `http://localhost:8000` 접속

## 다국어 지원

웹사이트는 다음 4개 언어를 지원합니다:

- 한국어 (ko)
- English (en)
- 中文 (zh)
- 日本語 (ja)

언어는 헤더의 언어 선택 메뉴를 통해 변경할 수 있으며, 선택한 언어는 로컬 스토리지에 저장되어 다음 방문 시에도 유지됩니다.

## 제품 정보

현재 웹사이트에 표시되는 제품:

1. **아름바이림 킵아이크림 17g, 킵보습크림 50g** (세트)
   - 가격: 39,200원

2. **아름바이림 킵아이크림 17g**
   - 가격: 22,500원
   - 상태: 품절

3. **아름바이림 보습크림 50g**
   - 가격: 21,600원
   - 상태: 품절

## 커스터마이징

### 색상 변경

`css/style.css` 파일의 `:root` 변수를 수정하여 색상을 변경할 수 있습니다:

```css
:root {
    --primary-color: #2c2c2c;
    --secondary-color: #f5f5f5;
    --accent-color: #d4a574;
    /* ... */
}
```

### 텍스트 수정

`js/i18n.js` 파일의 `translations` 객체를 수정하여 각 언어별 텍스트를 변경할 수 있습니다.

### 제품 추가

`index.html` 파일의 제품 섹션에 새로운 제품 카드를 추가하면 됩니다. `data-category` 속성을 사용하여 카테고리를 지정합니다.

## 브라우저 호환성

- Chrome (최신 버전)
- Firefox (최신 버전)
- Safari (최신 버전)
- Edge (최신 버전)

## 향후 개선 사항

- 제품 상세 페이지 추가
- 쇼핑 카트 기능 구현
- 검색 기능 구현
- 사용자 리뷰 시스템
- 관리자 대시보드

## 라이선스

이 프로젝트는 Areum By Lim의 저작물입니다.

## 문의

프로젝트에 대한 문의사항이 있으시면 info@areumbylim.com으로 연락주세요.

