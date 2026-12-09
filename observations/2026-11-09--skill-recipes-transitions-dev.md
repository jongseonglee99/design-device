# transitions.dev · motion-primitives — 재료 카탈로그 둘. **그리고 우리가 「MIT 등」 이라 적은 곳이 MIT 가 아니다**

## L0 메타
- 출처: `skill-recipes` / **Jakubantalik/transitions.dev** (`README.md` 6,823 B · `LICENSE` · `package.json`) ·
  **ibelick/motion-primitives** (`README.md` **715 B** · `package.json`)
- 캡처일: 2026-11-09 (라운드 2026-W46 · 클라우드)
- 플랫폼: 웹. 둘 다 에이전트 스킬로 배포된다 — `npx skills add Jakubantalik/transitions.dev` · motion-primitives 는 `motion` + Tailwind 컴포넌트
- 시장: 서구권. 영어
- kind: **system** · verified: **false** (`#61 C` — 보강 증거)
- 수집 방법: `raw.githubusercontent.com` fetch 4개. `api.github.com` **403**.
  **★ 정정 (2026-12-07, 라운드 W50 · `#79 A`)** — 아래 *"18개 전환 파일"* 은 **틀렸다.**
  측정: 레시피는 `01`~`38` 빈 번호 없이 **38개**이고, `33`~`35` 가 2026-10-13 이전부터 있었으며 `36` 이
  **이 캡처 하루 전**(2026-11-08)에 들어왔으므로 **이 캡처일에 이미 36개**였다. 그리고 `SKILL.md` 색인에는
  35개만 있다(`33`~`35` 는 참조가 끊긴 파일이다 — 그중 `35-donut-chart` 가 차트다).
  이 판 `README`(`189f41f` 2026-10-23)에 개수를 적은 문장이 없어 **18 의 출처는 미측정**이다.
  → `observations/2026-12-07--skill-recipes-transitions-dev-38-recipes.md`
  **★ motion-primitives 는 사실상 수집 불가** — `README.md` 가 715 B 이고 본문이 *"Visit motion-primitives.com/docs"* 다.
  문서가 **레포 밖**(자체 사이트)에 있고 그 호스트는 이 환경에서 닫혀 있다 → **아래 측정에 motion-primitives 는 「미측정」이다.**
  `skills/transitions-dev/SKILL.md` 와 18개 전환 파일도 **미수집**(`README` 가 경로를 적었을 뿐) → 전환 **값**은 재지 않았다
- **제작사 독립**: Jakub Antalik — W45 의 셋 · kylezantos · oil-oil 과 모두 다르다.
  **단 kylezantos 의 3렌즈 중 하나가 「Jakub Krehel」 이다 — 다른 사람이다**(Antalik ≠ Krehel). 혼동 주의
- 레지스트리 정책: `takes: [L1, L2, L5, L6, L7, L8]` · `drops: [L3]`
- **[측정] 델타** — W45 가 API 로 센 「10-25~29 커밋 6건, 전부 제품 쪽(MCP 페이지·가격·커뮤니티 피드), 모션 규칙 아님」.
  이번엔 API 403 이라 **커밋을 못 봤고** `CHANGELOG` 가 없다. `README` 에 **W45 기록에 없던 것 둘**이 있다(`transitions-refine` · `transitions-ui-generation`) —
  **[추론]** 그 6건 중 일부일 수 있으나 **날짜를 말할 수 없다.** 다음 라운드(로컬, API 열림)에서 확인할 것

---

## ★ 우리 규칙·문서와 충돌하는 것 — 먼저

### ① **`MOTION-CARD` §5 가 이 소스를 「MIT 등」 으로 묶었다. 아니다** [측정]

우리 `templates/MOTION-CARD.md` §5 마지막 줄:
> *"예제를 그대로 가져와도 되는 곳(**MIT 등**): **transitions.dev 무료분** · Emil Kowalski RECIPES · Motion Primitives · Codrops 2026 MIT 데모"*

