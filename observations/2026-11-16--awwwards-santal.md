# SANTAL (The First The Last), Awwwards

## L0 메타
- kind: rendered
- 출처: awwwards.com (rendered). 원본: https://santalarch.com 수상 페이지: https://www.awwwards.com/sites/santal
- 크레딧: The First The Last (PRO), Inna Tskhay, Maksym Stepenko (수상 페이지 "by" 칸). 사이트 바닥글 "Dev. by" 링크도 The First The Last.
  쿨다운: 2026-10-19 이후 `observations/` 파일에서 First The Last, Tskhay, Stepenko grep 0건 [측정]
- 수상: Site of the Day (2026-11-15). SOTD 7.25/10. Design 7.42, **Usability 6.89**, Creativity 7.43, Content 7.29 (Usability 최저, 유일하게 7 미만).
  [계산] 가중 40/30/20/10 으로 다시 더하면 7.25 로 일치
- 수상 설명(원문, 수상 페이지 본문 h3 에서 전체 문장 확인): "Santal Architecture — the team behind a private villa commissioned by a legendary watchmaking house, a project where architecture borrowed the logic of haute horlogerie."
- 캡처일: 2026-11-16. 라운드: 2026-W47 (로컬)
- 카테고리: 건축 설계 사무소(스위스 루가노, 주소는 사이트 표기) 홈페이지. 태그 architecture, luxury, infinite-scroll, 3d, webgl, gsap, blender
- 플랫폼: web-responsive, 브레이크포인트 1개(1023/1024px). Nuxt(Vue) + Strapi(`/api/strapi/main`) + GSAP(SplitText, morphSVG) + Lenis + Swiper + Lottie + Three.js(`WebGLRenderer` 참조 존재) + WebCodecs `VideoDecoder` 프레임 엔진(캔버스 2개)
- 시장: 영어(`lang="en"`), 유럽과 중동 프로젝트(본문). 한국어 조판 해당 없음
- 측정 방법: `fetch-site.mjs` exit 0. HTML 229,342 B(인라인 style 57,162 B) + CSS 2개(합계 수집본 508,873 B). 다음에 `slop-scan --mode marketing --budget`(exit 1).
  CSS 를 미디어 쿼리 문맥째 평탄화해 셀렉터별로 집계했고 WCAG 상대휘도로 대비를 직접 계산했다(알파는 바탕 합성 후).
  외부 JS 2개(엔트리 `/_nuxt/DrgmgFce.js` 412,549 B, 페이지 청크 `/_nuxt/tMB0Uc8w.js` 438,536 B)를 텍스트로 1회씩 받아 grep 했다(`.scan/santal-js/`, 실행하지 않음, slop-scan 대상 아님).
  **렌더 미측정**. 홈 1페이지만. 캔버스 프레임 영상과 Three.js 장면은 미측정
- 수집 결함 [측정]: 1. fetch-site 의 링크 정규식이 `rel="prefetch" as="style"` 인 `index.4_khxnMZ.css` 까지 받았다. 이번에는 같은 페이지의 컴포넌트 CSS 라 오염은 없고 중복만 생겼다.
  2. 인라인 style 이 `page.html` 과 `collected.css` 양쪽에 들어가 slop-scan 이 같은 규칙을 여러 번 센다. 무한 회전 규칙 2개가 "collected.css 4개 + page.html 2개" 로 나왔다(`company-location-line-rotate-y` 선언이 인라인 1, 수집본 2)

## L1 기하
- [측정] **모든 치수가 시안 폭 한 변수의 함수다.** `body,html{font-size:calc(16/var(--viewport-width)*100vw)}`, `:root{--viewport-width:1440}`, 1023px 이하 `416`. 나머지 크기는 전부 rem 이다(글자 28선언, 간격 토큰, 그리드).
  [계산] 1rem = 1440 시안에서 화면 폭의 1.111%, 416 시안에서 3.846%. 같은 계열은 W45 MECHA(루트 rem + vw 보간), W46 Grids(`--s` 배율), W46 Extrafazant(em 토큰), 이번 주 Preymaker 의 루트 vw
