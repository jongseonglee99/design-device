# 197 Historias Ilustradas (++hellohello, Ismael Martínez, Pablo Picart, SEB®), Awwwards

## L0 메타
- kind: rendered
- 출처: awwwards.com (rendered). 원본 https://www.197historiasilustradas.com/ , 수상 페이지 https://www.awwwards.com/sites/197-historias-ilustradas
- 크레딧: ++hellohello (PRO), Ismael Martínez, Pablo Picart (PRO), SEB® (수상 페이지 "by" 칸 넷). 사이트 HTML 에는 제작 표기를 찾지 못했다 [측정]
- 쿨다운: `observations/` 전체에서 hellohello, "Ismael Mart", "Pablo Picart", "SEB®" grep 0건 [측정]. 지시된 21개 제작사 목록과 겹치지 않는다
- 수상: Site of the Day (2026-11-20), SOTD 7.3/10. Design 7.39, Usability 7.16, Creativity 7.3, Content 7.36 (가중 40, 30, 20, 10). Usability 최저 [측정]
- 수상 설명(원문, 수상 페이지 meta description 에서 전체 문장 확인): "A digital space for memory. Extending "197 historias ilustradas", stories of citizens who were disappeared by Uruguay's civic-military dictatorship."
- 캡처일: 2026-11-23, 라운드: 2026-W48 (로컬)
- 카테고리: 기억과 인권 아카이브. 우루과이 군사 독재기 실종 시민 197명의 이야기를 그림 197점으로 엮은 책을 웹으로 옮긴 것. 판매나 홍보가 아니라 기록
- 플랫폼: web-responsive. Next.js App Router + Tailwind v4(`@layer properties`, `--tw-*`, `--spacing:.25rem`) + Prismic CMS(이미지 URL 591개가 `images.prismic.io`). 수상 태그의 three-js 는 받은 HTML 과 CSS 에서 보이지 않는다(`three`, `webgl` 문자열 0) [측정]
- 시장과 언어권: **스페인어**(`lang="es-ES"`, 우루과이), 영어판 `/en` 별도. 한국어 조판 해당 없음
- 측정 방법: `fetch-site.mjs`(exit 0) HTML 1,024,811 B, CSS 2개 합계 44KB 정적 파싱. 다음에 `slop-scan --mode marketing --budget`(exit 0, 차단 0, 경고 11). JS 미수신. 루트 글자 크기 식을 화면 폭별로 풀어 계산, 대비는 WCAG 상대휘도 직접 계산.
  **렌더 미측정, 그림 197점의 표시 방식(격자, 목록, 갤러리)과 three.js 부분 미측정, 홈 1페이지만**
- 수집 결함 [측정]: HTML 의 97.4%(997,741 B)가 RSC 페이로드다. SSR 로 보이는 글자는 64단어뿐이고 나머지(그림, 이름, 이야기)는 페이로드 안 데이터다. 예산 출력 `서체·무게 8단계 (무명 12)` 는 Tailwind 기본 서체 목록(`ui-sans-serif`, `system-ui`, 이모지 서체 등)을 센 것이고 실제 사이트 서체는 1종이다

## L1 기하
- [측정] **루트 글자 크기를 구간 셋의 rem + vw 식으로 두고, 경계에서 값이 이어지게 맞췄다.** 479 이하 `calc(.937369rem + .209205vw)`, 480 ~ 1440 `calc(.968848rem + .104058vw)`, 1441 이상 `calc(.875rem + .208333vw)`
- [계산] 루트 크기: 390px 15.82, 479px 16.00, 480px 16.00, 1440px 17.00, 1441px 17.00, 1920px 18.00, 2560px 19.33px. **479 와 480, 1440 과 1441 에서 값이 같다.** 세 직선이 경계에서 만나는 꺾은선이고, 390 에서 1920 까지 1.14배만 자란다. W47 Preymaker(같은 "루트를 화면 폭에 묶는다" 결정)는 768 과 769 사이에서 3.7배 끊겼다
- [측정] 바깥 여백 `.px-global` 16px(휴대폰), 24px(그 위). Tailwind 간격 단위 .25rem
- [측정] 반경 0 만 쓴다(반경 채널 죽임). 그림자 1종

