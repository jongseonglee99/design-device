# Extrafazant (Dylan Brouwer) — Awwwards

## L0 메타
- kind: rendered
- 출처: awwwards.com (rendered) · 원본: https://www.extrafazant.nl/ · 수상 페이지: https://www.awwwards.com/sites/extrafazant
- 크레딧: Dylan Brouwer (PRO, 수상 페이지 「by」 칸 단독) · 쿨다운: 2026-10-12 이후 관측 site 크레딧과 겹치지 않음 [측정 — `observations/` 전수 grep 0건]
- **★ 같은 리소스 라이브러리 주의** [측정]: 이 사이트 JS 가 `CustomEase.create("osmo","0.625, 0.05, 0, 1")` 로 **곡선에 이름을 붙여** 기본값으로 쓴다(`gsap.defaults({ease:"osmo", duration:.6})`).
  W44 Spyker(The Brink) · A24(Klaassens) 관측이 「독립 제작자 2곳에서 반복」 으로 센 바로 그 곡선이고, A24 의 유동 스케일 공식(`--size-font = clamp(992px, 100dvw, 3840px) / (1920/16)`)과 곡선 `(.509,.188,.041,.989)` 도 이 사이트에 그대로 있다.
  컴포넌트 이름도 같은 계열이다(`button-052` · `button-093` · `bunny-bg` · `marquee-advanced` · `data-momentum-hover-init`). [추론] 세 사이트가 같은 웹플로 리소스 라이브러리(이름이 곡선에 남은 「osmo」)에서 가져왔다 — **이 셋의 겹침은 독립 수렴으로 세면 안 된다**
- 수상: Site of the Day (2026-11-08) · SOTD 7.24/10 — Design 7.23 · Usability 7.23 · Creativity 7.28 · **Content 7.22** (Content 최저 — 네 항목 차 0.06)
- 수상 설명(원문): "Extrafazant is a video and animation studio from Tilburg, The Netherlands. Making visual content for brands that aren't afraid to stand out."
- 캡처일: 2026-11-09 · 라운드: 2026-W46 (로컬)
- 카테고리: 영상·애니메이션 스튜디오 자사 사이트 · 플랫폼: web-responsive — Webflow + jQuery 3.5.1 + GSAP 3.15(CustomEase · SplitText · DrawSVG · ScrollTrigger · Inertia) + Barba 2.10 + Lenis 1.3.17 + hls.js(Bunny CDN 영상) + Reform Digital cookie-flow
- 장르: 자동차 아님
- 시장·언어권: 네덜란드(`lang="nl-NL"`, 본문 네덜란드어 · 쿠키 설명 일부 영어 병기) — 한국어 조판 해당 없음
- 측정 방법: `fetch-site.mjs` — HTML 157,435 B + 외부 CSS 1개(합계 254,029 B, 주석 포함) 정적 파싱 → `slop-scan --mode marketing --budget`(exit 0) → 보조 집계(`:root` · 테마 블록 · 인라인 `style` 색 · `aria-label` 과 보이는 글자 대조) → WCAG 상대휘도 직접 계산 →
  **사이트 전용 JS 번들 1개(`cdn.odyn.dev/…/bundle.js`, 60,830 B)를 텍스트로 1회 받아 grep**(`.scan/extrafazant-js/`). **렌더 미측정** · 홈 1페이지만 · Webflow 기본 CSS·컴포넌트 프리셋이 색 53종 · 반경 34종 · 그림자 11종을 부풀린다(실사용은 아래 L3)

## L1 기하
- [측정] **루트가 화면 폭의 톱니** — `body{font-size: var(--size-font)}`, `--size-font = clamp(최소, 100dvw, 최대) × 16 / 이상폭`. 대역마다 이상폭·최소·최대가 바뀐다: ≥992(1920 · 992 · 3840) · 768~991(991 · 768 · 991) · 480~767(767 · 480 · 767) · ≤479(479 · 320 · 479). 모든 치수가 `em`
- [계산] 루트 값 — 390px 13.0 · 479px 16.0 → **480px 10.0** · 767px 16.0 → **768px 12.4** · 991px 16.0 → **992px 8.3** · 1024px 8.5 · 1280px 10.7 · 1440px 12.0 · 1920px 16.0 · 2560px 21.3px.
  **각 대역 위 끝에서 16px 에 닿고 다음 대역 첫 픽셀에서 떨어진다** — 1024px 노트북의 본문이 390px 폰보다 작다
