# PSP Production (Lynksen, Ross Burylo), Awwwards

## L0 메타
- kind: rendered
- 출처: awwwards.com (rendered). 원본 https://productionportugal.com/ , 수상 페이지 https://www.awwwards.com/sites/psp-production
- 크레딧: Lynksen (PRO), Ross Burylo (수상 페이지 "by" 칸 둘). 사이트 HTML 에 제작 표기를 찾지 못했다 [측정]
- 쿨다운: `observations/` 전체에서 Lynksen, Burylo grep 0건 [측정]. 지시된 21개 제작사 목록과 겹치지 않는다
- 수상: Site of the Day (2026-11-18), SOTD 7.33/10. Design 7.5, Usability 7.06, Creativity 7.31, Content 7.44 (가중 40, 30, 20, 10). Usability 최저 [측정]
- 수상 설명: 수상 페이지 meta description 이 "...with 25+ years of experience and a portfolio of Porsche, BMW, Netflix's Money..." 에서 잘려 있어 전체 문장을 확인하지 못했다. 인용하지 않는다
- 캡처일: 2026-11-23, 라운드: 2026-W48 (로컬)
- 카테고리: 포르투갈과 스페인의 광고, 영화 제작 서비스 회사(production service). 작업 목록 100여 건(광고 브랜드, 넷플릭스 시리즈)
- 플랫폼: web-responsive. Webflow(마지막 게시 2026-11-12, `data-wf-*`) + jQuery 3.5.1 + GSAP 3.15(SplitText, ScrollTrigger, CustomEase) + Lenis 1.2.3(`lerp:.085`). 커스텀 코드가 HTML 안 `<style>` 25개(46,990 B)와 인라인 스크립트에 있다 [측정]
- 시장과 언어권: 영어(`lang="en"`), "ENG" 전환. 한국어 조판 해당 없음
- 측정 방법: `fetch-site.mjs`(exit 0) HTML 246,775 B, CSS 2개 합계 134KB(Webflow 공용 CSS + lenis.css) 정적 파싱. 다음에 `slop-scan --mode marketing --budget`(exit 0, 차단 0, 경고 15). 인라인 스크립트는 받은 HTML 안에서 텍스트로 읽었다(실행하지 않음). 대비는 WCAG 상대휘도 직접 계산.
  **렌더 미측정, 첫 화면 연출의 캔버스(`cutScreen.canvas`) 미측정, 영상 위 글자 대비 미측정, 홈 1페이지만**
- 수집 결함 [측정]: fetch-site 의 타입 램프 18단 중 앞쪽(10, 12, 14, 15, 16, 17, 18, 24, 32, 38, 40)은 W47 CRL 과 같은 **Webflow 기본 CSS** 값이다. collected.css 137,317 B 중 사이트 자신의 규칙은 `.w-layout-grid` 뒤 52,630 B(38%) 이다. C7 51종도 대부분 기본 CSS 와 커스텀 코드의 리터럴이다

## L1 기하
- [측정] 브레이크포인트는 Webflow 표준 991, 767, 479 에 1024, 1275(991 ~ 1275 구간), 1921 이상 하나를 더했다
- [측정] 반경은 0 과 50%, 그리고 비대칭 8값 반경(`43% 57% 65% 35% / 55% 45% 61% 39%`) 덩어리 모양 셋. 덩어리는 흐림 40 ~ 80px 을 건 배경 장식이다
- [측정] 첫 화면 진입 단추 `.home-intro__proceed` 의 바닥 여백이 `max(64px, calc(env(safe-area-inset-bottom) + 48px))`, 높이 최소 48px, `touch-action: manipulation`. 휴대폰 손가락 자리를 따로 계산한다