실제 `LICENSE` 머리(측정):
> `Transitions.dev License` · Copyright (c) 2026 Jakub Antalik / Transitions.dev
> *"You (and any coding agent working for you) may use the transitions and skills in unlimited personal and commercial projects,
> modify them, and ship them to your users. **The only restriction: don't redistribute the library itself as a competing
> transitions library or kit.** The **tooling** (CLI, agent, Refine) **is MIT.**"*

**MIT 인 것은 도구(CLI·agent·Refine)이고 전환 자체는 자체 라이선스다.**
쓰는 것(개인·상업 프로젝트에 넣어 출시)은 허용되므로 **대상 레포 산출물에 쓰는 데는 문제가 없다.**
문제는 **우리가 묶는 방식**이다:

1. `MOTION-CARD` 는 생성자(서브에이전트)에게 넘기는 재료 카드다 → 모델이 「MIT」 로 읽으면 **출처 표기 없이 복사**할 근거가 된다
2. 더 구체적으로, 금지 조항의 단어가 **「kit」**이다. 우리는 **키트를 배포한다** — `sync-kit.mjs` · 플러그인 ·
   그리고 공개 배포 레포 `jongseonglee99/design-device`(`publish-dist.mjs` 가 **`templates/` 를 포함한다**).
   전환 코드가 그 경로로 들어가면 *"redistribute … as a … kit"* 에 닿는다. **지금은 코드가 들어 있지 않다**(측정: 카드에는 URL·이름만)
3. 같은 줄의 `Motion Primitives` 는 **MIT 로 확인됐다**(`README`: *"Licensed under the MIT license"*). Emil RECIPES 는 W45 가 MIT 로 기록했다.
   **즉 네 항목 중 하나만 다른데 줄 전체가 「MIT 등」 이다**

→ 문구 수정이 필요하지만 `templates/` 는 「하지 말 것」 목록에 없다(규칙 파일 4종이 아니다).
그래도 **배포물의 라이선스 표기**이고 판단이 섞이므로 고치지 않고 **상신한다.**
근거는 레지스트리 자신의 지시다 — `skill-recipes` note: *"**라이선스를 확인하고 인용한다.**"* 이번 라운드가 처음으로 확인했고, 어긋났다.

### ② ★ **「AI 가 생성하는 것처럼 보이는 모양」을 효과로 패키징해 배포한다** [측정]

> *"The same command also installs `skills/transitions-ui-generation`: **it makes any UI appear as if an agent is generating it.**
> A dotted wireframe is drawn from the element's own structure, then the real UI is revealed."*
> 모드: `skeleton` · `skeleton-texts`(**agent log** · 쓰이는 중인 모션 CSS · step 줄) · 변종 `text`·`small-text`·`image`·`auto`

우리 **2순위**는 *"AI 생성 디자인의 플랫폼 귀속 균질성을 **구조적으로 끊는다**"* 다.
이 스킬은 그 균질성의 **표면 기호**(점선 와이어프레임 → 실물 공개 · 에이전트 로그 · 단계 줄)를
**바람직한 연출로 이름 붙여 유통한다.** 우리 레지스트리에서 이 역할을 가진 소스는 `uidatabase` 하나이고
`role: NEGATIVE`(*"따라 하려고 보는 것이 아니라, 무엇이 포화됐는지 보려고 본다"*)다.

**이것은 우리 규칙의 반증이 아니라 포화의 측정이다.** 그리고 `uidatabase` 와 다른 점이 하나 있다 —
`uidatabase` 는 AI 에게 **먹일 프롬프트**를 유통하고, 이쪽은 AI 가 만든 **티 자체를 미학으로** 유통한다.
후자가 더 깊다: 전자는 결과가 균질해지고, 후자는 **균질함이 목표가 된다.**
→ 안티패턴 후보로만 적는다(`I` 계열 「가짜 크롬」 과 인접하다. `#37 B+` 가 `I9` 가짜 크롬을 *"신호가 약하다"* 로 뺀 자리다).

