# Leonxlnx/taste-skill — **차트·표 코드가 실제로 있다.** 그리고 그 둘만 「숨은 표」를 달고 있다 — `#63` 이 보류한 「인스턴스가 없다」 가 바깥에서는 깨졌다

## L0 메타

- 출처: `skill-recipes` / **Leonxlnx/taste-skill**
- **본 판: `033b4aa6` (main HEAD, 2026-12-26)** — 다시 받을 주소 `https://github.com/Leonxlnx/taste-skill`
  내용 기준으로는 **`v2.6.0`** 그대로다. `bada7b7`(2026-12-17, W52 가 본 판) 이후 커밋 둘은
  `e11c7ec` *"Remove expired BrandPush.co company sponsor"* 와 그 병합뿐이다 — **본문 변경 0**
- **지문 일치 [측정]**: `source-fingerprint` 가 `motion.md`(36,583) · `gate.md`(50,946) · `sections.md`(30,605) ·
  `moments.md`(4,938) · `SKILL.md`(5,875) · `CHANGELOG.md`(103,960) 전부 **「그대로」**로 보고했다.
  `app-screens.md` 는 **「계속 없음」** — 상대 쪽 새 판에서 빠진 것이고 우리는 `v2.1.5` 핀으로 본다(`#86` 그대로)
- 이번에 읽은 본문 (바이트·SHA-256 앞 16자는 받은 파일에서 직접 쟀다):

| 파일 | 바이트 | 해시 |
|---|---|---|
| `assets/components/fx-chart/component.js` | 5,385 | `870b64d648a54329` |
| `assets/components/fx-chart/component.html` | 1,184 | `d87110e3f135add7` |
| `assets/components/fx-chart/meta.json` | 1,283 | `116a4a0597eb7e35` |
| `assets/components/fx-bars/component.js` | 2,252 | `f8f7c123b77aed1d` |
| `assets/components/fx-bars/meta.json` | 1,232 | `125c6e2f319d92ac` |
| `references/diagrams.md` | 6,858 | `9d52584398459029` |

- 캡처일: 2026-12-28 (라운드 2026-W53 · 클라우드)
- 플랫폼: 웹 (바닐라 HTML/CSS/ES 모듈 — 프레임워크 없음)
- 시장: 서구권 영어. 제작사 **Leonxlnx**
- kind: **system** · verified: **false** (`#61 C` — 보강 증거)
- 라이선스: **MIT** (`LICENSE`, Copyright (c) 2026 Leonxlnx)
- 수집 방법: `git ls-remote` → 얕은 클론(`--depth 60`). 재시도 0건. **실행하지 않았다**(브라우저로 띄워 보지 않았다)
- **쿨다운**: 이 제작사의 마지막 관측은 **2026-11-30** → 28일 경과, **오늘 풀렸다**
- **W52 가 쿨다운으로 미측정 남긴 자리다.** W52 는 *"`references/` 22 → 43개(디렉터리로 셈)… 나머지는
  **디렉터리로 세기만 했다**. 쿨다운 안이라 뜯어보지 않았다"* 로 닫았다. 이 관측은 그중 차트·표 쪽 본문이다

### 어디서 셌는지 (`#113` 대상)

| 수 | 어디서 셌나 |
|---|---|
| `assets/components/` 부품 **20종** | `ls -d fx-*` (디렉터리 목록) |
| `meta.json` 에 `a11y` 칸이 있는 부품 **20/20** | `grep -l '"a11y"' fx-*/meta.json` |
| 「숨은 표」를 가진 부품 **2종**(`fx-chart`·`fx-bars`) | `grep -l "hidden table" fx-*/meta.json` |
| `assets/sections/` **360개** 중 표가 든 것 **8개** | `ls sections/ \| grep -c table` (파일 이름 기준 — **본문을 열어 세지 않았다**) |
| 숫자·지표 섹션 **22개** | `ls sections/ \| grep -iE "chart\|stat\|metric\|figure"` (파일 이름 기준) |
| `assets/ui/` 조각 중 `stat` **1개** | 디렉터리 목록 |

---

## L1 여백·리듬

`fx-chart` 는 카드 패널 안에서 돈다. 도식(`diagram.js`)의 치수는 **카드 약 560×340 · 섹션 1200×560** 으로 적혀 있다.
그 외 여백 처방은 이번에 읽은 파일에 없다 — **미측정**.