- [측정] 초광폭 상한 — `(min-width:992px) and (min-aspect-ratio:11/5)` 에서 `min(100dvw, 100dvh × 16/9)` (A24 와 같은 식)
- [측정] 페이지 여백 · 그리드 간격 토큰 1.25 · 1.5 · 2em(대역별) — 루트가 움직이므로 여백도 같은 톱니를 탄다. 화면 높이 토큰 80 · 100 · 120 · 200 · 250dvh(모바일은 JS `--vh` 배수)
- [측정] 반경: 실사용 컴포넌트마다 제각각(50% · 1em · .5rem · 100px · 0em …) — 라이브러리 컴포넌트가 자기 반경을 들고 들어온다. 삭제된 변수 참조(`var(--element-button--radius-desktop\<deleted|…\>)`)가 CSS 에 남아 있다
- [측정] G4 ⚠️ 8건 — `1fr` 계열에 `minmax(0,…)` 없음

## L2 타이포 ★
- [측정] **2패밀리** — `Helvetica Now Subset`(제목·본문, 가변 축 `"wght" 700, "wdth" 75, "opsz" 30` 사용) + `Serrif Subset`(대체 제목 `heading-alt`, 홈 7회)
- [측정] **토큰 이름 = 이상폭에서의 px, 값 = em** — `--_sizes---size--192px` 가 데스크톱 12em · 대역별 9.5 · 8.25 · 7.25em. 제목 xxl 192 · xl 128 · l 96 · m 80 · s 64 · xs 40 · xxs 24 / 본문 xl 2.5 · l 1.5 · m 1.25 · regular 1 · s .875 · xs .75 · xxs .625em.
  [계산] 데스크톱에서 제목 xxl : 본문 = 12배. 1440px 에서 본문 12px · xxs 7.5px · h1 144px
- [측정] **본문이 제목보다 더 좁게 짜인다** — 본문 −.04em(500) · 작은 본문 −.03em · 가장 작은 xxs **−.045em** / 제목 전부 −.02em(700, l 만 500). 리딩: 제목 .8em(xxl~m) · .9em(s~xxs) · 본문 1.4em · 작은 본문 1.3em
- [측정] **T8 거짓 음성** — 위 `--size-font` 는 간접 변수라 T8 이 보지 못한다. 검출기 주석이 *「A24 의 `--size-container-fluid: 100dvw` 는 레이아웃 폭이다(첫 실측 오탐)」* 이라며 `size` 를 토큰 이름에서 뺐는데, **바로 그 공식의 다음 줄이 글자 크기**(`--size-font`)다. 같은 체계가 2주 사이 두 번째 수상작이다.
  T8 이 잡은 3건은 `.featured-card_h 8vh`(홈에서 쓰임) · `.demo-section 1vw/2.125vw`(홈 HTML 사용 0 — 남은 CSS)
- [계산] 확대: 1920 창에서 100 → 193% 사이에는 글자 실제 크기가 16 기기 px 로 그대로다(확대가 CSS 폭을 줄이고 루트가 그만큼 준다). 200% 에서 768~991 대역으로 넘어가 31px. 브라우저 기본 글자 크기 설정은 **완전히** 무시된다(rem 항 0)
- [측정] h1 은 커서 근접 가변 무게 — `data-weight-rest="700"` → `data-weight-near="200"`, 반경 400px. JS 가 터치·줄이기에서 끈다. JS 에 폭 채우기 글자 크기 모듈(`data-heading-fit`, 글자 크기를 px 로 직접 씀 — T8 이 볼 수 없는 종류)도 있으나 홈에서 쓰는 요소는 0
- 한글: 해당 없음

## L3 색
- [측정] 견본 5 — 근흑(무채, 명도 .06) · 근백(무채, 명도 .96) · **파랑**(색상각 227°, 채도 1.0, 명도 .50) · **주황**(22°, 1.0, .51) · **분홍**(322°, 1.0, .73). 근흑·근백은 순수 흑백이 아니다(17.30:1)
- [측정] 테마 5벌(`.theme-light/dark/blue/orange/pink`)이 바탕 · 본문 · 제목 · 버튼 · 커서 선택색을 한 번에 바꾼다. 대비 — dark: 근백 on 근흑 17.30 · 버튼 근흑 on 분홍 7.95 / blue: 근백 on 파랑 6.34 /
  **orange: 근백 on 주황 2.77 · pink: 근백 on 분홍 2.18 — 둘 다 4.5:1 미달**(이 두 테마는 홈에서 쓰이지 않음 — 클래스 사용 0)
