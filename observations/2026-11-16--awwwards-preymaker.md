# Preymaker (DashDigital, Mathis Humbert), Awwwards

## L0 메타
- kind: rendered
- 출처: awwwards.com (rendered), 원본 https://preymaker.com/ , 수상 페이지 https://www.awwwards.com/sites/preymaker
- 크레딧: DashDigital (PRO), Mathis Humbert (수상 페이지 "by" 칸 둘). 사이트 바닥글에도 "Site by DashDigital Studio" 와 "Development by Mathis Humbert" 로 적혀 있다 [측정]
- 쿨다운: 2026-10-19 이후 `observations/` 파일에서 DashDigital, Dash Digital, Mathis Humbert 를 grep 해 0건 [측정]. W44 The Brink, Ulytskyi, Colombel, Klaassens 와 W45 widelab.co, Brandon Yasin, NIGHTJAR, 12 Studio 와 W46 HOLOGRAPHIK, AKKA Studio, Dylan Brouwer, Obys, Sam Dallyn 과 겹치지 않는다
- 수상: Site of the Day (2026-11-14), SOTD 7.26/10. Design 7.41, Usability 7.06, Creativity 7.25, Content 7.25 (가중 40, 30, 20, 10). 네 항목 중 Usability 가 가장 낮다 [측정]
- 수상 설명(원문, 수상 페이지 본문에서 전체 문장 확인): "Preymaker is a global creative technology studio blending VFX, design and emerging technology to create exceptional visual content and experiences."
- 캡처일: 2026-11-16, 라운드: 2026-W47 (로컬)
- 카테고리: VFX, 색보정, 디자인 스튜디오(뉴욕, LA, 케이프타운) 자사 포트폴리오
- 플랫폼: web-responsive. Next.js App Router(RSC 페이로드 `self.__next_f`) + Sanity CMS + GSAP(SplitText) + Lenis(Locomotive Scroll 래퍼, `lenisOptions`) + 영상 CloudFront. 수상 태그의 webgl 은 홈이 아니라 `/people` 경로의 `InfiniteCanvas` 다(레이아웃 청크에서 그 경로일 때만 켜고, 다른 페이지에서는 유휴 시간에 코드만 미리 받는다) [측정]
- 장르: 자동차 아님. 다만 대표 작업 목록은 Lincoln, Ford, Toyota 등 자동차 광고가 앞줄이다
- 시장: 미국, 영어(`lang="en"`). 한국어 조판 해당 없음
- 측정 방법: `fetch-site.mjs` exit 0 (HTML 3,452,726 B, 외부 CSS 4개 합계 약 131KB 정적 파싱) 다음에 `slop-scan --mode marketing --budget` exit 1. 비교를 위해 `collected.css` 만 따로 slop-scan 재실행(exit 1). 다음에 JS 청크 3개를 텍스트로 1회씩 받아 grep(`.scan/preymaker-js/`, 실행하지 않음: `app/layout` 52,672 B, `app/(pages)/home/page` 6,225 B, 공유 청크 `3379` 39,474 B). 대비는 WCAG 상대휘도로 직접 계산.
  **렌더 미측정**, 홈 1페이지만. 영상 위 글자 대비, 실제 글자 크기 렌더, 다른 페이지의 테마는 미측정이다
- 수집 결함(fetch-site) [측정]: CSS 링크 4개는 전부 받았다. 그러나 글자 크기와 여백이 전부 rem 이라 출력의 "타입 램프"와 "여백" 줄이 **빈 칸**이다. 측정기가 px 값만 세기 때문이다(아래 L2 는 직접 집계)

## L1 기하
- [측정] **루트 글자 크기가 화면 폭의 함수이고 기준 화면이 셋이다.** `:root` 에 `--sizes-desktop:1920`, `--sizes-tablet:1440`, `--sizes-mobile:390` 을 두고
  `html{font-size:calc(100vw/var(--sizes-desktop)*10)}` 와 그 tablet, mobile 변형을 미디어 쿼리 셋(`min-width:1920px`, `max-width:1920px`, `max-width:768px`)에 건다. 그래서 1rem 은 "기준 화면에서 10px" 이고, 모든 치수가 rem 이므로 모든 치수가 화면 폭의 비율이다