## L2 타이포
- [측정] **패밀리 둘을 짝으로 건다.** Neue Haas Grotesk Display Pro 700 과 PP Eiko Italic 300(세리프 이탤릭). 타이포 클래스 8개가 단계마다 짝을 이룬다. body 12/12, sub-heading 20(대문자 32), text 64/62, heading 96/94 (그로테스크/이탤릭 px)
- [계산] **이탤릭을 같은 단계에서 2px 작게 둔다**(62 대 64, 94 대 96, 0.97배). 굵기는 700 대 300 으로 2.3배 차이다. 한 문장 안에서 서체와 굵기를 동시에 바꿔 강조한다(`.text-span` 류 3개가 이탤릭만 지정)
- [계산] 데스크톱 램프 12, 20, 32, 64, 96. 비율 1.67, 1.6, 2.0, 1.5. 991 이하는 heading 32, text 20, sub-heading 16, body 12 로 줄고(heading 은 3분의 1, body 는 그대로), 1921 이상은 heading 만 `6vw`(1921px 에서 115.3px, 96 에서 1.2배 튐)
- [계산] **자간이 크기의 3% 상수다.** −.36px/12, −.6px/20, −.96px/32, −1.92px/64, −2.88px/96 이 모두 −.03em. 12px 본문부터 96px 제목까지 같은 비율이다
- [측정] 행간도 거의 상수. 90% 9회, 80% 4회, 96% 2회. 12px 본문 행간이 96%(굵은 것)와 90%(이탤릭)이다
- [측정] **글자를 질감으로 쓴다.** 첫 화면 연출의 작업명 목록(100여 건)이 `clamp(8px, .72vw, 13px)`, 991 이하 `clamp(7px, 1.25vw, 10px)`, 479 이하 **`clamp(4px, 1.32vw, 5.5px)`** 다. 읽히라고 둔 글자가 아니라 바탕 무늬이고, 스크립트도 이것을 `textureItems` 로 묶는다
- [측정] T8 경고 2건. `6vw`(1921 이상 heading) 와 `1.5vw`(소개 문단). 나머지 vw 글자는 `clamp` px 하한이라 통과
- 한글: 해당 없음

## L3 색
- [측정] 본문은 검정 바탕 흰 글자 축. 사이트 규칙의 색 `#fff` 48회, `#000` 11회, `#e5e5e5` 6회, 흰 50% 5회. 브랜드 색은 `--_colours---brand: #ff0063`(색상각 337°, 채도 1.0, 명도 .50) 하나이고 첫 화면 연출 바탕, 커서 모서리, 커서 시간 표시 점에 쓴다
- [계산] 흰 on 검정 21:1, 흰 50% on 검정 5.32:1, `#7f7f7f` on 검정 5.24:1, `#e5e5e5` on 검정 16.67:1
- [계산] **첫 화면(분홍 바탕)**: 흰 진입 단추 글자(24px, 900) **3.87:1**(큰 글자 3:1 통과, 본문 4.5:1 미달), 같은 바탕의 검정이라면 5.43:1. 민트 `#3ffbbf`(색상각 161°) 포커스 윤곽 on 분홍 **2.90:1**(비텍스트 3:1 미달). 민트는 분홍에서 색상각 176° 떨어진 거의 보색이다
- [계산] 글자 선택색 `#72f9c8` on `#ce0758` 4.24:1. 선택에도 보색 짝을 쓴다
- [측정] 테마 전환 0, 운영체제 다크 대응 0
- [측정] 대괄호 표식 `.bracket-mark` 는 흰 68% 알파. [계산] 검정 위 약 9:1 [추론: 바탕 검정 가정, 영상 위는 미측정]

## L4 표면과 깊이
- [측정] 그림자 6종(검정 알파, 대부분 Webflow 기본). 깊이는 영상 바탕과 흐림 덩어리(`filter: blur(40 ~ 80px)`, 불투명도 .85)와 비네트 `#590224d9`
- [측정] 덩어리 넷에 `perspective: 1000px`, `backface-visibility: hidden`