## L2 타이포

`fx-bars` 의 눈금은 `0 / 50k / 100k` 로 **왼쪽에 둔다**. 축 라벨은 *"on the data's own scale"*.
글자 크기 처방은 이 파일들에 없다 — **미측정**.

## L3 색

`drops: [L3]` — 색 값은 이 소스에서 신뢰하지 않는다. **측정하지 않았다.**
색에 닿는 줄은 관계로만 적혀 있다: *"a palette within a few steps of the accent"*(`fx-bars`) ·
*"The accent is only the light and what it reaches; lines are hairlines"*(`diagrams.md`).
대비비·색상각·채도 위치는 이 소스에서 재지 않았다.

## L5 모션

- `fx-chart` — *"The fill stays inside the area... and is **still**: no moving traces, no pulses."*
  **차트 안에서 움직임을 금지한다.** `fx-bars` 도 같다: *"no motion inside them"*, 그레인은 `speed 0 · grainMotion 0`.
- `diagrams.md` — 한 주기 **2.5~4초**, 스태거 **0.24~0.5초**. 화면 안에 있을 때만 돌고,
  **640px 미만과 움직임 줄이기에서는 가장 바쁜 한 순간으로 멈춘다**. 도는 루프에는 **멈춤 디스크**가 붙는다.
  → 우리 **M4 「멈출 수 없음」** 재정의(0.4.8)의 또 하나의 실행례다. 다만 **같은 제작사**이므로 새 출처가 아니다
- `fx-bars` a11y: *"The effect is still, **so reduced motion changes nothing**."*
  — 움직임 줄이기 대응을 「없음」이 아니라 **「필요 없음, 왜냐하면 정지다」**로 적는다.
  우리 `#114`(움직임 줄이기를 따로 세는 칸)가 묻는 것의 반대 꼴이다 — **면제의 이유가 적혀 있다**(`D-21` 과 같은 모양)

## L6 구조 — **차트·표는 「무엇을 보여 주나」로 도식과 갈린다** [측정]

`diagrams.md` 가 경계를 명시한다:

> *"A **diagram**, when the point is **how things connect**... A **UI fragment** (`assets/ui`), when the point is
> **what the user sees or does**: a drafted reply, a calendar, a dashboard. **Never a diagram of a screen.**"*

그리고 도식은 **우리 1순위(대시보드)에 쓰지 않는다** — `types` 는 software·tech·gaming·product·service 이고,
*"The kit has no place preset"*, product·service 에는 **한 장만, 정지로**.
**→ `diagrams.md` 는 `#63` 의 차트·표가 아니다.** 노드-선 그래프다. 혼동하지 않도록 적는다.

차트·표의 실물은 `assets/components/` 에 있다: `fx-chart`(영역 차트) · `fx-bars`(막대) ·
`fx-stat` · `fx-progress` · `fx-tabs`, 그리고 `assets/sections/` 의 표 8종
(`sec-comparison-collapsed-table-show-all` · `sec-careers-role-table-that-fades` ·
`sec-gallery-index-table-expanding-rows` · `sec-security-access-table-view` 등).

## L7 톤·재료 — ★ **숫자의 진위를 규칙으로 요구한다** [측정]

두 부품 다 `rules` 첫 줄이 같은 말이다:

> *"**Real numbers** (invented ones are covered by the page's one placeholder note, **never a sample tag in the chart**);
> axis labels on the data's own scale."* (`fx-chart`)
> *"Real numbers. Invented ones are placeholders covered by the page's one placeholder note and **listed in the report**,
> never a sample tag in the chart."* (`fx-bars`)

즉 **지어낸 숫자를 금지하지 않고, 지어냈다는 사실을 페이지 바깥의 한 자리에 모으게** 한다.
차트 안에 「샘플」 딱지를 붙이는 것은 **금지**다(그림을 망치므로).
우리 `--stress`(`#65 C`) 는 숫자를 **바꿔 넣어** 다시 재는데, 이쪽은 **숫자가 진짜인지를 인계 문서에서 묻는다**. 다른 자리다.