- [계산] 구간별 1rem: 폭 768 이하 `W/39`, 769~1920 `W/144`, 1921 이상 `W/192`. 같은 1920 에서 두 쿼리가 다 맞고 뒤에 온 `max-width:1920px` 가 이긴다.
  그래서 **경계에서 값이 끊긴다**: 768px 19.69px 에서 769px 5.34px 로(0.27배), 1920px 13.33px 에서 1921px 10.0px 로(0.75배). 1920 과 2560 은 둘 다 13.33px 로 같고 그 사이 1921 에서만 내려간다(톱니)
- [측정] `--breakpoints-tablet:1920` 이 `--breakpoints-desktop:1920` 과 같은 값이다. [추론] 태블릿 구간의 상한이 데스크톱 시작과 겹치도록 설정돼, 769~1920 전체가 1440 기준을 쓴다
- [측정] 그리드는 CSS grid 가 아니라 계산식이다. `--grid-count` 12(모바일 4), `--grid-gutter:.4rem`, `--grid-margin:1.2rem`, 그리고 n칸 폭을 `calc(n*(100vw - 2*margin - (count-1)*gutter)/count + (n-1)*gutter)` 로 직접 쓴다(`var(--grid-gutter)` 266회, `var(--grid-margin)` 240회)
- [계산] 거터:여백 = 1:3. 1440 과 390 두 기준 화면에서 거터 4px, 여백 12px 로 같고, 그 사이 폭에서는 비율로 늘고 준다. 데스크톱 구간 거터는 폭의 0.28% 로 매우 좁다
- [측정] 간격 토큰 두 줄. `--spacings` xs .2, s .4, m .8, l 1.2, xl 2rem(비율 2, 2, 1.5, 1.67) 과 `--paddings` s 4, m 8, l 10, xl 16, xxl 24rem(비율 2, 1.25, 1.6, 1.5, 모바일은 xl 12, xxl 20). [계산] 1440 에서 작은 줄 2~20px, 큰 줄 40~240px, 두 줄 사이(20 다음 40) 2배 점프
- [측정] 반경: `clamp(2px,.2rem,.2rem)` 15회, `.4rem` 4회, 50% 1회. [계산] clamp 의 최소가 최대보다 클 수 있는 식이라 1rem 이 10px 미만인 폭(769~1439)에서는 2px 로 고정된다. **반경과 1px 선(`clamp(1px,.1rem,.1rem)`)에는 px 바닥이 있고 글자에는 없다**
- [측정] 스크롤바 숨김(`scrollbar-width:none`, `-ms-overflow-style:none`)

## L2 타이포
- [측정] **단일 패밀리 NewGrotesk 4무게**(400, 500, 600, 700, `@font-face` 넷). 대체 서체 `NewGrotesk Fallback` 은 `size-adjust:104.03%` 와 ascent, descent 보정으로 글자 폭을 맞춘다
- [측정] **커닝을 전역으로 끈다.** `html{font-feature-settings:"kern" off;font-kerning:none;font-synthesis:none}`. 다시 켜는 규칙 0
- [측정] 램프(1440 기준 px, 즉 rem 의 10배): 10, 12, 14, 16, 20, 25, 30, 40, 100, 110, 140.
  [계산] 비율 1.2, 1.17, 1.14, 1.25, 1.25, 1.2, 1.33 까지는 촘촘하고 **40 다음 100 으로 2.5배 점프**(중간 단계 0). 디스플레이:본문 = 140:14 = 10배