- [측정] 그리드 8열(모바일 4열), `minmax(0,1fr)`, 열 간격 1rem, 좌우 여백 .5rem. [계산] 1440 에서 열 164px, 간격:열 = 0.098 이고 이 비율은 폭과 무관하게 고정이다
- [측정] 간격 토큰 이름이 1440 시안 px 이다. `--offset-2/4/6/8/12/16/32/72/128/172/256`(값은 px÷16 rem). 모바일에서는 값을 **한 칸씩 내려 다시 지정**한다(256 자리에 172, 172 자리에 128, 128 자리에 88, 72 자리에 64, 32 자리에 24).
  [계산] 데스크톱 위쪽 계단 비율 2.25, 1.78, 1.34, 1.49. 모바일 축소율은 단마다 .67~.89 로 다르다(비례 축소가 아니다). 이름과 실제 값이 모바일에서 어긋난다
- [측정] **구간 경계에서 크기가 끊긴다.** [계산] 본문 `.p1` 이 1023px 에서 41.8px, 1024px 에서 11.4px(3.7배 낙차). 1024px 노트북에서 캡션 `.c2` 7.1px, `.c3` 5.7px. 768px 세로 태블릿에서는 본문 31.4px, `.h1` 232.6px
- [측정] **가로로 눕힌 작은 화면은 내용을 숨긴다.** `@media screen and (max-width:1023px) and (orientation:landscape)` 에서 `#__nuxt{opacity:0}` 과 고정 배경 그림 `rotate-phone.webp`(z-index 9999, `content:""`, 글자 대체 0)
- [계산] **데스크톱 창을 확대해도 같은 일이 생긴다.** 창이 가로로 긴 한 CSS 폭이 1023 이하가 되면 위 쿼리가 참이다. 1440 창은 확대 140.8% 초과(150% 단계), 1920 창은 187.7% 초과(200% 단계)에서 사이트가 회전 안내 그림으로 바뀐다. 렌더 미확인
- [측정] 반경 2값(0, 50%). 각진 면과 원(커서, 점)만 있다
- [측정] 단면 겹침이 레이아웃의 주 수단이다. `.works{margin-top:-125lvh}`, `.process{margin-top:-200lvh}`, `.contact{margin-top:-150lvh}`, `.company{margin-top:-90lvh}` 와 sticky 로 다음 장이 앞 장 위로 올라온다
- [측정] 사소한 결함: `.plash{grid-template-columns:1}` 은 유효하지 않은 값

## L2 타이포
- [측정] 단일 패밀리 Helvetica(자체 woff2 400, 500 두 파일). `.h5` 700 과 캡션 600 은 파일이 없어 [추론] 브라우저 합성 굵기다
- [측정] 램프(1440): h1 14.625rem(234px, 대문자) / h2 6.125(98) / h3 3.125(50) / h4 2.0625(33) / p1 1(16) / c1 .75(12) / c2 .625(10) / c3 .5(8).
  [계산] 인접 비율 2.39, 1.96, 1.52, 2.06, 1.33, 1.20, 1.25. 비등비이고 제목 쪽 점프가 2배 안팎이다. h1:c3 = 29.25배
- [측정] 모바일(416 시안): h1 7.875 / h2 4 / h3 1.75 / h4 1.75 / p1 1.0625 / c1 .875 / c2 .75 / c3 .625 / 저작권 .5rem. [계산] 390px 에서 118, 60, 26.3, 26.3, 15.9, 13.1, 11.3, 9.4, 7.5px. **모바일에서 h3 와 h4 가 같은 크기**가 되어 한 단계가 사라진다
- [측정] **자간이 크기의 함수다.** h1 −.1em, h2 −.05em, h3와 h4 −.03em, p1, c1, c2 −.02em, c3 0. **행간도 크기의 함수다.** h1 87%, h2 88%, h3 100%, h4 108%, p1 128%, c1 120%(모바일 115%), c2 116%, c3 119%
- [측정] 무게 반비례. 큰 제목은 전부 400, 가장 작은 라벨 c1, c2-sb, c3 가 500. W46 ViV 와 같은 꼴
- [측정] T8 경고는 1건뿐이다(루트 선언 `calc(16/var(--viewport-width)*100vw)`). 나머지 rem 28선언은 통과한다. 검출 자체는 맞다. 다만 경고 1건이 사이트 글자 전부를 대표한다
- [계산] **확대에는 두 단계로만 반응한다.** 1440 창에서 확대 100~140% 동안 루트는 기기 픽셀 16px 그대로다(vw 가 확대를 상쇄). 150% 이상은 모바일 시안으로 넘어가 기기 픽셀 55.4px 로 뛴다(약 3.5배). 그런데 그 구간은 위 L1 의 회전 안내로 가려진다. 사용자 기본 글자 크기 설정은 반영되지 않는다(루트에 rem, em 항 0)
- [측정] 본문 전체 `user-select:none`, `-webkit-user-drag:none`(body, html). `user-select:text` 되돌림 0. 그래서 주소, 메일 주소도 끌어 선택할 수 없다
- 한글: 해당 없음

