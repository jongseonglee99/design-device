# DeepBook (HOLOGRAPHIK · AKKA Studio · Sui Foundation Design) — Awwwards

## L0 메타
- kind: rendered
- 출처: awwwards.com (rendered) · 원본: https://www.deepbook.tech/ → **301 → https://deepbook.xyz/** · 수상 페이지: https://www.awwwards.com/sites/deepbook
- 크레딧: HOLOGRAPHIK (PRO) · Sui_Foundation_Design · AKKA Studio (PRO) · 쿨다운: 2026-10-12 이후 관측 site 크레딧과 겹치지 않음 [측정 — `observations/` 전수 grep 0건]
- 수상: Site of the Day (2026-11-03) · SOTD 7.37/10 — Design 7.54 · Usability 7.27 · **Creativity 7.21** · Content 7.31 (Creativity 최저)
- 수상 설명(원문): "Creating a design system, motion graphics, and website design for DeepBook, a decentralized trading platform built on Sui."
- 캡처일: 2026-11-09 · 라운드: 2026-W46 (로컬)
- 카테고리: 탈중앙 거래소(현물 + 예측 시장) 랜딩 · 플랫폼: web-responsive — Astro + Tailwind v4(`@layer theme` 토큰) + GSAP 3(ScrollTrigger · SplitText · DrawSVG) · 수상 페이지 태그는 「Data Visualization」
- 장르: 자동차 아님. **이번 라운드에서 tool 모드와 가장 가까운 제품**(거래 도구의 마케팅 면)
- 시장·언어권: 영어(`lang="en"`) · 이용 제한 국가 목록을 FAQ 에 적시 — 한국어 조판 해당 없음
- 측정 방법: `fetch-site.mjs https://www.deepbook.tech/` → **수집 결함으로 무효**(아래) → 리다이렉트 뒤 주소 `https://deepbook.xyz/` 로 `fetch-site` 1회(HTML 61,303 B + 외부 CSS 2개, 합계 36,963 B) →
  `slop-scan --mode marketing --budget`(exit 0) → 보조 집계(`@layer theme` 토큰 · 섹션 바탕 클래스 대조) → WCAG 상대휘도 직접 계산(`color-mix` 는 sRGB 혼합 후) →
  **외부 JS 2개(16,237 B · 1,130 B)를 텍스트로 1회 받아 grep**(`.scan/deepbook-js/`) + 인라인 스크립트 5개 판독. **렌더 미측정** · 홈 1페이지만
- **수집 결함(fetch-site) — 새 유형** [측정]: 상대 경로 CSS(`/_astro/*.css`)를 **요청한 주소의 출처**(`www.deepbook.tech`)로 풀었다. 그 경로는 301 로 `deepbook.xyz/` **홈 HTML** 을 돌려주고, 스크립트는 그것을 CSS 로 `collected.css` 에 두 번 이어 붙였다(`<!DOCTYPE` 2회).
  그 상태의 slop-scan 은 T2(리딩 1종) · T3(크기 3단계) ⚠️ 와 채널 판정 **「단일(single)」** 을 냈고, 올바른 CSS 로는 T2 · T3 미발화 · **「집중(concentrated)」**. 같은 사이트가 수집 경로에 따라 정반대 판정을 받는다

## L1 기하
- [측정] Tailwind 간격 단위 `.25rem` · 컨테이너 3종 `content 80rem` · `wide 90rem` · `reading 48rem`(본문 폭은 rem 으로 묶음 — T7 ⚠️ 은 법적 고지 `78ch` 1건)
- [측정] 페이지 여백 1.25 → 2rem(≥48rem) → 3rem(≥80rem) · 헤더 높이 4.75 → 5.5rem · 섹션 간격 `clamp(4rem, 2.5rem + 6vw, 8rem)` · 촘촘 `clamp(2.5rem, 1.75rem + 3vw, 4.5rem)` · 그리드 간격 `clamp(1.5rem, 1rem + 2vw, 3rem)` — **세 유동 간격 모두 최대 = 최소 × 1.8~2**
- [측정] **브레이크포인트가 rem**(`width>=48rem` · `64rem` · `80rem` · `96rem` 범위 문법) — 사용자 기본 글자 크기를 키우면 레이아웃 전환점도 함께 움직인다
- [측정] 누름 영역 하한 명시 — 내비 링크 `min-h-11`(2.75rem = 44px) · 푸터 링크 `min-height:2.75rem` · 버튼 `min-h-13`(52px)
- [측정] **반경이 요소 크기의 함수** — `--radius-control .25rem` · `--radius-panel .5rem`(패널 = 컨트롤 × 2). 그 밖 0
- [측정] 그리드 `minmax(0,1fr)` 계열 사용(푸터 `repeat(2|4, minmax(0,1fr))`) · G4 ⚠️ 2건은 헤더 `1fr auto 1fr`(이미지 없는 줄 — [추론] 오탐에 가깝다)