## L5 모션
- [측정] **첫 화면 연출의 시각표를 한 객체에 적는다.** `TIMING = { listStart: 0.2, listDuration: 3.4, itemStagger: 0.024, headingStart: 0.75, wipeFillDuration: 0.46, wipeRevealDuration: 0.4, wipeStagger: 0.065, entryPause: 1.2, listsFade: 2.65, textureFade: 2.95, cutStart: 3.6, handoffDuration: 0.2, cutScale: 4.15, zoomDuration: 0.9, zoomFade: 4.8, complete: 5.2 }`. 5.2초 연출의 모든 시점이 숫자 하나씩이다. CustomEase 4개(`homeIntroTravel`, `WipeFill`, `WipeReveal`, `Scale`)도 이름으로 둔다
- [측정] 연출 동안 스크롤을 잠그고(`lockScroll`) 연출 밖 요소에 `inert = true` 를 건다. **991 이하에서는 연출이 진입 단추 탭을 기다린다**(`requiresTap = matchMedia('(max-width: 991px)')`). 줄이기 설정이면 연출을 건너뛰고 정적 페이지를 바로 보인다(`if (!gsap || reducedMotion) showStaticPage`)
- [측정] CSS 커브는 `(.16,1,.3,1)` expo-out 이 대부분(27개 중 다수), 그 밖 `(.22,1,.36,1)`, `(.4,0,.2,1)`. 대괄호 라벨 전환 .32 ~ .48s, 커서 모서리 520ms, 테두리 색 360ms
- [측정] 계속 움직이는 것. 흐림 덩어리 넷이 `infinite`(8s, 15s, 25s `alternate`, 20s `fig8 linear`). 스크롤 중(`home-is-scrolling`, 굵은 포인터 기기만)과 구역이 비활성일 때(`data-media-active='false'`) 자동으로 `paused`. 화면 안 멈춤 단추 0
- [측정] **CSS 줄이기 블록 2개에 `.blob` 이 없다.** 하나는 커스텀 커서 전환, 하나는 목록 항목 전환(`.01ms`)만 다룬다. 줄이기 사용자에게 소개 구역 덩어리가 계속 도는지는 JS 미확인이라 [추론]. 정적 검사는 파일 어딘가에 줄이기 문자열이 있으니 M4s(경고)로 냈다. 덩어리가 줄이기에서도 돈다면 우리 기준으로는 M4(멈춤도 줄이기도 없음, 전 모드 차단)다
- [측정] **M4 거짓 음성.** HTML 에 `<video autoplay muted loop>` 5개와 `autoplay loop` 1개(Webflow 배경 영상, 재생 멈춤 단추 클래스 0)가 정적 속성으로 있다. 검출기는 CSS `infinite` 와 스크립트 `repeat:-1` 만 세고 `<video loop>` 속성은 보지 않는다. W47 Preymaker 의 영상은 JS 가 속성을 붙여서 못 봤지만, 이번에는 HTML 에 그대로 있는데도 놓쳤다
- [측정] 커스텀 커서(모서리 넷 프레임, 영상 위에서 재생 시간 표시). 줄이기에서 커서 전환을 끈다

## L6 구조와 IA (registry `takes_for_mode.marketing` 에 따라 marketing 모드에서만 유효)
- [측정] 순서: 첫 화면 연출(분홍 바탕, 작업명 목록 질감, 제목 닦아내기, 컷 화면 확대) 다음 영상 히어로 2개와 다음 영상 미리보기 다음 소개 h2 "We believe happiness…" 다음 "Premium full-scale production service partner in Portugal and Spain" 다음 브랜드 목록 다음 h3 "Skip the Hesitation. Come Say Hi" 다음 바닥글 영상
- [측정] **조작 라벨을 대괄호로 감싼다.** "[ WORK ] [ Commercials ] [ Long Format ] [ DIRECTORS ] [ CLIENTS ] [ LOCATIONS ] [ ABOUT ] [ ENG ] [ CONTACT US ] [ MENU ]". 대괄호 자체가 따로 움직이는 요소(`.bracket-mark`, `data-brackets`)다
- [측정] h1 0, h2 3(같은 소개 문장이 2번), h3 1. 영상 7개 중 6개가 `aria-hidden="true"`. `aria-label` 0. 건너뛰기 링크 문자열 있음. `focus-visible` 14곳, `outline:none` 또는 `0` 9곳
- [측정] 소개 h2 가 HTML 에 같은 문장으로 두 번(하나는 연출용 복사본으로 보인다 [추론])
- 빈 상태, 오류: 404 페이지 있음(수상 태그와 URL). 내용 미측정