## L3 색
- [측정] 무채 2단 + 오류색 1. 잉크 `--c-base-dark-primary`(명도 .06) on 바탕 `--c-base-light-primary`(명도 .94) **16.82:1**. 두 값이 명도 양 끝에서 같은 거리(.06)에 있어 반전해도 대비가 같다
- [측정] 보조 글자는 회색 hex 가 아니라 **잉크의 알파**다. 어두운 40%(`--c-dark-secondary`, `-40`) on 밝은 바탕 **2.60:1**(작업 캡션 `.project-caption` 8px, 연락처 제목, 성공 안내). 밝은 40%(`#f2f0f066`) on 어두운 바탕 **3.50:1**(팀 직함 10px). 어두운 30% on 밝은 바탕 1.99:1(국가 목록 이름). 선택 행 바탕 20% 위 30% 글자 1.89:1. 전부 본문 4.5:1 미달
- [측정] 오류색 `--c-error`(색상각 0°, 채도 .60, 명도 .35) on 밝은 바탕 7.53:1. 그러나 입력 양식은 **늘 어두운 팝업**(`.popup` 바탕 `--c-base-dark-primary`, 입력칸 바탕 투명) 안에 있어서 실제 쌍은 **2.23:1** [계산, 렌더 미확인]. 오류 시 입력 밑줄도 같은 색이라 비텍스트 3:1 에도 미달
- [측정] 팝업 입력칸 자리표시 글자 20% 1.74:1, 입력칸 밑줄 10% 1.26:1(비텍스트 3:1 미달)
- [측정] **테마는 사용자 버튼이다.** `aria-label="Invert color"` 버튼, 초기값은 `localStorage` 다음에 `prefers-color-scheme`(JS 확인), 결과는 `:root[data-theme=dark]`. 다크는 **역할 변수 4개를 맞바꾸는 반전**이다(`--c-light-primary`, `--c-light-secondary`, `--c-dark-primary`, `--c-dark-secondary`).
  이 넷을 `@property`(`syntax:"<color>"`)로 등록해 `html` 의 transition .5s 로 페이지 전체 색이 보간된다
- [측정] **고정 면은 테마를 따르지 않는다.** 쿠키 띠, 메뉴, 팝업은 `--c-base-*` 를 써서 두 테마 모두 어두운 바탕에 밝은 글자(16.82:1). 이미지와 로고는 테마마다 filter 사슬로 뒤집는다. 캔버스 영상은 테마별 쌍 자산(`/sequences/watch_black.json`, `watch_white.json`, JS 문자열)
- [측정] 장 단위로도 바탕이 바뀐다(`.main-page.dark` 가 바탕을 `--c-dark-primary` 로). 헤더, 선, 커서, 반전 버튼은 `mix-blend-mode:difference` 라 대비가 아래 내용에 따라 달라진다. **미측정**
- [측정] slop-scan 색 6단계 중 Swiper 기본값 `--swiper-theme-color` 는 미사용 프리셋이다. 영상 가장자리 그라디언트의 `#111` 은 잉크 토큰(명도 .06)과 거의 같은 별도 값(명도 .07, C7)
- 캔버스(프레임 영상)와 WebGL 장면의 색은 미측정