## L2 타이포 ★
- [측정] **단일 패밀리** `PP Mori` 400/700(굵기는 버튼·강조에만). 대비 수단은 크기 + 무게 2종
- [측정] 크기 토큰 6단(Tailwind `--text-*`) — caption .875rem 고정 / body `clamp(1rem, .96rem + .2vw, 1.125rem)` / lead `clamp(1.125rem, 1rem + .5vw, 1.375rem)` / title `clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)` / section `clamp(2rem, 1.5rem + 2vw, 3.5rem)` / display `clamp(2.5rem, 1.75rem + 3vw, 5rem)`
- [계산] **클수록 더 유동적이다** — 각 토큰의 최대/최소 = 1 · 1.125 · 1.22 · 1.5 · 1.75 · 2.0. 본문은 화면 폭에 거의 묶이지 않고(16 → 18px), 디스플레이만 두 배(40 → 80px)로 움직인다.
  유동 구간은 대부분 400px 에서 시작해 1200~1733px 에서 끝난다. 1440px 램프 14 · 18 · 22 · 36 · 52.8 · 71.2px — 비율 1.29 · 1.22 · 1.64 · 1.47 · 1.35
- [계산] rem 항의 비중(1440px): body 84% · display 39% · 모바일 히어로 `clamp(2.125rem, 7.3vw + .5rem, 3.75rem)` 390px 에서 22%. **rem 항이 0 에 가까운 식은 없다** — T8 통과가 정당하다
- [측정] **리딩은 토큰마다 짝** — caption 1.5 · body **1.6** · lead 1.5 · title 1.15 · section 1.08 · display 1.05 (본문이 가장 넓고 크기와 함께 좁아진다)
- [측정] **트래킹 0** — `letter-spacing` 선언이 `inherit` 2회뿐. 80px 디스플레이까지 자간을 건드리지 않는다
- [측정] 지표 숫자 `clamp(2rem, 3.4vw, 3.5rem)` → ≥64rem `clamp(1.75rem, 2.9vw, 3rem)` — 넓은 화면에서 숫자를 오히려 줄인다(4열로 늘어나는 구간)
- 한글: 해당 없음

## L3 색
- [측정] 토큰 9개 중 색: 바탕 흰(canvas) · 검정(dark) · surface(색상각 207°, 채도 .17, 명도 .88) · muted(209°, 채도 .10, 명도 .46) · brand(217°, 채도 .90, 명도 .54) · brand-hover(218°, .83, .46).
  **유채 토큰 넷이 전부 색상각 207~218° 의 11° 띠 안** — 중립(surface · muted)도 브랜드 쪽으로 기울였다
- [측정] 대비비 — 흰 on 검정 21:1 · 잉크 on surface 15.77 · **muted on 검정 4.52 / on 흰 4.64** · **brand on 검정 4.58 / on 흰 4.59** · 흰 on brand 4.59 · 흰 on brand-hover 5.84 · muted on surface 3.49(비활성 버튼 글자에만 — 비활성은 1.4.3 예외)
- [계산] **muted 와 brand 를 「흑·백 양쪽에서 동시에 4.5:1 을 넘는 유일한 명도」에 놓았다** — 상대휘도 0.179 에서 흰·검정 대비가 같아지고 그 값이 4.58:1 이 상한이다. 두 토큰 모두 그 상한에 0.01~0.06 차로 붙어 있다.
  [측정] 실사용: **brand 는 검정 헤더의 로고 기호(비텍스트, 4.58:1)와 흰 섹션의 글자(5회)에 같은 토큰으로** 쓰이고, 검정 위 brand 글자는 홈에 없다. muted 글자는 홈에서는 흰 섹션에만 17회이고, 검정 위에서는 스크롤바 손잡이(`scrollbar-color: muted dark`, 비텍스트)로만 쓰인다 —
  [추론] muted 를 양쪽 겸용 명도에 둔 것은 다른 페이지·앱을 위한 여유로 보이나 확인하지 못했다. 여유는 어느 쪽이든 거의 0 이다