### ③ 반대로, **문제 진술이 우리와 같다** [측정]
> *"`example.html` — modal demo with a side-by-side **'generic AI output' vs 'with Transitions.dev skill'** toggle"*

**「일반적인 AI 출력」을 대조군으로 두고 나란히 보인다** = 우리 섀도 런 구조(장치 쪽 vs 대조)와 **같은 형태**이고,
우리 `evals/` 가 출처 4종(오염·블라인드·대조·타사)을 점수보다 먼저 적는 이유와 같은 자리다.
**차이 하나** — 그들의 비교는 **자기들이 고른 데모**이고 블라인드가 아니다. 우리는 6전 6패를 그렇게 알았다.

---

## L1 여백·리듬
**미측정.** 전환 파일 18개를 받지 않았다. `prototypes.html` 이 *"live tuning controls (durations, distances, easings)"* 를 가진다고
적혀 있다 — **거리를 조정 축으로 노출한다**는 것까지만 측정. 값은 미측정.

## L2 타이포
**미측정.** 단 전환 목록에 타이포 전용이 둘 있다 — `Number pop-in`(*"Digit flip with blur and stagger"*) ·
`Text states swap`(*"Text swap transition with blur"*). 그리고 `transitions-ui-generation` 의 `text` 변종이
*"every glyph of a headline traced along its **real outline** in dots"* 다. **글자 윤곽을 따라 점을 찍는다** — 한글에 대한 언급은 **없다**(불변항 Ⅰ-2 미지원).

## L3 색
**미측정** — `drops: [L3]`. 측정 가능한 색 언급은 `transitions-ui-generation` 의 `image` 변종 하나다 —
*"a sketch of the photo's tones, a halftone of **its own pixels**, colour dots, then the photo"*.
**색을 사진 자신에서 뽑는다**(고정 팔레트가 아니다). 값이 아니라 관계이므로 적는다.

## L4 깊이
**미측정.** 그림자 언급 없음.

## L5 모션 — 재료 **18종** [측정: 목록 12행 + 산문]

| # | 이름 | 무엇을 보이나 (원문) |
|---|---|---|
| 1 | Card resize | *"Smooth card resize transition"* |
| 2 | Number pop-in | *"Digit flip with blur and stagger"* |
| 3 | Notification badge | *"Diagonal slide with spring pop-in"* |
| 4 | Text states swap | *"Text swap transition with blur"* |
| 5 | Menu dropdown | ***"Origin-aware** open / close transition"* |
| 6 | Modal open / close | *"Modal transition with scale"* |
| 7 | Panel reveal | *"Panel open / close transition"* |
| 8 | Page side-by-side | *"Forward / back page transition"* |
| 9 | Icon swap | *"Scale and blur icon swap"* |
| 10 | Success check | *"fade, rotate, blur, Y-bob, and **SVG path draw**"* |
| 11 | Avatar group hover | *"Hovered avatar springs up while **neighbours follow with a falloff**"* |
| 12 | Error state shake | *"Input shake on validation error with **auto-revert to neutral**"* |

(표는 `README` 의 12행이다. 제목은 **18종**이라 적혀 있고 파일명이 `01-card-resize.md … 18-texts-reveal.md` 이므로 **여섯은 목록에 없다** — 미측정.)

### ★ 스니펫의 **모양**이 우리 규약과 같다 [측정]
> *"Each card has a copy button that emits a self-contained CSS snippet: **semantic CSS custom properties on `:root`**,
> the transition rules **namespaced under `t-*` classes**, and a **`@media (prefers-reduced-motion: reduce)` guard** —
> so you can paste the snippet into any project and apply it to any component **without pulling in demo-specific markup or sizing**."*

셋 다 우리 규약이다 — ① `:root` 정본(불변항 Ⅲ-2 · 우리 `C7` 이 그 바깥의 즉흥 값을 잡는다)
② 이름공간(우리 측정기가 `data-st` 충돌로 실제 사고를 냈다 · kylezantos 도 같은 요구를 한다)
③ 움직임 줄이기 가드(우리 `M3`).
**그리고 「데모의 마크업·크기를 끌고 오지 않는다」가 우리 「값이 아니라 관계로 저장한다」의 재료 버전이다.**