## L4 표면과 깊이
- [측정] 그림자 0, backdrop-filter 0. 깊이는 1. sticky 단면 겹침 2. `clip-path` 열림(작업 목록 `inset(0 50%)` 에서 가운데로부터 펼침) 3. difference 블렌드 반전으로 만든다
- [측정] 층 토큰 `--z-bg -1, default 0, common 1, header 10, preloader 20` + 1100 + 회전 안내 9999. 흐림은 목차 항목이 나타날 때 `blur(2px)` 에서 0 으로 가는 전환 하나뿐

## L5 모션
- [측정] **커브 1개, 듀레이션 3단 토큰.** `--ease-out:cubic-bezier(.25,1,.5,1)`, `--transition-fast .3s`, `--transition .5s`, `--transition-slow .8s`. [계산] 1 : 1.67 : 2.67. CSS 의 transition 은 전부 이 토큰을 쓴다(자동완성 바탕 숨김용 `5000s` 관용구 제외)
- [측정] 글자 호버는 **같은 라벨을 두 번 찍어 위로 밀어 올린다**(`.slide-up-button-text` 40개 = 라벨 20개). 밑줄은 두 번째 사본을 `color:transparent` 로 두고 `clip-path` 로 그린다(`.button-text` 12개 = 6개). 호버 규칙은 `@media (hover:hover)` 13곳으로 터치 기기에서 꺼진다
- [측정] 데스크톱(1024px 이상)은 `*,:after,:before{cursor:none!important}` 로 시스템 커서를 모든 곳에서 숨기고 2.5rem 원 커서(difference 블렌드)를 쓴다. 입력칸의 글자 커서 모양도 사라진다
- [측정] 스크롤은 Lenis(`duration:1.8`, `wheelMultiplier:.65`, `infinite` 옵션)와 GSAP. **DOM 끝에 헤더와 히어로 사본이 한 번 더 있다**(바닥글 뒤) 그래서 [추론] 끝에서 처음으로 이어지는 무한 스크롤이다
- [측정] **멈출 수 없는 반복 2갈래.** 1. CSS. 국가 12개를 단 선 12개가 3D 로 24초 `linear infinite` 회전(`.location-line`, `.location-text`). slop-scan M4 가 잡았다(참 양성). 2. JS. 지구본 선 4개를 `morphSVG` 로 `repeat:-1`, 6초, 1.5초 엇갈림(데스크톱, 모바일 각각). 외부 청크라 M4 가 보지 못한다(거짓 음성)
- [측정] **CSS `prefers-*` 0건**(M3 차단 정당). JS 에는 움직임 줄이기 분기가 **1곳** 있다. 국가 궤도의 마우스 기울임(`--tilt-x`, `--tilt-y`)을 0 으로 만든다. 그러나 같은 요소의 24초 회전과 지구본 모핑은 그대로 돈다. 가장 작은 움직임만 끈다
- [측정] 캔버스는 WebCodecs `VideoDecoder` 가 청크 영상을 프레임 단위로 풀어 2D 캔버스에 그리는 엔진이다(Cache API 사용, `activeframe-v1`). [추론] 스크롤 위치에 프레임을 맞추는 방식. 프레임 내용과 속도는 미측정
- [측정] **slop-scan 예산의 모션 9단계는 부풀려진 수다.** 듀레이션 정규식 `(\d+)(ms|s)` 가 소수점 앞자리 없는 `.3s` 를 3000ms 로 읽는다(`0.3s` 도 같다). 그래서 토큰 정의(300, 500, 800 바르게 읽힘)와 같은 값이 3000, 5000, 8000 으로 한 번 더 세어진다.
  실제 CSS 값은 6개(.3, .5, .8, 24s 궤도, 1s Swiper 회전자, 5000s 관용구)이고 설계 토큰은 3개다
- [측정] 사용되지 않는 `@keyframes ticker` 가 컴포넌트마다 생성되어 수집본에 73번(인라인 30) 있다. [추론] 공통 SCSS 에서 새는 죽은 코드
- 상태 점멸 없음