- [측정] **CMS 가 칸마다 바탕색을 인라인으로 준다** — 서비스 카드 3장 `style="background-color:…"` 파랑 · 분홍 · 주황 + 사례 카드 노랑(47°, 명도 .79). 서비스 카드 글자는 흰색 선언(`.services-card_wrap{color: white}`):
  흰 on 파랑 6.98 · **흰 on 분홍 2.39** · **흰 on 주황 3.05**. [추론] 제목(80px 토큰)은 큰 글자 3:1 기준으로 분홍만 미달, 설명(`eyebrow-s`)은 둘 다 미달 — 글자가 색 면 위에 놓이는지는 렌더 미확인. contrast-check 는 인라인 `style` 의 CMS 색을 보지 않는다
- [측정] 색이 정보를 나르는가: 서비스(애니메이션 · 영상 · 소셜)를 색 하나씩으로 구분 — 장식이자 분류
- 다크모드 없음 — 섹션 단위 테마 교대(홈: dark 2곳)

## L4 표면·깊이
- [측정] `backdrop-filter: blur(1em)` 2곳(S2 ⚠️) · 그림자 11종 중 사이트 고유는 버튼 포커스 링(`box-shadow` 전이)뿐 — [추론] 나머지는 Webflow·컴포넌트 기본

## L5 모션 ★
- [측정] **곡선을 이름으로 부른다** — JS `CustomEase` 로 「osmo」 `(.625,.05,0,1)` · 「move」 `(.3,.075,0,1)` 을 만들고 GSAP 기본값을 「osmo」 .6s 로 둔다. CSS 에는 버튼마다 커브 토큰: **`linear()` 스프링**(최고점 1.1424 = 14% 넘침 · 24.5% 지점) · 바운스 `(.34,2.27,.64,1)` · 백아웃 `(.175,.885,.32,1.275)` · `(.509,.188,.041,.989)` ×4
- [측정] `transition: all` 6건(M5 ⚠️) · 레이아웃 속성 `left` 1건
- [측정] **CSS 의 줄이기 대응은 「켜는 쪽」 2블록뿐** — `(hover:hover) and (pointer:fine) and (prefers-reduced-motion: no-preference)` 안에 버튼 호버 연출. 이 문자열 하나로 slop-scan 이 M3 을 통과시키고 M4 의 「줄이기 있음」 도 만족시킨다
- [측정] **JS 대응은 넓다** — 전역 플래그(`matchMedia('(prefers-reduced-motion: reduce)')` + `change` 리스너)와 모듈 9곳(글자 리빌 · 스크롤 리빌 · 무게 호버 · 작업 그리드 시차 · 이미지 트레일 · 모멘텀 호버 · 팀 시차 · 섹션 독 · 페이지 전환). 검출기는 외부 번들을 보지 않는다 — 이번 M3 통과는 **CSS 버튼 블록 덕의 우연한 정답**이다
- [측정] **그러나 계속 움직이는 셋은 줄이기·멈춤이 없다** — ① 이미지 띠 `gsap.to(…, {repeat:-1})`(스크롤 방향을 따라 흐름이 뒤집힘) ② 배경 영상 4개(Bunny HLS, JS 가 `loop=true` · 자동 재생, 화면 밖이면 `IntersectionObserver` 로 정지 · 화면 안 조작 `data-player-control` 0) ③ Lenis(`lerp .165`, 무조건 생성).
  **M4 거짓 음성** — slop-scan 은 셋 다 보지 못했다(외부 JS · JS 가 붙이는 `loop`)
- [측정] **M4s ⚠️ 는 표적이 틀렸다** — 걸린 `.cursor-marquee__text-span`(`10s linear infinite`)은 CSS 기본값이 `paused` 이고, 사례 카드 위에 커서가 있을 때만 커서 옆 문구(「Bekijk case →」)가 흐른다. 사용자가 시작하고 끝내는 움직임이다(W45 Forge 의 `--play-state: paused` 오판과 같은 꼴)
- 상태 점멸 없음