## L2 타이포
- [측정] **패밀리 1, 무게 1.** Simplon Mono Regular 한 파일(`font-weight:400`)을 `font` 라는 이름으로 등록. 대체 서체는 Arial 에 `size-adjust:133.22%`, `ascent-override:56.3%` 로 모노 폭과 높이를 맞춘다
- [측정] **크기 단계가 셋이고 폭이 1.4배다.** `text-xs` .625rem, `text-sm` .8125rem, `text-base` .875rem, 그 밖에 임의값 10px, 11px, .65rem. [계산] 1440 에서 10.6, 13.8, 14.9px, 390 에서 9.9, 12.9, 13.8px. 홈 SSR 의 글자 클래스는 `text-sm` 13회가 전부다
- [측정] 자간은 크기에 따라 좁아진다. base −5%, sm −3%, xs −2%(Tailwind `--tw-tracking` 기본값을 사이트가 다시 정의). 홈에서는 `tracking-normal`(0) 7회로 많이 되돌린다. 행간은 세 크기 모두 130% 로 같다
- [측정] **CSS 기본 속성으로 글줄을 깎는다.** `.text-box-cap{text-box: trim-both cap alphabetic}` 를 홈에서 8회 쓴다(괄호와 단추 글자). W47 CRL 은 같은 일을 `::before` 음수 여백 식으로 했다
- [측정] 위계는 크기가 아니라 **대괄호 표기와 위치**가 만든다. 보기 전환 "[ Grilla ] [ Listado ] [ Galería ]", 건너뛰기 "[ Omitir ]", 언어 "ES / EN". 내비 전체 `uppercase`
- [측정] 첫 화면 문단 `max-w-[54ch]`, 가운데 정렬. 단어 단위 줄바꿈 금지(`[&_.word]:whitespace-nowrap`). T7 경고(35ch) 1건은 다른 문단 폭이다
- 한글: 해당 없음. 스페인어 악센트 글자(é, í, ó)를 모노 한 파일이 받는다

## L3 색
- [측정] **사실상 무채 하나.** `--background #fff`, `--foreground #171717`, `--muted #737373`, 첫 화면 바탕 `#FAFAFA`, 어두운 면 `#111`, 임의 회색 `#acacac`, Tailwind 중립 300, 400. 유채색 0
- [계산] 글자 on 흰색 **17.93:1**, on `#FAFAFA` 17.18:1. 보조 `--muted` on 흰색 **4.74:1**. 어두운 면 `#111` 위 `#fafafa` 18.09:1, `#acacac` 8.32:1. `#acacac` 를 밝은 바탕에 쓰면 2.17 ~ 2.27:1 이고, SSR HTML 에는 그 클래스 사용 0회라 쓰는 곳은 미측정
- [측정] 고정 내비는 흰 글자 + `mix-blend-difference`. [계산] `#FAFAFA` 위에서 결과색은 거의 검정이고 19.53:1. 바탕이 무채 양 끝뿐이라 difference 가 약해지는 중간 명도가 없다(W47 CRL 의 2.42:1 과 반대 조건)
- [계산] 포커스 윤곽은 전역 `outline-color` 가 글자색 50% 혼합이라 흰색 위 **3.43:1**, `#FAFAFA` 위 3.39:1. 비텍스트 3:1 을 넘는다. 포커스 테두리는 `currentColor` 80%
- [측정] 단추 호버는 검정 막대가 왼쪽에서 차오르고(`scale-x-0` 에서 `100`) 글자가 흰색이 된다. 유일한 "색 바뀜" 이 반전이다
- 다크모드: 없음(`prefers-color-scheme` 0). 색이 정보를 나르지 않고 그림이 나른다 [추론, 그림 미측정]

## L4 표면과 깊이
- [측정] 그림자 1종, 반경 0. 층은 `#FAFAFA` 첫 화면 덮개, `#111` 면, 그리고 반투명 검정(`#0000004d`, `#00000080`) 둘
- [측정] 예산 판정 "반경 1단계, 표면 1단계 죽임(명시)" 은 맞다

## L5 모션
- [측정] 커브 토큰 일곱(`--ease`, `--ease-out-expo .19,1,.22,1`, `--ease-base`, `--ease-magic .33,0,0,1`, `--ease-quart`, `--ease-overshoot`, `--ease-anticipate`). 쓰는 것은 `ease-magic` 5, `ease` 3, `ease-out-expo` 2 등
- [측정] 듀레이션 .2s 5, .3s 4, .15s 3, 1s 3, .5s 3, 그리고 1.1 ~ 1.8s 진입
- [측정] **드러내기를 두 겹 가리개로 한다.** `.reveal-lines .line-mask` 와 `.reveal-block` 의 `:before` 는 바탕색 면이 `scaleX(1)` 에서 걷히고, `:after` 는 글자색 막대가 `translate(140%)` 로 지나간다. 같은 꼴을 그림(`.reveal-image`, `clip-path`)에도 쓴다
- [측정] **줄이기 분기 6곳이 각 드러내기를 끝 상태로 바로 보낸다**(`scaleX(0)`, `translate(140%)`, `clip-path:inset(0)`, `--paint:100%`). 움직임만 지우고 결과는 남긴다. view transition 도 줄이기에서 끈다
- [측정] `infinite` 0. 첫 화면은 소개 문장 둘을 보여 주는 덮개이고 "[ Omitir ]"(건너뛰기) 단추가 있다
- [측정] M5 경고 6건(`transition-all`, `height`, `max-height`, `max-width`)은 Tailwind 유틸리티 정의 5와 홈 사용 1(로고 링크 `transition-all duration-200`)이다