## L6 구조와 IA (registry `takes_for_mode.marketing` 이라 marketing 모드에서만 유효)
- [측정] 순서: 쿠키 띠, 반전 버튼, 헤더(로고 + 앵커 6개), 히어로("Architecture Shapes Perception"), 철학(캔버스 + Bold, Confident, Quiet), 접근, 문(캔버스 + 원칙 4), 작업 12건 + "Load more", 서비스("we do" 를 h1 크기로, Swiper 5), 과정(아코디언 6단), 회사(국가 궤도 + 팀 3인), 연락("Let’s Talk" 팝업 양식, 메일 3, 주소, 디지털 인프라 펼침), 바닥글, 다음에 헤더와 히어로 사본. 한 페이지 앵커 이동뿐
- [측정] `<h1>` 0개. 히어로 문장은 `<p>` 이고 시각적 h1(`.h1`)은 서비스 장의 "we do"(h2)다
- [측정] **과정 6단의 설명이 전부 같은 문장이다**(고유 1/6). 범위 목록도 42항목 중 고유 7개로 6단에 같은 7줄이 반복된다. [추론] 자리 채움 원고가 그대로 배포됐다. 작업 사진 대체 글자도 "Project 001" 식 번호뿐이다
- [측정] **라벨 26개가 DOM 에 두 번 있고 둘 다 `aria-hidden` 이 없다**(호버 밀어 올리기 20, 밑줄 사본 6). 바깥 글자 추출에서 "Philosophy Philosophy", "Decline Decline", "Let’s Talk Let’s Talk" 로 나온다. [추론] 화면 읽기 프로그램이 두 번 읽는다.
  slop-scan IA9(정보 1건)는 이 사본을 "메뉴 항목 6/8 개에 설명문" 으로 읽었다. 설명문이 아니라 같은 라벨의 사본이다(거짓 양성)
- [측정] 보이는 글자와 화면 읽기 이름이 다르다. 바닥글 링크는 "Dev. by" + 로고인데 `aria-label="The First The Last agency"`(보이는 글자가 이름에 들어 있지 않다). W46 이 상신한 `#80` 과 같은 모양의 **네 번째 제작사**
- [측정] **포커스 표시 제거.** `a:focus-visible,button:focus-visible,input:focus-visible{border:none;outline:none}`. 대체는 입력칸만(`:has(.input:focus)` 로 밑줄 불투명도 .1 에서 1). 링크와 버튼은 0.
  slop-scan IA7 경고 2건은 이것을 맞게 가리키지만 이유가 다르게 나온다. 수집본 쪽은 "border-width 0 에서 none" (둘은 같은 렌더)이라 적고 `outline:none` 을 말하지 않는다. page.html 쪽은 그 규칙이 외부 CSS 에 있어 ":focus-visible 이 없다" 로 나온다
- [측정] 팝업 양식이 열릴 때 `document.activeElement?.blur()` 로 포커스를 버린다. Escape 로 닫고 Enter 로 다음 단계(JS 확인). [추론] 키보드 사용자는 팝업 안에서 위치를 잃는다
- [측정] 회전 안내(L1)는 WCAG 1.3.4(방향) 위반 꼴이다. 가로 휴대폰과 확대한 데스크톱 창이 함께 막힌다
- 빈 상태, 오류 상태: 양식 오류 문구와 제출 성공 화면(`.popup.submitted`, 밝은 바탕으로 반전)은 있다. 로딩은 사전 로더 + 사진 `is-loading`

## L7 톤과 이미지
- [측정] 보이스: 짧은 단정문과 형용사 셋. "Bold presence. Quiet execution.", "Bold" "Confident" "Quiet", "Inspiration defines direction — engineering secures it." I4 카피 템플릿 미발화
- [측정] 디지털 인프라 장이 사이트 호스팅을 브랜드 주장으로 쓴다. "an underground data centre built inside a former civil-defence bunker in Lucerne." 건축의 "보이지 않는 결정" 을 웹사이트 자신에게 적용한다
- [측정] 이미지: 사진(작업 12, 서비스 5, 팀 3) + 캔버스 프레임 영상 2 + 선 SVG(지구본). 시계 영상 자산이 테마별로 둘 있다(L3). 수상 설명의 시계 제조사 이야기를 영상으로 잇는다
- 브랜드는 색이 아니라 1. 단일 Helvetica 의 크기와 자간 2. 무채 반전 3. 겹침 스크롤에 실려 있다