그 밖의 표시 규칙:
- *"Bars start at zero on a labelled scale."* — 축 자르기 금지
- *"Mark the latest bar with a ring, **never by veiling the others**."* — 강조를 **남을 흐리게 해서** 만들지 않는다.
  우리 `#117 A`(1순위가 다음 글자의 3배를 넘으면 알린다)와 같은 방향이다
- *"The chart has **one grid, its own**; never an effect that draws a second one."*
- *"**One live chart per screen.**"*
- *"Crowded means it should be a list."* (도식 기준 — 카드에 노드 12개, 스포크 8개 상한)

## L8 판단 — 트레이드오프

**신선함**: **중간.** 파일 자체는 `v2.6.0`(2026-12-17)로 11일 됐고 W52 가 **이름과 개수는 이미 쟀다.**
새것은 **본문**이다. 그리고 그 본문에 **우리에게 없는 것 하나**가 들어 있다(아래 ★).

**포화**: 「차트를 예쁘게」는 포화다. 포화가 **아닌** 것은 **차트의 접근성을 부품 규약으로 못 박은 것**이다 —
20개 부품 전부에 `a11y` 칸이 있고, **데이터를 가진 둘만** 「숨은 표」를 요구한다.
**선행 지표로 읽으면**: 6~12개월 안에 「차트에 숨은 표가 있나」가 생성물 검수의 흔한 줄이 된다.

**이식 최소단위** — 작은 것부터:
1. **화면 틀(`SCREEN.template.md`)에 「숫자를 다른 방법으로도 읽을 수 있나」 칸.** 검출기가 아니라 문서 칸이다.
   `#63` 이 D(보류)로 닫힌 이유가 *"인스턴스가 없다"* 였으므로, **검출기는 만들지 않는다**
2. **`validate-screen` 에 차트가 있을 때만 묻는 줄** — 「해당 없음」은 통과, **이유 없는 공란은 실패**(기존 규약 그대로)
3. **`VOCAB.md` 에 차트 부품 이름** — 영역 차트 · 막대 · 지표 타일 · 진행 막대. 하는 일과 값을 함께 적는다(0.6.5 규약)
4. **`tabular-nums`** — `#63` 선택지 B 가 이미 적어 둔 항목이고, **이번 주 emil 쪽에서 독립 두 번째 근거가 왔다**
   (아래 「출처 계수」). 우리 레포 전체에 이 낱말이 0회다

**트레이드오프 쌍** — 본문이 직접 적은 것. ★ 는 **제작사가 거부한 대안까지 적은** 드문 경우다:

- ★ **`fx-chart` 가 거부한 대안을 코드 주석에 적었다** — **얻은 것**: 영역 아래를 점선 망으로 채우면
  *"the ruling is drawn once and kept as a picture (**no WebGL context at rest**)"* — 쉴 때 GPU 맥락을 안 잡는다.
  **포기한 것**: 하프톤 스크린을 써 봤고 **버렸다** — *"A halftone screen was tried here and **rejected**: its tone runs
  **across the frame, not down from the line**, so **half the area went empty**."*
  **이것이 L8 쌍의 교과서다** — 무엇을 시도했고 왜 버렸는지가 코드 안에 남아 있다.
  우리 `reviews/` 와 승인 원장이 하는 일을 **부품 파일 자체가** 한다
- **차트 안의 움직임을 전면 금지** — **얻은 것**: 값을 읽는 동안 눈이 끌려가지 않고, 움직임 줄이기 대응이
  **필요 없어진다**(*"so reduced motion changes nothing"*). **포기한 것**: 차트가 **등장 연출을 쓸 수 없다** —
  우리 이벤트 톤 카드(*"이벤트는 배경이 움직이는게 기본"*)와 **정면으로 긴장한다.**
  다만 `fx-chart` 의 적용 유형은 *"a metrics card in a product or infrastructure section"* 이라 **유형이 다르다**(`kinds.md`)
- **숫자를 가진 그림에 숨은 표를 의무화** — **얻은 것**: 그림이 값을 독점하지 않는다.
  `fx-bars` 는 한 걸음 더 간다 — *"The plot is **decorative**; a hidden table holds every month and value"*(그림 자체를 장식으로 내린다).
  **포기한 것**: 같은 데이터를 **두 벌로 유지해야 한다.** `fx-chart` 는 그 비용을 한 배열(`DATA`)에서 둘 다 그려 치렀다
  (`component.js:31` 이 같은 배열로 `<tbody>` 를 만든다) — **사본이 아니라 한 출처에서 두 출력**이고
  우리 `emit-tokens`(정본 하나, 프레임워크별 출력은 생성물)와 **같은 해법**이다