## L6 구조와 IA (registry `takes_for_mode.marketing` 에 따라 marketing 모드에서만 유효)
- [측정] 홈 SSR 구조: 화면 읽기 전용 h1, `#FAFAFA` 고정 덮개 안 소개 문장 둘("Entre las décadas de 1970 y 1980, …", "Recordar es volver a dar vida; porque solo lo que no se olvida sigue vivo."), 다음에 숫자 "197", 건너뛰기, 언어 전환. 고정 내비에 "197" 표식, 보기 셋, "Sobre el Proyecto", Menu
- [측정] **한 묶음을 보기 셋으로 낸다.** 격자(Grilla), 목록(Listado), 갤러리(Galería). 수상 페이지 요소 이름도 "List Hover", "Story". 197건 전부의 데이터가 첫 HTML 페이로드에 들어 있다(이미지 URL 591개, 한 사람당 약 3장) [계산]
- [측정] 링크 7, 단추 2, `aria-label` 0, 이미지 SSR 0. 건너뛰기 단추는 있다. 보기 전환과 그림의 키보드 동작은 미측정
- 빈 상태, 오류: 미측정

## L7 톤과 이미지
- [측정] 보이스: 증언과 추모의 문장. 꾸밈말 없이 사실과 한 줄의 다짐. 카피 밀도는 첫 화면 64단어로 낮다
- [측정] 이미지 전략: 그림 197점(책의 원화)이 유일한 시각 재료이고, 사이트의 색과 서체는 그림에 자리를 비켜 준다 [추론, 그림 렌더 미측정]
- 브랜드가 실리는 곳: 모노 한 무게, 대괄호 표기, 반경 0, 무채. 표현은 전부 그림 쪽에 있다

## L8 판정
- **신선함**: (L1) **루트 글자 크기를 화면 폭에 묶되 rem 을 바탕에 두고, 구간 경계에서 값이 이어지도록 식 셋의 계수를 맞췄다**(479 와 480 모두 16.00px, 1440 과 1441 모두 17.00px). 같은 결정을 W47 Preymaker 는 톱니로, 이번 주 Sweet Tape 는 선언별 vw 로 했는데 이 사이트만 끊김 0 이다.
  (L2) 모노 한 파일, 한 무게, 크기 1.4배 폭 안에서 위계를 대괄호 표기와 위치로 만든다.
  (L2) `text-box: trim-both cap alphabetic` 를 기본 속성으로 쓴다
- **포화**: (L2, L6) **대괄호로 감싼 대문자 조작 라벨.** 이번 주 PSP Production(Lynksen, Ross Burylo)도 "[ WORK ] [ CONTACT US ] [ MENU ]" 로 같은 꼴이고, W47 CRL 의 괄호 숫자 체계와 가깝다. 서로 다른 제작사 둘이 같은 주에 냈다 [측정]. (L5) expo-out `.19,1,.22,1`(W45 ESR, W46 ViV, W47 Preymaker 에 이어). (L6) 첫 화면 문장 덮개와 건너뛰기
- **이식 최소단위**: **화면 폭 구간마다 루트 글자 식을 바꿀 때 경계 두 점에서 값이 같도록 계수를 정하고, 식의 바탕은 rem 으로 둔다.** 그리고 위계를 크기 대신 표기(대괄호)와 위치로 나를 수 있으면 크기 단계를 1.4배 안에 묶는다
- **트레이드오프 쌍**
  - 얻은 것: 390 에서 1920 까지 루트가 15.8 에서 18px 로 끊김 없이 1.14배 자라 어느 폭에서도 글자가 튀지 않고, rem 바탕이라 사용자 글자 설정에도 반응한다. 사이트의 색, 서체, 반경을 모두 죽여 그림 197점이 화면의 유일한 표현이 된다. 줄이기 설정에서는 드러내기가 끝 상태로 바로 간다
  - 포기한 것: **글자의 위계와 첫 화면의 정보.** 크기가 10.6 ~ 14.9px 사이에 있어 제목과 본문을 크기로 가를 수 없고, 서체와 무게도 하나라 구분은 대괄호와 대문자뿐이다. 첫 HTML 이 약 1MB 이고 그 97% 가 197건 전부의 데이터라, 첫 화면 64단어를 보여 주려고 아카이브 전체를 내려받는다. JS 가 없으면 그림과 이야기가 보이지 않는다(SSR 이미지 0)

## L9 적용 가능 모드
- `tool`: **적용.** 경계에서 이어지는 구간별 rem + vw 루트 식, 무채 하나와 보조 4.74:1, 글자색 50% 포커스 윤곽(3.43:1), 한 묶음을 격자, 목록, 갤러리 보기 셋으로 내는 전환. 크기 1.4배 안의 평평한 램프는 표 위주 화면에서만, 첫 HTML 에 전체 데이터를 싣는 것은 불가
- `consumer`: 부분 적용. 보기 셋 전환, 줄이기에서 드러내기를 끝 상태로 보내는 분기, 대체 서체 `size-adjust` 로 모노 폭 맞추기
- `marketing`: 적용. 내용(그림)이 표현을 다 가져가는 장르에서 색, 반경, 그림자를 죽이고 모노 한 무게로 비켜 서는 자세, 두 겹 가리개 드러내기
- `graphic`: 적용. 모노 한 무게 대문자와 대괄호 표기, 반경 0, 흰 바탕 글자 17.93:1, 무채 difference 내비