## L8 판정
- **신선함**: (L3) **색 토큰을 "고정 면"과 "역할" 두 층으로 나누고, 테마 전환은 역할 4개만 맞바꾼다.** 역할 4개를 `@property` 로 등록해 전환이 .5초 보간된다. 쿠키, 메뉴, 팝업은 두 테마에서 같은 모양으로 남는다. 영상 자산까지 테마별로 쌍을 둔다.
  (L2) 자간과 행간을 둘 다 크기의 함수로 둔 8단 램프(−.1em 87% 에서 0 119% 까지)
- **포화**: (L1, L2) 시안 폭 하나로 전부를 vw 화하는 루트. W45 MECHA, W46 Grids, Extrafazant 에 이어 이번 주 Preymaker 와 함께. 구간 경계의 크기 낙차(W45 MECHA 의 991px 단절과 같은 꼴).
  (L6) 포커스 윤곽 제거(W46 ViV, Grids). 줄이는 대신 막는 안내판(W46 Grids 의 데스크톱 전용에 이어 가로 화면 차단). 보이는 글자와 다른 화면 읽기 이름(`#80`, 네 번째 제작사).
  (L5) 멈출 수 없는 장식 반복(W45 MECHA, W46 ViV, Grids). 시스템 커서 숨김(W45 MECHA)
- **이식 최소단위**: **다크 테마를 "역할 색 4개 맞바꿈" 으로 만들고, 메뉴와 대화상자 같은 고정 면은 `--c-base-*` 로 테마 밖에 둔다. 그리고 고정 면에는 그 면 전용의 상태색(오류 등)을 따로 둔다.**
  마지막 문장은 SANTAL 이 하지 않은 것이고, 아래 포기한 것이 그 이유다
- **트레이드오프 쌍**
  - 얻은 것: 변수 4개로 페이지 전체가 뒤집히고, 등록된 색이라 반전이 끊기지 않고 .5초에 흐른다. 잉크와 바탕이 명도 양 끝에서 같은 거리라 어느 테마든 본문 16.82:1 이 같다. 고정 면은 테마를 몰라도 되므로 팝업과 메뉴를 한 벌만 만든다.
    덧붙여 시안 폭 한 변수로 1440과 416 시안이 어느 폭에서나 같은 비율로 나온다
  - 포기한 것: **역할 밖에 남은 색.** 오류색 하나를 밝은 바탕 기준(7.53:1)으로 정해 두었는데 양식은 늘 어두운 팝업에 있어 실제로는 2.23:1 이다([계산]). 보조 글자는 알파 40% 라 2.60:1, 3.50:1 에 머문다.
    그리고 **확대와 키보드.** 확대 100~140% 는 글자가 커지지 않고 150% 부터는 회전 안내 그림이 내용을 가린다([계산]). 사용자 글자 설정은 무시되고, 포커스 윤곽은 지워졌으며, 장식 회전 두 갈래는 멈출 길이 없다

## L9 적용 가능 모드
- `tool`: **부분 적용.** 고정 면(`--c-base-*`)과 역할 색 2층 토큰, 역할 4개 맞바꿈 다크 테마, 사용자 버튼 + `prefers-color-scheme` 초기값 + 기억. 단 고정 면 전용 오류색을 둔다. 루트 vw, 커서 숨김, 포커스 제거, 텍스트 선택 금지, 회전 안내 차단은 불가(Ⅰ-1, T8, M3, M4)
- `consumer`: 부분 적용. 사용자가 고르는 반전 버튼과 그 기억, 테마별 쌍 자산(사진, 영상). 역할 색 보간은 움직임 줄이기에서 즉시 전환으로 바꿀 때만
- `marketing`: 적용. sticky 단면 겹침 서사, 무채 2단 + difference 블렌드 크롬, 끝에서 처음으로 잇는 스크롤. **궤도와 모핑 반복에는 화면 안 멈춤과 움직임 줄이기 정지를, 가로 화면에는 차단 대신 축약판을**
- `graphic`: 적용. 단일 그로테스크 8단 램프(h1:c3 29배), 자간과 행간을 크기에 따라 함께 조이는 조판(234px 에서 −.1em, 87%), 큰 제목 400과 작은 라벨 500 의 무게 반비례