### ★ 그런데 가드가 `reduce` **하나뿐**이다 — 우리 `M4s` 와 부딪힌다 [측정 + 판정 보류]
스니펫이 보장하는 것은 `@media (prefers-reduced-motion: reduce)` 다. **화면 안 멈춤 수단은 없다.**
우리 `M4s`(줄이기 대응만 있고 멈춤 수단 없음)는 `tool` ❌ · 나머지 ⚠️ 다.
→ **이 카탈로그의 스니펫을 `tool` 모드에 그대로 붙이면 우리 게이트가 ❌ 를 낸다.**

단 **판정하지 않는다** — 목록 12종 중 **무한 루프인 것이 하나도 없다**(전부 전환·반응이다).
`M4`·`M4s` 는 「계속 움직이는 장식」 에만 걸리므로 **실제로는 안 걸릴 가능성이 높다.** 값을 받지 않았으므로 확인 불가.
**다음 라운드(로컬)에서 `skills/transitions-dev/_root.css` 와 전환 2~3개를 받아 `slop-scan` 에 통과시켜 본다.**

### Refine — **에이전트가 돌아가는 앱에 패널을 주입해 토큰에 맞춘다** [측정]
> *"One command drops a timeline + Refine panel onto your running app — no `npm install`, no source edits of your own —
> and every 'Refine' click asks your coding agent to **align the selected CSS/Motion transition to the transitions.dev motion tokens**
> (or replace it with a transition from the library). … you pick which to apply as **live, reversible overrides**."*

**렌더 중인 실제 앱에서** 토큰 정렬을 제안하고 **되돌릴 수 있는 덮어쓰기**로 적용한다.
우리 `measure-render`(0.2.3 `--url` · 영수증에 렌더 CSS)와 **같은 층위**이고, 우리에게 없는 것은 **되돌릴 수 있는 적용**이다 —
우리는 재고 보고할 뿐 고치지 않는다(`#50 A` 편집자 모델은 **파일을 고친다**). *"live, reversible"* 는 세 번째 자리다.

### 자기 스킬을 **쇼케이스에서 생성한다** [측정]
> *"The skill is **generated from `index.html`** so the snippets always match what the showcase site demonstrates."*
> `build/extract.mjs` 가 `index.html` 의 `PROTO_TEMPLATES` 와 `:root { --pX-* }` 블록을 파싱해 `skills/` 아래를 재생성한다

= 우리 `#42 B` **정본 하나, 프레임워크별 출력은 생성물**과 같은 규약. oil-motion 의 *"时间值必须由最终编译结果生成，不手工抄写"* 와도 같다.
**이번 라운드 세 소스가 전부 독립으로 이 규약을 갖고 있다** — 제작사 셋.

## L6 구조
**카탈로그 형태다.** 2026-10-11 생태계 분류의 네 칸 중 **첫째 칸**(카탈로그 — `uupm`·`awesome-design-md`)이고,
「장치」 칸(종료코드 + hook)이 아니다. 집행 장치 **없음**(측정: 검사 스크립트 0개. `build/extract.mjs` 는 생성기다).
구조 자체는 우리가 가져올 것이 없다 — **가져오는 것은 재료다.**

motion-primitives: **미측정**(문서가 레포 밖). 아는 것은 *"built with `motion` and Tailwind CSS"* · *"This project is in **beta**"* · MIT 뿐이다.

## L7 톤·태도
*"copy-ready, portable"* — **이식성을 1순위 가치로 내세운다.** 그리고 CLI 로그인이
*"passwordless browser sign-in (device flow — **no API key in your terminal**)"* 다 — 비밀을 터미널에 두지 않는다.

## L8 트레이드오프 [필수]

- **신선함**: 중간. 재료로서는 바로 쓸 수 있고 `MOTION-CARD` §5 가 **이미 이름을 적어 두었다**(2026-10-31).
  **이번 라운드의 신선함은 재료가 아니라 라이선스·포화 쪽에서 나왔다**(★①★②)