- [측정] 섹션 바탕 순서: 검정(헤더·히어로) → 흰(지표 · 현물/예측 · API) → 검정(보관) → 흰(FAQ) → brand(마지막 CTA · 푸터)
- [측정] **폴더 더미 = 혼합 사다리** — brand → `color-mix(brand 90%, ink)` → `(brand 80%, ink)`, 흰 글자 대비 4.59 → 5.45 → 6.53. 그림자도 함수다: `0 calc(var(--folder-spread) * (var(--folder-count) - 1)) 0 var(--folder-color)` — 겹친 장수만큼 아래로 퍼진다. 가장자리 선 on brand 1.74:1(장식선)
- 다크모드 없음 — 섹션 단위로 흑·백·청을 오간다

## L4 표면·깊이
- [측정] 그림자 4종(폴더 더미 계산식 1 · `0 5px #0000003d` 1 · none/0) · 블러 0. 깊이는 섹션 바탕 반전과 폴더 탭의 SVG 경로(JS 가 `ResizeObserver` 로 매 크기마다 다시 그림)

## L5 모션 ★
- [측정] CSS 는 짧은 것만 — .1 · .15 · .18 · .2 · .22 · .24s, 커브 ease-out · quint-out `(.23,1,.32,1)` · Tailwind 기본 `(.4,0,.2,1)`. 스크롤 연출은 전부 JS
- [측정] **JS 모션 토큰이 객체 하나** — navigation .6 power3.out · body .9 power2.out · counter 1.65 power3.out(자리당 지연 .07 · 정착 지연 .13) · metrics 그림 .65 / 선 그리기 .95 · products 이미지 clip-path .85 power3.inOut · rows .65 · 시차 scrub .3~.45(진폭 `min(14|24px, 높이 6%)`). 모든 스크롤 트리거 `once:!0`
- [측정] **연출 총길이에 상한이 있다** — 제목 타자 효과의 글자 간격 = `min(.055, 2.5 / 글자 수)`, 본문 줄 간격 = `min(.12, .48 / (줄 수 − 1))`. 제목이 길어져도 전체가 2.5초를 넘지 않는다
- [측정] **키보드 포커스가 들어오면 연출을 끝 상태로 건너뛴다** — 히어로·헤더에 `focusin → timeline.progress(1)`. 포커스 스타일은 호버와 같은 밑줄을 `transition:none` 으로 즉시 보여 준다
- [측정] **움직임 줄이기는 「켜는 쪽」으로 설계** — 모든 GSAP 연출이 `gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', …)` 안에서만 만들어지고, CSS 도 호버 흔들기 · 부드러운 스크롤을 `no-preference` 안에 둔다. 줄이기 블록 4(밑줄·버튼 전이 끔 · 커서 숨김 · 히어로 영상 숨김). M3 통과는 정당하다
- [측정] 히어로 영상 `<video muted loop playsinline preload="none" hidden>` — 인라인 스크립트가 **줄이기 아님 + 화면 안 + 탭 보임**일 때만 재생하고, 줄이기 설정의 `change` 를 실시간으로 듣는다. 화면 안 멈춤 버튼은 없다
- [측정] **M4s ⚠️ 는 표적이 틀렸다** — 걸린 것은 `.terminal-cursor[data-active]`(.7s `step-end infinite` 깜빡임)인데, JS 가 타자 타임라인 `onStart` 에 `data-active` 를 붙이고 `onComplete` 에 지운다. [계산] 최대 .24 + 2.5 + 줄 쉼 + .38 ≈ 3초대로 끝나는 깜빡임 — 5초 미만이라 WCAG 2.2.2 대상이 아니다.
  정작 끝없이 반복되는 `<video loop>` 는 검출기가 읽지 않는다
- 상태 점멸 없음