## L6 구조·IA (registry `takes_for_mode.marketing` — marketing 모드에서만 유효)
- [측정] 순서: h1 "Brengt je merk in beweging" → 소개 → Recent Werk(사례 3, 겹쳐 쌓이는 카드) → Wat we Doen(서비스 3 콜라주) → 팀 → 「Ook iets in Beweging brengen?」 → 푸터(dark)
- [측정] **`aria-label` 이 보이는 글자를 덮어쓴다 8건** — 쿠키 배너 버튼 5개(보이는 「Accepteer」 · 「Instellingen bewerken」 · 「Voorkeuren opslaan」)의 이름이 전부 **"Contact link"**, 사례 카드 3개(보이는 「P. van der Niet」 · 「Odido」 · 「Willem II」)가 **"Werk link"**. 보이는 글자가 이름에 없다(WCAG 2.5.3) — 쿠키 동의 버튼이 화면 낭독기에는 「연락 링크」 로 들린다.
  **W45 의 NIGHTJAR(12건) · 12 Studio(11건)에 이어 세 번째 제작자** — [추론] 컴포넌트 기본 `aria-label` 을 고치지 않고 복제한 꼴
- [측정] 폼 성공·실패 메시지(Webflow 기본) 있음 · Skip link 0

## L7 톤·이미지
- [측정] 가시 텍스트 3,384자(그중 다수가 쿠키 동의문) · img 37 · video 7 · svg 49. 보이스: 구어 장난("Geen loggggg bureauproces.") — I4 미발화
- 브랜드: 원색 3(파랑 · 주황 · 분홍) + 좁은 굵은 그로테스크 + 영상

## L8 판정
- **신선함**: (L2) **본문을 제목보다 좁게 짠다**(−.04em vs −.02em, 가장 작은 글자가 가장 좁다 −.045em) — 크기 비례 음수 자간의 반대. (L1) 토큰 이름을 이상폭 px 로 짓고 값은 em 으로 두어, 시안의 숫자와 코드의 숫자가 같은 이름으로 만난다
- **포화**: (L1·L2) **같은 라이브러리의 유동 스케일**(A24 에 이어 두 번째) — 대역 경계에서 루트가 반 토막 나는 톱니. (L5) 「osmo」 곡선과 `(.509,.188,.041,.989)` — 라이브러리 기본값의 확산이 이름으로 확인됐다.
  (L6) `aria-label` 로 보이는 글자 덮어쓰기 — 3주 연속 서로 다른 제작자
- **이식 최소단위**: **크기 토큰의 이름을 「기준 화면에서의 px」 로 짓고 값은 상대 단위로 둔다**(`size--192px: 12em`) — 시안과 코드가 같은 이름을 쓰되 값은 사용자 설정을 따른다(단, 루트는 rem 을 남겨야 한다 — 이 사이트는 그 반대를 했다).
  그리고 본문 자간을 제목보다 좁히는 결정은 **가변 폭 축(`wdth 75`)과 함께일 때만** 성립한다
- **트레이드오프 쌍**
  - 얻은 것: 1920 시안의 구성이 992 ~ 3840px 어디서나 같은 비율로 보인다(레이아웃 전체가 한 변수의 배수). 테마 5벌이 바탕 · 글자 · 버튼 · 커서 선택색을 한 클래스로 바꿔 섹션마다 색을 갈아입는다.
    JS 쪽 줄이기 대응이 모듈 9곳에 깔려 있다
  - 포기한 것: **작은 화면의 읽기와 사용자의 글자 설정** — 1024px 에서 본문 8.5px · xxs 5.3px([계산]), 확대 193% 까지 글자가 커지지 않는다. 원색 바탕 둘(분홍 2.39 · 주황 3.05)에 흰 글자.
    **접근 이름**(쿠키 동의 버튼이 「Contact link」). 그리고 「멈출 수 없음」 — 이미지 띠 · 배경 영상 4개가 줄이기에서도 돈다

## L9 적용 가능 모드
- `tool`: **부분 적용** — 크기 토큰 이름 = 기준 px · 값 = rem/em, 테마 클래스 하나로 바탕·글자·버튼·선택색을 함께 바꾸는 구조. 톱니 루트 · 무한 띠 · 원색 바탕 흰 글자는 불가(Ⅰ-1 · T8 · M4)
- `consumer`: 부분 적용 — 서비스(분류)마다 원색 하나를 주는 색 분류. 글자는 근흑으로 바꿔야 한다(근흑 on 분홍 7.95 · on 주황 6.24)
- `marketing`: 적용 — 테마 교대 섹션, 커서 근접 가변 무게 h1(터치·줄이기에서 끔), 이름 붙은 곡선 토큰. **유동 스케일은 rem 항을 남기고, 띠·배경 영상에는 멈춤과 줄이기 정지를 붙여서**
- `graphic`: 적용 — 근흑·근백 + 원색 3(색상각 22° · 227° · 322°, 채도 1.0)의 포스터 팔레트, 좁은 폭 굵은 그로테스크 + 세리프 대체 제목, 본문을 제목보다 좁게 짜는 자간