- **최신 막대를 링으로만 표시** — **얻은 것**: 비교가 살아 있다(다른 달의 값도 hover 로 읽힌다).
  **포기한 것**: 강조가 **약해진다** — 가장 강한 강조 수단(남을 흐리기)을 금지로 포기한 것이다
- **한 화면에 살아 있는 차트 하나** — **얻은 것**: 읽을 곳이 분명해진다(우리 채널 예산과 같은 꼴).
  **포기한 것**: **대시보드가 성립하지 않는다.** 그래서 이 부품의 적용처는 *"a metrics **card**"* 지 대시보드가 아니고,
  대시보드는 `assets/ui` 쪽 조각으로 간다. **우리 1순위가 그 갈림의 저쪽이다**(`#40 C` 와 같은 모양)

## 출처 계수 — `tabular-nums` 에 독립 두 번째가 왔다 (`#72 A`) [측정]

| 근거 | 원래 출처 | 계수 |
|---|---|---|
| `#63` 선택지 B *"숫자 정렬·tabular 부재"* (2026-W45) | **우리가 적었다** — 외부 근거 아님 | — |
| 오늘 `fx-chart`·`fx-bars` — *"axis labels on the data's own scale"* · 숨은 표 | **Leonxlnx** | 1번째 |
| 오늘 emil `CATALOG.md` — *"Proportional digits: '1' is narrower than '0' → `tabular-nums` on the element with the number, **after any `font:` shorthand, which resets it**"* | **emilkowalski** | **2번째 (독립)** |

**→ 서로 다른 소스 2곳을 찼다.** 다만 **둘 다 `verified: false`**(문서 소스)라
`promotion` 의 「최소 1개 `verified: true`」를 **못 찬다.** 승격하지 않는다.
그리고 emil 쪽에는 **왜 지워지는지**(`font:` 단축 속성이 `font-variant-numeric` 을 되돌린다)까지 있다 —
우리가 검출기를 만들 날이 오면 그 줄이 **오탐을 막는 조건**이다.

## L9 적용 가능 모드

- **`tool`** — 주 적용처. 지표 카드·표·대시보드가 여기다
- **`consumer`** — 적용된다. 단 *"One live chart per screen"* 은 소비자 앱의 요약 화면과 긴장한다
- **`marketing`** — 적용된다. `assets/sections/` 의 표 8종이 전부 랜딩 섹션이다
- **`graphic`** — **적용하지 않는다.** 숨은 표·키보드 읽기는 **돌아가는 코드**를 전제한다.
  포스터·편집물에는 그 층이 없다
- 유형(`kinds.md`)으로는 `dashboard` · `landing` 이 주 서식지. `event` · `diegetic` 은 **미측정**

## 측정 한계

- **실행하지 않았다.** 브라우저로 띄워 본 것이 0건이다. 키보드 읽기·숨은 표가 실제로 동작하는지 **미측정** —
  `component.html:13` 의 `role="img" tabindex="0" aria-label` 과 `component.js:83~85` 의 `ArrowRight`·`ArrowLeft`·`Home`·`End`,
  `component.html:21` 의 `<table class="cx-sr" data-table>` 을 **코드로 읽었을 뿐이다**
- **미측정** — `fx-stat` · `fx-progress` · `fx-tabs` 의 본문. 이름과 `a11y` 칸 유무만 쟀다
- **미측정** — `assets/sections/` 표 8종·숫자 섹션 22종의 **본문**. **파일 이름으로만 분류했다**
- **미측정** — `references/` 43개 중 이번에 읽은 것은 `diagrams.md` 하나다. W52 가 센 21개 신설분의 나머지 20개는
  여전히 **디렉터리로 센 것**이다
- **미측정** — `assets/components/` 20종의 실제 렌더. 우리 `slop-scan` 을 그 파일들에 돌리지 않았다
  (돌렸다면 `#101` 의 「우리만 가진 것」 재측정에 쓸 수 있었다 — 다음 라운드 몫으로 남긴다)