- [측정] 모바일(768 이하)은 역할을 합친다. `heading-xxxl`, `heading-xxl`, `heading-capabilities` 셋이 모두 5.2rem(52px@390), `heading-xl` 과 `heading-l` 이 2.8rem 하나로. [계산] 디스플레이:본문 52:14 = 3.7배
- [측정] **무게가 크기와 반대로 간다.** 제목 계열에서 140 단위 500, 100~30 단위 600, 25~12 단위 700. 본문 계열(`text`, `text-l`)은 400. 가장 작은 내비 라벨(`heading-xxs uppercase semi-bold`, 12 단위 대문자)이 600~700 이다
- [측정] 리딩: 제목 .8~1.07(140 단위 .86, 100 단위 .8, 40 단위 .95), 본문 1.05~1.29(`text` 1.8/1.4 = 1.29, 카드 1.14, 태그 1.2). 제목은 1 아래로 붙인다
- [계산] 트래킹은 rem 으로 적혀 있지만 크기 대비 비율은 세 단계다. 디스플레이와 큰 제목 `-.04em`(140, 100, 40, 25, 20 단위), 중간 제목과 큰 본문 `-.02em`(30, 14, 12 단위 제목, 40 단위 본문), 본문 `-.01em`. 크기의 단조 함수는 아니다(20 단위 `heading-s` 가 30 단위 `heading-l` 보다 좁다)
- [측정] **T8 경고 3건은 루트 선언 셋이고 참 양성이다.** 그러나 그 셋이 rem 으로 적힌 글자 크기 약 40곳 전부를 화면 폭에 묶는다는 것과 그 크기(아래 계산)는 경고에 나오지 않는다
- [계산] 실제 글자 크기(본문 `.text` 1.4rem, 태그 1rem, 제목 `text-xl` 4rem 데스크톱): 390px 14, 10, 24px(모바일 2.4rem) / 768px **27.6, 19.7, 47.3px** / 769px **7.5, 5.3, 21.4px** / 1024px 9.96, 7.1, 28.4px / 1440px 14, 10, 40px / 1920px 18.7, 13.3, 53.3px / 1921px 14, 10, 40px.
  768 과 769 사이 1px 에서 본문이 3.7배 차이 난다
- [계산] **확대와 사용자 글자 설정**: 1440 창에서 확대 100~187% 사이 글자 실제 크기는 그대로다(CSS 폭이 769 이상인 동안 rem 이 폭과 함께 줄어 확대를 상쇄). 188% 에서 모바일 구간으로 넘어가며 3.7배로 튄다. 1920 창은 200% 확대에서도 CSS 폭 960 이라 본문 실제 크기가 100% 와 같다(WCAG 1.4.4 의 200% 에서 0배 반응). 브라우저 기본 글자 크기 설정(16 에서 20 등)에는 반응 0 이다(루트가 vw 식이라 상속하지 않는다). 렌더 미확인
- 한글: 해당 없음

## L3 색
- [측정] CSS 실사용 색은 무채와 **차가운 회색 축** 8종. 중립 7단 토큰(`--black`, `--mid-grey-shade`, `--mid-grey`, `--grey-shade`, `--grey`, `--white`, `--pure-white`)은 색상각 204~210°, 채도 .09~.17(흰 쪽 `--white` 가 채도 .17, 명도 .95 로 가장 푸르다). 순백은 별도 토큰과 별도 테마(`pure-light`)로만 쓴다
- [측정] **색 토큰은 선언만 있고 참조가 0이다.** `var(--black)` 등 색 토큰 `var()` 사용 0회, CSS 본문은 같은 값을 리터럴 hex 로 쓴다(C7 경고 11종이 그것). `--transparent` 라는 이름의 토큰 값이 회색(`--mid-grey-shade` 와 같은 값)이다
- [측정] 테마 셋이 페이지 단위로 바뀐다(`html[data-theme=dark|light|pure-light]`, 규칙 수 4, 14, 3). 홈은 dark
- [계산] dark: 본문 off-white on 검정 **18.88:1**, 보조 회색(`--mid-grey-shade`, 명도 .56) on 검정 **6.45:1**, 밝은 회색 면 셋(명도 .75~.88) on 검정 11.52~15.96:1
- [계산] light: 검정 on off-white 18.88:1. **보조 회색 on off-white 2.93:1, on 순백 3.26:1, 둘 다 본문 4.5:1 미달.** 그 회색이 쓰이는 곳은 메타 문구, 뉴스 날짜, 빈 상태 문구, 그리고 목록 필터의 비활성 버튼이다. light 테마 덮어쓰기는 필터의 활성과 호버만 검정으로 바꾸고 비활성은 그대로 둔다. 어느 페이지가 light 인지는 렌더 미측정
- [측정] 영상 위 반투명 면 둘. 카드 분류 칩은 회색 20% + `blur(1rem)`, 영상 플레이어 조작부는 흰 10% + `blur(60px)`. 그 위 글자 대비는 아래 영상에 따라 달라 **미측정**(검정 위라 가정하면 칩 15.20:1)
- [측정] slop-scan "색상 1332종" 중 1322종은 CSS 가 아니라 HTML 안 데이터다. HTML 의 6자리 hex 5,852개 **전부** Sanity 이미지 대표색(`sanity.imagePalette` 의 `background`, `foreground`, `title`) 칸에 있다. 받은 청크 셋에는 `palette` 사용 0. [추론] 이미지 메타데이터를 통째로 실어 보내고 쓰지 않는다(W46 ViV 는 같은 종류 데이터로 칸 바탕색을 실제로 바꿨다)
- [측정] 디버그 그리드 `rgba(255,0,0,.1)` 규칙 2개가 배포본에 있다
- 다크모드 전략: 반전이 아니라 페이지별 테마 지정(CMS 의 `theme` 값)