## L6 구조·IA (registry `takes_for_mode.marketing` — marketing 모드에서만 유효)
- [측정] 순서: h1 "The Home of DeFi. Built on Sui." → **지표 4개**(24h volume $41.2M · Cumulative volume 20B+ · DEEP burned 125.7M · waitlist 120K+, 숫자가 자리별 릴로 굴러 정착) → SPOT / PREDICT → API·SDK(01~03 폴더 더미) → 보관 모델 6행 표(자기 보관 · 온체인 · 2023 · 감사 · 버그 바운티 · Sui) → FAQ → CTA
- [측정] 「보관 모델」 이 산문이 아니라 **용어–값 표(`<dl>`)** — 마케팅 면이 제품의 위험 정보를 표로 말한다
- [측정] Skip link(brand 바탕 흰 글자 4.59:1) · `aria-label` 11개 — 보이는 글자와 충돌 0(로고 "DeepBook home" 은 보이는 "DeepBook" 을 포함)

## L7 톤·이미지
- [측정] 가시 텍스트 4,455자 · img 13 · svg 30 · video 1 · canvas 0. 보이스: 짧은 단정 + 측정값("Your keys. Your capital.") — I4 미발화
- 브랜드: 파랑 하나(217°) + 흑백 섹션 교대 + 숫자 릴. 서체는 무게 2종 단일 패밀리

## L8 판정
- **신선함**: (L3) **보조색과 브랜드색을 흑·백 양쪽 4.5:1 의 교차점(상대휘도 ≈0.18)에 두어 토큰 하나로 두 바탕을 다 쓴다**. (L5) 연출 총길이 상한(`min(간격, 상한 / 개수)`) · 포커스 진입 시 연출 건너뛰기 · 줄이기를 「켜는 쪽」(`no-preference`)에 두는 설계.
  (L2) 유동 비율을 크기에 비례시킨다(본문 1.125배 · 디스플레이 2배)
- **포화**: (L5) 스크롤 진입 시 줄 단위 위로 올라오기(12px) + clip-path 이미지 리빌 — 수상작 공통 문법. (L2) 단일 그로테스크 + 트래킹 0
- **이식 최소단위**: **보조 글자색을 「흰·검정 둘 다에서 4.5:1」 이 되는 명도(상대휘도 0.175~0.183)에서 고르고, 그 토큰을 밝은 면과 어두운 면에 똑같이 쓴다.**
  그리고 연출 간격을 `min(기본 간격, 총길이 상한 / 개수)` 로 적어 내용 길이와 무관하게 끝나는 시간을 고정한다
- **트레이드오프 쌍**
  - 얻은 것: 섹션이 흑·백으로 바뀌어도 브랜드 토큰을 갈아 끼울 필요가 없다(실측: 검정 헤더의 로고 기호와 흰 섹션의 글자에 같은 토큰) — 테마별 토큰 쌍이 필요 없다. 줄이기 사용자에게는 연출이 아예 만들어지지 않고, 키보드 사용자는 연출을 기다리지 않는다.
    제목이 길어도 연출은 2.5초 안에 끝난다
  - 포기한 것: **대비 여유** — 4.52 · 4.58 · 4.59 · 4.64:1 로 문턱에 0.02~0.14 차이다. 반투명 처리·안티앨리어싱·사진 위 배치 하나로 무너지고, 보조색을 더 옅게(위계를 더 약하게) 만들 길이 없다.
    그리고 「끝없는 히어로 영상」 에는 화면 안 멈춤이 없다(화면 밖·탭 숨김·줄이기에서만 선다)

## L9 적용 가능 모드
- `tool`: **적용** — 흑·백 교차점 보조색(라이트·다크 겸용 토큰 하나), 반경 = 요소 크기 함수(컨트롤 × 2 = 패널), rem 브레이크포인트, 44px 누름 하한, 용어–값 표. 연출 총길이 상한은 상태 전환 애니메이션에. 히어로 영상류는 불가
- `consumer`: 적용 — 숫자 릴(값이 바뀔 때만, 줄이기에서 즉시 표시), 포커스 진입 시 연출 건너뛰기, `no-preference` 안에서만 연출 생성
- `marketing`: 적용 — 크기 비례 유동 비율, 지표 4개 + 용어–값 표로 위험 정보 말하기, 섹션 바탕 교대. **영상에는 화면 안 멈춤을 붙여서**
- `graphic`: 부분 적용 — 색상각 11° 띠 안의 단색 체계(중립까지 브랜드 쪽으로 기울이기), 브랜드 → 잉크 10% 단위 혼합 사다리