- **포화**: **높음, 그리고 자각적이다.** 12종 전부 2026 제품 UI 의 표준 어휘(카드 리사이즈·배지 슬라이드·모달 스케일·아이콘 스왑)이고
  `transitions-ui-generation` 은 **AI 티 자체를 효과로 판다.** 우리 `M1`(단일 커브·듀레이션)이 걸러야 하는 것이
  *"copy-ready"* 카탈로그에서 **그대로 복제될 수 있다** — 같은 스니펫을 여러 요소에 붙이면 균일성이 된다.
  카탈로그는 그 위험을 **적지 않는다**(kylezantos 는 `≥3`·`≥4` 문턱으로 적는다)
- **이식 최소단위**: **스니펫 3요건** — `:root` 의미 이름 · `t-*` 이름공간 · 움직임 줄이기 가드.
  이 셋이 **우리 `MOTION-CARD` §5 에 요건으로 적혀 있지 않다**(도구 이름만 있다).
  재료를 쓸 때 지킬 **모양**을 카드가 말하지 않으면 생성자가 데모 마크업째로 붙여 온다
- **트레이드오프 쌍**:
  - **얻은 것**: 자기 포함 스니펫 → 어느 프로젝트에도 붙고 데모 마크업·크기를 끌고 오지 않는다
  - **포기한 것**: **맥락 판단이 전부 사용자에게 남는다.** 어느 전환을 어디에 쓸지 말하지 않는다 →
    kylezantos 가 문턱으로 막는 것(같은 패턴 ≥3 컴포넌트)을 이 형식은 **구조적으로 쉽게** 만든다
  - **얻은 것**: 스킬을 쇼케이스에서 생성 → 문서와 코드가 어긋나지 않는다
  - **포기한 것**: 쇼케이스가 정본이므로 **스킬만 고칠 수 없다.** 우리 `publish-dist.mjs` 와 같은 제약(배포본은 HEAD 에서만 나온다)
  - **얻은 것**: Refine 이 돌아가는 앱에서 되돌릴 수 있게 적용 → 커밋 전에 눈으로 본다
  - **포기한 것**: 실행 중인 앱에 `<script>` 를 **주입한다**(`npx transitions-refine live`) → 소비 레포에 장치가 들어간다.
    우리 `D-18` 이 반대로 결정한 자리다 — *"설정 파일 없으면 완전 침묵 · 남의 레포에 `.design-device/` 를 만들어 `git status` 를 더럽혔다"*
  - **얻은 것(사용 허가)**: 개인·상업 프로젝트 무제한 · 수정 · 출시 가능. 에이전트가 써도 된다고 **명시한다**
  - **포기한 것(배포 제약)**: *"as a competing transitions library or **kit**"* 금지 → **키트를 배포하는 우리에게는 경계가 있다**(★①)

## L9 적용 가능 모드

- **`consumer`** — 가장 직접적이다. 12종 대부분이 제품 UI 전환(모달·패널·배지·입력 오류)이다
- **`tool`** — 쓸 수 있지만 **`M4s` 확인이 선행**(위 L5). `Error state shake`·`Menu dropdown`(origin-aware)은 우리 `kinds.md` r1 과 같은 자리
- **`marketing`** — `Page side-by-side`·`transitions-ui-generation` 의 `text`·`image` 변종. **단 ★② 포화 경고 대상**
- **`graphic`** — 적용 없다. 정적 산출물에 전환이 없다

유형 축으로는 `app-screen` 이 주 대상이고 `event` 는 아니다 — **[측정]** 축하·장면 연출이 목록에 **없다**(`Success check` 하나가 가장 가깝다).
`MOTION-CARD` §2 가 요구하는 「주제에 대해 말하는 대표 연출」 은 이 카탈로그에서 **나오지 않는다** — 범용 전환이기 때문이다. **재료의 한계이지 결함이 아니다.**