## L4 표면과 깊이
- [측정] 그림자 1종(`0 1.2rem 2rem 0` 검정 10%, 목록 필터 패널)뿐. 깊이는 영상 위 블러 면 6규칙(`blur(60px)` 4, `blur(1rem)` 2)과 테마 전환 덮개가 맡는다
- [측정] 예산 출력 `❌ 평탄  표면·깊이  1단계` 는 그림자만 센 결과다. [추론] 이 사이트의 층은 그림자가 아니라 반투명 블러 면이라 예산 판정이 층 구조를 보지 못한다

## L5 모션
- [측정] CSS 듀레이션 .6, .7, 1, 1.25, 1.5s. **`.7s` + expo-out `cubic-bezier(.19,1,.22,1)` 이 27회로 거의 전부**(호버 색, 불투명도, scale, transform 모두 같은 값). 그 밖 sine-out `(.39,.575,.565,1)` 7회(카드 등장 .6s), `(.14,1,.34,1)` 2회(1s, 1.25s). JS(GSAP) 상수는 1, 1.25, 1.5, .7, .75, .6, .4, 2s 와 계단 지연 .05, .1s
- [측정] 호버 색 바뀜이 .7s 다. [추론] 미세 반응 구간이 따로 없다(마이크로, 전환, 진입이 한 밴드)
- [측정] 글자 등장은 줄 단위 마스크. SplitText 로 줄을 나누고 `yPercent 125` 에서 0 으로, 홈 제목은 1.5s, 줄 간 .1s. 버튼 글자는 `yPercent 150` 굴림. 카드는 `--index * .1s` + `--page-load-delay` 계단
- [측정] **프리로더 숫자는 시간으로 센다.** `"Loading..."` 아래 `000%` 를 준비 조건이 참이 된 뒤 `delay:.5` 다음 `duration:1, ease:"linear"` 로 100 까지 올린다(3자리 0 채움). 내려받은 양과 무관하다. 이어지는 퇴장 타임라인이 3.2초 시점에 `html.visible` 을 붙인다.
  [계산] 그 분기에서 준비 뒤 약 4.7초 동안 페이지가 포인터를 받지 않는다(`html{pointer-events:none}`, `html.visible{pointer-events:all}`). 분기 조건은 확인하지 않았다 [추론: 첫 진입]
- [측정] Lenis `lerp:.125, wheelMultiplier:.75, touchMultiplier:.75`. 휠 한 번이 기본 거리의 75% 만 간다. 내려 스크롤 50px 이상에서 머리 띠를 숨기고 올리면 다시 보인다
- [측정] 페이지 전환은 테마색 덮개가 올라오고 본문이 화면 높이의 25% 위로 밀린다
- [측정] **`prefers-reduced-motion` 0** (CSS, 받은 JS 청크 셋 모두 0, `matchMedia` 0). M3 차단은 정당하다
- [측정] **M4 거짓 음성.** 공유 청크 `3379` 의 영상 부품이 기본값 `loop:!0, muted:!0, controls:!1` 이고, `IntersectionObserver`(`rootMargin:"200px 0px"`)로 화면에 들어오면 `play()`, 나가면 `pause()` 한다. 홈의 대표 영상과 작업 카드 미리보기(5~6초 길이, HTML `<video>` 18개)가 기본값 그대로 쓴다(`toggleOnClick`, `controls` 미지정).
  화면 안 멈춤 수단 0, 줄이기 분기 0 이라 잡혔다면 **M4 차단**이었다. HTML 의 `<video>` 는 속성 없이 내려오고 JS 가 붙이므로 정적 검사는 볼 수 없다