## L7 톤과 이미지
- [측정] 보이스: 1인칭 복수의 다짐. 원문 "We believe happiness—ours and yours—comes from clarity, calm, and clever problem-solving." 와 "Skip the Hesitation." 카피 밀도는 소개 한 문단이고, 나머지 744단어 대부분이 작업명 목록이다
- [측정] 이미지 전략: 영상 우선(히어로 2, 미리보기 1, 흑백 1, 바닥글 1, 배경 1). `<img>` 0
- 브랜드가 실리는 곳: 그로테스크 700 과 세리프 이탤릭 300 의 짝, 분홍 하나와 민트 보색, 대괄호 라벨

## L8 판정
- **신선함**: (L5) **첫 화면 연출의 모든 시점을 이름 붙은 숫자 한 객체(`TIMING`, 16항목)에 적는다.** 연출이 촬영 콜시트처럼 읽히고, 한 값을 바꾸면 뒤 시점이 함께 밀린다. 그리고 991 이하에서는 연출이 탭을 기다려 사용자가 시작을 정한다.
  (L2) 그로테스크 700 과 이탤릭 300 을 단계마다 짝으로 두고 이탤릭을 0.97배로 낮춘다.
  (L2) 작업명 100여 건을 4 ~ 13px 질감으로 깐다(글자를 무늬로)
- **포화**: (L2, L6) **대괄호 대문자 조작 라벨.** 같은 주 197 Historias(++hellohello 외)도 "[ Grilla ] [ Omitir ]" 로 같은 꼴이다. 서로 다른 제작사 둘 [측정]. (L5) expo-out 계열 커브, Lenis, 흐림 덩어리 배경, 멈출 수 없는 반복 영상(W46 ViV, W47 Preymaker 에 이어). (L6) 커서를 따라다니는 프레임
- **이식 최소단위**: **연출의 시각표를 이름 붙은 숫자 한 곳에 모으고, 작은 화면에서는 연출 시작을 사용자 탭에 맡긴다.** 줄이기 설정이면 연출 전체를 건너뛰고 끝 화면을 바로 보인다
- **트레이드오프 쌍**
  - 얻은 것: 5.2초 연출을 숫자 16개로 조율할 수 있고, 휴대폰에서는 탭 전까지 기다려 영상 자동 재생과 스크롤 잠금이 사용자 동작 뒤에 온다. 줄이기 사용자는 연출 없이 바로 들어간다. 이탤릭 짝 덕에 한 문장 안에서 서체와 굵기 두 채널로 강조가 선다
  - 포기한 것: **멈출 권리와 첫 진입의 속도.** 반복 영상 6개에 멈춤 수단이 없고, 흐림 덩어리는 자동으로만 멈춘다. 연출 동안 스크롤이 잠기고 나머지가 `inert` 라 데스크톱 첫 진입은 약 5.2초 동안 조작할 수 없다([계산], 줄이기 제외). 첫 화면 단추는 분홍 위 흰 글자 3.87:1, 민트 포커스 윤곽 2.90:1 이다. 자간과 행간을 크기와 무관한 상수(−.03em, 90%)로 두어 12px 본문도 96px 제목과 같은 촘촘함을 받는다

## L9 적용 가능 모드
- `tool`: **부분 적용.** 시각표를 이름 붙은 상수 한 곳에 모으는 것(전환 시간 정의), 손가락 자리 `max(64px, safe-area + 48px)`, 줄이기에서 연출을 통째로 건너뛰는 분기. 반복 영상, 4px 질감 글자, 상수 자간 −.03em, 연출 중 `inert` 는 불가(M4, 불변항 Ⅰ)
- `consumer`: 부분 적용. 작은 화면에서 연출 시작을 탭에 맡기는 것, 선택색까지 보색 짝으로 맞추는 배색. 반복 영상은 화면 안 멈춤 단추와 줄이기 정지를 붙여서만
- `marketing`: 적용. 이름 붙은 시각표, 그로테스크와 이탤릭 짝, 작업명 질감 첫 화면. **단 포커스 윤곽은 분홍 위 3:1 이상 색으로, 반복 영상에는 멈춤을 붙일 때만**
- `graphic`: 적용. 분홍(색상각 337°, 채도 1.0)과 민트(161°, 176° 차이) 보색 짝, 700 대 300 굵기 짝, 이탤릭 0.97배 보정, 글자 목록을 무늬로 쓰는 조판