- [측정] 같은 부품에 자막 트랙과 숨긴 대본 칸 기능이 있다. 그러나 홈 페이로드의 영상 기록 1,178개 전부 `showAccessibilityOptions:false`, `captions` 와 `transcript` 칸 0개. [추론] 접근성 기능은 만들어 두고 내용에서 켜지 않았다
- 상태 점멸 없음

## L6 구조와 IA (registry `takes_for_mode.marketing`, marketing 모드에서만 유효)
- [측정] 순서: 프리로더 다음 히어로(영상 + h1 "Future-Facing Creators of Exceptional Visual Content" + "Scroll Down") 다음 고정 목록(대표 작업 8개, 작업마다 분야 태그) 다음 작업 카드 10개 + "see more work ( 214 )" 다음 소개 한 문단 다음 파트너 21곳 다음 뉴스 4건 다음 바닥글
- [측정] **사이트 전체 검색 색인을 모든 페이지 HTML 에 싣는다.** 3,452,726 B 중 2,951,600 B(85.5%)가 `searchData` 한 덩어리다. 252건(작업 188, 언론 21, 뉴스 17, 사례 9, 비하인드 8, 전후 비교 5, 쇼릴 4)과 건마다 관련 작업 목록, 저화질 미리보기(base64 733개, 390,213 B), 대표색 737벌. 인라인 스크립트가 HTML 의 97.6%
- [측정] 그래서 검색은 서버 왕복 없이 즉시 걸러지지만, 색인을 준비하는 동안 검색 버튼이 `disabled` 다(HTML 의 검색 버튼 3개 모두 `disabled=""` 로 내려온다)
- [측정] 작업 카드 17개는 링크가 아니라 `div role="button" tabindex="0"` 이다(뉴스는 `<a href>`). [추론] 새 탭 열기, 주소 복사가 안 된다
- [측정] JS 가 없으면 화면이 반쯤 비고 눌리지 않는다. `html{pointer-events:none}` 이 `.visible` 전까지 유지되고, 작업 카드 10개가 `--opacity-start:0` 으로 내려와 `.is-inview` 전까지 투명하다. `<noscript>` 0
- [측정] 포커스 표시가 있다. `:focus{outline:none}` 뒤 `:focus-visible{outline:1px solid currentColor;outline-offset:.3em}`, light 테마는 검정 1px. Skip link 있음. (W46 ViV 는 포커스 표시를 지웠다)
- [측정] **보이는 글자와 화면 읽기 이름 충돌 1건.** 보이는 글자가 `hello@preymaker.com` 인 버튼의 `aria-label` 이 `"Copy email address"` 다(보이는 글자를 포함하지 않는다, WCAG 2.5.3). 나머지 6건(menu, search, close 등)은 보이는 글자를 포함한다. W45~W46 의 3 제작사에 이어 네 번째 제작사다
- 빈 상태: 목록과 기사 목록에 빈 상태 문구 규칙이 있다(회색 문구). 오류 상태 미측정

## L7 톤과 이미지
- [측정] 보이스: 3인칭 집단 소개 한 문단("An award-winning creative collective specializing in visual effects, design, color grading, and technology.")과 짧은 라벨. 카피 밀도가 낮고 작업 영상이 말한다
- [측정] 이미지 전략: 영상 우선. 사진은 영상의 포스터와 저화질 미리보기로 쓴다. 아이콘 거의 없음(svg 0, 로고는 마스크 이미지)
- 브랜드가 실리는 곳: 단일 그로테스크의 크기 점프와 줄 마스크 모션. 색은 차가운 회색 축으로 묶고 작업 영상에 맡긴다

## L8 판정
- **신선함**: (L1) 기준 화면 셋(390, 1440, 1920)에서 "1rem = 10 기준 px" 이 되도록 루트를 vw 식으로 두고, 그리드를 계산식으로 직접 쓴다. 두 기준 화면에서 거터와 여백이 정확히 같은 px 가 된다.
  (L2) 제목 무게를 크기와 반대로 둔다(140 단위 500, 12 단위 700). 그리고 커닝을 전역으로 끈다.
  (L6) 사이트 전체 검색 색인(252건)을 HTML 에 실어 즉시 검색
- **포화**: (L2) 화면 폭 글자. W44 A24, W45 MECHA, Brandon Yasin, W46 ViV, Extrafazant(em 토큰), Grids(`--s` 배율)에 이어, 이번에는 루트 글자 크기를 vw 로 두는 꼴(같은 주 SANTAL 도 `calc(16/var(--viewport-width)*100vw)`).
  (L5) expo-out `.19,1,.22,1` (W45 ESR, W46 ViV), Lenis, 멈출 수 없는 반복 미디어(W46 ViV `mux-video loop`, Grids `repeat:-1`), 프리로더 숫자(W44 A24, W45 MECHA, W46 Grids). (L4) 영상 위 유리 블러 면
- **이식 최소단위**: **치수는 "기준 화면 px" 숫자로 적되 rem 이 그 숫자를 화면 폭 비율로 옮기게 하고, 반경과 1px 선처럼 작으면 사라지는 값에만 px 바닥을 둔다.**
  그리고 미리보기 영상은 화면에 들어올 때만 재생하고 나가면 멈춘다(`rootMargin` 200px)
- **트레이드오프 쌍**
  - 얻은 것: 390, 1440, 1920 세 기준 화면에서 시안과 같은 구성이 같은 비율로 나온다. 디자이너의 숫자(10, 12, 14 에서 140 까지)가 코드에 그대로 남는다. 영상이 많아도 화면 밖 영상은 멈춰 대역폭을 아낀다. 검색은 입력 즉시 걸러진다
  - 포기한 것: **기준 화면 사이와 경계의 읽기, 그리고 멈출 권리.** 769px 에서 본문 7.5px, 태그 5.3px, 1024px 노트북 본문 9.96px 이고, 768 과 769 사이에서 글자가 3.7배 튄다([계산]). 확대 187% 까지, 1920 창은 200% 에서도 글자가 커지지 않고 사용자 글자 설정은 무시된다.
    미리보기 영상은 멈춤 수단도 줄이기 분기도 없이 반복된다. 홈 한 장이 3.45MB 이고 그 85.5% 가 쓰지 않을 수도 있는 검색 색인이다. JS 가 없거나 늦으면 약 4.7초 이상 눌리지 않는다. light 테마의 보조 회색은 2.93:1 이다

## L9 적용 가능 모드
- `tool`: **부분 적용**. 차가운 회색 중립 축(색상각 204~210°, 채도 .09~.17)과 순백을 별도 단계로 떼어 두는 것, `:focus-visible` 1px currentColor + 오프셋, 목록 전체 색인을 클라이언트에 두는 즉시 검색(단 페이지마다 싣지 않고 한 번 받아 둔다). 루트 vw 글자, 커닝 끄기, 반복 영상, 링크가 아닌 카드는 불가(불변항 Ⅰ, T8, M4)
- `consumer`: 부분 적용. 화면 안에서만 재생하고 나가면 멈추는 미리보기 영상, 저화질 미리보기 자리표시. 반복 재생은 화면 안 멈춤 버튼과 줄이기 정지를 붙여서만
- `marketing`: 적용. 기준 화면 px 를 rem 으로 옮기는 체계와 계산식 그리드, 줄 마스크 등장(1.5s, 줄 간 .1s). **단 경계 톱니를 없애고(구간 끝값을 잇는 clamp) 글자에 rem 바닥을 둘 때만**, 반복 영상에는 멈춤과 줄이기 정지를 붙여서만
- `graphic`: 적용. 단일 그로테스크 4무게를 크기와 반대로 거는 무게 반비례(큰 제목 500, 작은 제목 700), 디스플레이 리딩 .8~.86 과 `-.04em`, 40 다음 100 의 2.5배 점프로 중간 단계를 비우는 램프
