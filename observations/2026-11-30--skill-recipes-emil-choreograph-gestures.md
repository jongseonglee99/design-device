# emilkowalski — **「같은 간격의 차례 등장이 잘못이다」. 우리 `M8` 은 개수를 세고 `M9` 는 이름을 본다**

## L0 메타
- 출처: `skill-recipes` / **emilkowalski/skills** (Vercel · Linear 출신) — 본문 첫 수집 둘:
  `skills/choreograph/SKILL.md` **15,666 B** `0a6802bb2fd5a399` ·
  `skills/gestures/SKILL.md` **9,469 B** `a5eed4d371a44e9e`
  (참고로 함께 받은 것: `skills/emil-design-eng/SKILL.md` — 이번 관측에서는 읽지 않았다)
- **바이트는 `source-fingerprint` 로 다시 쟀다.** 이 라운드의 탐색 스크립트가 `text().length`(문자 수)를
  쓴 탓에 첫 기록이 15,572·9,398 이었다 — 같은 파일의 **다른 단위**다. 아래 표와 델타는 **바이트**다
- **본 판: `cdc447ac` (main HEAD, 2026-11-29)** — 다시 받을 주소
  `https://raw.githubusercontent.com/emilkowalski/skills/cdc447ac/skills/choreograph/SKILL.md`
- 캡처일: 2026-11-30 (라운드 2026-W49 · 클라우드)
- 플랫폼: 웹 (문서) + React Native/Expo. Claude Code 플러그인 · `skills.sh`
- 시장: 서구권 영어. 제작사 **emilkowalski** (W49 관측 셋 중 3 — Leonxlnx · Nutlope 와 다르다)
- kind: **system** · verified: **false** (`#61 C` — 보강 증거)
- 수집 방법: `raw.githubusercontent.com` 직접 fetch. 실행하지 않았다. 재시도 0건
- **쿨다운**: 마지막 관측 2026-11-02 → 28일. 오늘 풀린다
- **W46 의 미수집을 채웠다**: W46 은 *"스킬 신설 `/choreograph`(11-04) · `/gestures`(11-08) — **본문 미수집**"*
  으로 남겼다. 그 둘이 이 관측의 대상이다

### ★ 「사라짐」이 아니라 「옮겨짐」이었다 [측정]
첫 시도에서 W48 이 쟀던 두 경로가 **404** 였다 — W48 기록은 `gestures/SKILL.md` 8,823 B ·
`choreograph/SKILL.md` 15,666 B (11-23, HTTP 200). 그리고 **README 의 스킬 목록에서도 두 이름이 사라졌다.**
「사라짐」으로 적지 않고 후보 경로 17곳을 쟀다:

| 경로 | 결과 |
|---|---|
| `gestures/SKILL.md` · `choreograph/SKILL.md` | 404 |
| **`skills/gestures/SKILL.md`** · **`skills/choreograph/SKILL.md`** | **200** (9,469 B · 15,666 B) |
| `skills/{animate,animate-expo,review-animations,improve-animations,find-animation-opportunities,remove-animations,emil-design-eng}/SKILL.md` | 전부 200 |
| `.claude-plugin/marketplace.json` · `plugin.json` | 200 (406 · 510 B) |

→ **원인과 날짜까지 쟀다**: 커밋 `cdc447ac` **2026-11-29** *"Package skills as a Claude Code plugin (#56)"*.
플러그인으로 묶으면서 전부 `skills/` 아래로 옮겼다. 하루 전 일이다.

**그리고 둘의 델타가 서로 다르다** [측정 · 바이트]:

| 파일 | W48 (11-23) | 지금 (11-30) | 델타 |
|---|---|---|---|
| `choreograph/SKILL.md` | 15,666 B | **15,666 B** | **0 — 내용은 그대로, 경로만 옮겼다** |
| `gestures/SKILL.md` | 8,823 B | **9,469 B** | **+646** |
| `README.md` | 5,859 B | 6,162 B | +303 |

`+646` 은 커밋 `3fea8f7b` **11-29** *"Recommend Base UI's Drawer for drawers and bottom sheets (#55)"* 다.
→ **「경로가 바뀐 것」과 「내용이 바뀐 것」은 다른 사건이고, 이번에 둘이 같은 커밋 날짜에 겹쳐 있었다.**

**→ 장치 결함: 우리 지문 기준선은 경로를 열쇠로 쓴다.** 저쪽이 폴더를 바꾸면 우리 기준선은
「사라짐」으로 읽는다. W48 이 `app-screens.md` 에서 **옳게** 의심했던 그 함정이고(그쪽은 진짜 삭제였다 — 이번에 확정),
이번에는 **실제로 이동이었다.** `#85 A` 의 지문 규칙에 **「옮겨짐」 판정이 없다**(상신 `#92`).

---

## L1 여백·리듬
미측정. 이 소스는 모션·제스처 전용이고 여백 측정이 없다.

## L2 타이포
미측정. 해당 없음 — 서체·크기 지시가 없다.

## L3 색
**미측정 · `drops: [L3]`.** 색 지시가 없다. 관계로 적을 것은 **투명도 하나** —
*"solid border 대신 semi-transparent shadow"*(agent 가 흔히 틀리는 것)인데 이는 W45 가 이미 센 것이고
**taste-skill 앱 화면 23장의 「그림자 없음」과 반대 방향**이다(그 충돌은 그대로 열려 있다).

## L5 모션 — **이 관측의 본체** [측정: 문서 본문 인용]

### ① **「같은 간격의 차례 등장은 금지」** — 개수가 아니라 **균일성**이 잘못이다
> *"**Uniform stagger is forbidden.** If every item has the same delay, distance, duration and
> easing, the group moves like a metronome. Uniform delays affect the group the way `linear` easing
> affects a single element. **Vary the timing by importance.**"*

- **업무 UI**: 항목 사이 **30~80ms**, 전체 **~300ms 이하**. 긴 목록은 **앞 몇 개만** 차례로 하고 나머지는
  마지막 것과 함께 도착한다 — *"Never let item 20 wait 20× the delay."*
- **소개 페이지·첫 방문**: **100~150ms** 간격에 **0.5~0.6s** 등장. *"It's seen once per visit, and the
  motion is part of the message."* → **모드별로 다른 예산**이다(`#40 C` 의 세 번째 증거)

### ② 한 부품은 **하나의 시간 가족**을 공유한다
*"If a drawer opens in 500ms and then resizes in 200ms, it reads as two different objects.
Bring both down to one duration."* 안쪽 움직임은 **더 가벼운** 곡선은 되지만 **같은 곡선 가족**이어야 한다
(`ease-out` 컨테이너 안의 `ease-in-out` 본문은 어긋나게 느껴진다). `MotionConfig` 또는 CSS 변수 하나로 한 번만 정한다.

### ③ 거리에 따라 지속시간을 **계산한다**
*"Scale the duration by distance … Derive the duration from the delta and clamp it
(`clamp(0.15s, Δheight / 500, 0.27s)`)."*
→ **높이 애니메이션을 처방한다.** 같은 소스군의 hallmark 는 `height` 애니메이션을 **면제 불가 금지**(조항 2)로 둔다.
우리 `M5h`(`#83 A`)는 **⚠️** 다 → 세 입장이 각각이고 **우리가 가운데**다

### ④ 제스처는 두 단계로 **갈린다**
```
손가락이 내려가 있다 → 추적: 위치가 포인터와 1:1. 이징 없음 · 지속 없음 · 스프링 없음
손가락이 떨어졌다   → 놓임: 속도를 물려받은 스프링(또는 CSS 전이). 키프레임은 절대 아님
```
- 추적 중 스프링을 쓰면 *"dragging something through syrup"*
- **부모에 CSS 변수를 써서 자식을 움직이지 않는다** — 변수는 상속되어 모든 자손의 스타일을 재계산한다.
  *"This exact bug made Vaul's drag laggy past ~20 list items."* [실측 근거를 가진 주장]
- 끝에서 **고무줄**(`dragElastic ≈ 0.2`) · 닫기는 **거리 OR 속도**(거리 40~50% 또는 빠른 튕김)

### ⑤ ★ **튐은 「힘을 준 뒤」에만 옳다** — 우리와 taste-skill 둘 다와 충돌한다
> *"**Bounce belongs only at the end of a drag.** A drag applies force — like throwing a ball at a
> wall — so a slight bounce on release feels physical. **The same element closed by a button press
> gets zero bounce: no force was applied.** Keep bounce at 0.1–0.3, and remember bounce scales
> inversely with element size."*

같은 소스군의 taste-skill 은 *"Nothing blinks, bounces or overshoots."* 로 **전면 금지**다.
→ **W45 가 센 충돌(「오버슈트 19 선언 / 2 실행」)에 이제 기준이 붙었다**: 오버슈트의 옳고 그름은
**사용자가 힘을 주었는가의 함수**다. 우리가 이미 아는 꼴이다 — 4회차 `L5`·`N05`/`N06` 에서
명암 반전을 **맥락의 함수**로 확정한 그 모양이다.

### ⑥ 그 밖에 우리가 재지 않는 것
- **손가락이 내려가 있는 동안 전이를 끈다**(`[data-swiping]{transition:none}`)
- **누르는 자리 44×44px 이상** — 레이아웃을 키우지 않고 보이지 않는 `::before` 로 넓힌다
- **hover 를 `@media (hover:hover) and (pointer:fine)` 뒤에 둔다** — 터치는 유령 hover 를 낸다.
  우리 `measure-render` 는 hover 상태의 **대비**를 재지만 **그 hover 가 터치에서 새는지**는 보지 않는다
- **실제 휴대폰에서 본다**: *"Trackpad simulation lies about touch, and a 60Hz desktop monitor hides
  opacity-transition roughness that a 120Hz phone shows."* → 우리 측정은 전부 헤드리스 데스크톱이다
- **필수 출력 형식 3부**: ① 시간표 표(요소·역할·시작·지속·무엇이 움직이나·관계)
  ② **「무엇이 움직이지 않는가, 그리고 왜」** ③ 느낌 점검
  → ②가 우리 `validate-screen` 의 **「해당 없음」 이유 요구**와 같은 자리, ①이 `#84 A` 이벤트 시간표와 같다

## L6 구조
- **하한과 상한이 별개 도구**다(W45 기록 유지, 확장됨): `find-animation-opportunities`(어디에 넣을지) ·
  `remove-animations`(어디서 뺄지) · `improve-animations`(우선순위 붙은 계획) · `review-animations`(엄격 검수) ·
  `animate`(한 개 만들기) · `choreograph`(둘 이상의 **관계**) · `gestures`(손가락) · `animate-expo`(RN).
  **한 축을 8개 도구로 쪼갰다** — 우리 `/design` 의 단계 파일 분할(0.2.4)과 같은 동기다
- **스스로 「먼저 라이브러리를 쓸지 정하라」고 한다**: 바텀 시트·드로어는 **Base UI Drawer 를 기본**으로 하고,
  직접 만드는 것은 라이브러리가 못 덮는 것만. *"That is weeks of edge cases, not an afternoon."*
- **자기 스킬끼리의 모순을 고친 커밋이 있다**: `0f2e23b3` (11-13) *"Fix wrong APIs and cross-skill
  contradictions in the skills (#51)"* → 우리 레지스트리 note 가 적은 *"스킬끼리 정반대 규칙을 낸다"* 에 대해
  **제작사 본인이 같은 문제를 보고 고쳤다**

## L7 톤
*"Agents don't have great taste."* 스킬의 자기 설명이 **「전문성의 부산물」**이다 —
*"All the skills here are a side-effect of domain-expertise. AI doesn't replace such expertise, it
amplifies what you can get out of it."* 우리 `taste-anchor` · 톤 카드의 전제와 같다
(사용자 본인의 판단을 재서 쌓는다).

## L8 판단 — 트레이드오프

**신선함**: **높다.** 본문 첫 수집이고, 변경은 **하루 전**(11-29)이다. 그리고 우리가 **이미 배포한 검출기
둘을 정면으로 겨냥**한다 — 관측이 재료가 아니라 **결함 보고**가 됐다.

**포화**: 「스태거」 자체는 포화다(어디에나 있다). 포화가 아닌 것은 **「균일한 스태거가 잘못이다」** 라는
구별이고, 이쪽이 우리 `M8` 보다 한 칸 깊다. **선행 지표로 읽으면**: 6~12개월 안에
「스태거 쓰냐」가 아니라 「스태거가 균일하냐」가 흔한 검사가 된다.

**이식 최소단위**:
1. **`M8` 의 축을 개수 → 균일성으로** 바꾸는 것. 같은 `animation-delay` 등차 + **같은 지속·같은 곡선**
   이면 발화. 형제 검출기 `M6`·`M7` 이 이미 **「같은 값으로 3곳」** 이라는 균일 조건을 갖고 있다 —
   **M8 만 그 조건이 없다**
2. **`M9` 에 「끌기」 예외** — `[data-swiping]`·`drag`·`pointerdown` 과 같은 자리의 튐은 세지 않는다
3. **한 부품 한 시간 가족** — 같은 선택자 뿌리 안에서 지속시간이 2종 이상이면 ⚠️. 정적으로 잴 수 있다
4. **터치에서 새는 hover** — `@media (hover:hover)` 로 감싸지 않은 `:hover` 규칙 수

**트레이드오프 쌍**
- **균일성을 금지하는 것** — **얻은 것**: 메트로놈 느낌을 막으면서 **차례 등장 자체는 살린다.**
  우리 `#50 A` 가 *"개수로 막으면 이긴 쪽을 막는다"* 로 얻은 교훈과 **같은 방향**이다.
  **포기한 것**: 지키기가 어렵다 — 항목마다 값을 다르게 적어야 하므로 **손으로 쓴 CSS 가 길어지고**
  생성자가 「중요도」를 알아야 한다. 균일 스태거는 한 줄로 끝난다
- **놓인 뒤 스프링** — **얻은 것**: 같은 튕김이 매번 같게 끝나지 않는다(*"reads as fake"*).
  **포기한 것**: 지속시간이 **예측 불가**가 되어 **우리 같은 측정기가 끝 상태를 잡기 어렵다.**
  taste-skill 의 `shoot` 이 `liquid-hover` 의 끝 상태를 **6초 기다린다**고 적은 것이 같은 비용이다
- **라이브러리를 기본으로** — **얻은 것**: 몇 주치 경계 사례를 사지 않는다.
  **포기한 것**: 토큰·모션 값의 **단일 교체점**이 라이브러리 안으로 들어간다 — 우리 불변항 Ⅲ-2 와 긴장한다
- **8개 도구로 쪼개기** — **얻은 것**: 검수만 할 때 생성 지침을 읽지 않는다(우리 0.2.4 와 같은 이득).
  **포기한 것**: 도구끼리 **모순이 생긴다** — 실제로 그것을 고친 커밋이 있다(위 L6)

## L9 적용 가능 모드
- `tool` — **직접.** ①의 업무 UI 예산(30~80ms · ~300ms) · ②한 시간 가족 · ④제스처 두 단계 ·
  ⑤튐은 끌기 뒤에만. `M8`·`M9` 가 발화하는 모드가 바로 여기다
- `consumer` — **직접.** 제스처·시트·토스트가 전부 이 모드의 것
- `marketing` — **부분.** ①의 소개 페이지 예산(100~150ms · 0.5~0.6s)만. 제스처는 해당 없음
- `graphic` — **해당 없음.** 포스터에 움직임과 포인터가 없다

## 충돌 — 우리가 틀렸을 수 있는 지점 (전부 [측정] — 대조군을 만들어 돌렸다)

### ① `M8` 이 **목록이 아니라 규칙을 센다** — 한 목록이 걸린다
대조군 `uniform.html`(목록 **1개** · 항목 4개 · `:nth-child(1~4)` 에 `animation-delay`):
```
⚠️  [M8] 목록이 하나씩 차례로 나타나는 효과가 4곳에
```
항목 2개로 줄여도 *"2곳에"* 로 발화한다. 코드(`slop-scan.mjs:677`)는 선택자 문자열로 중복을 거르는데
`.row:nth-child(1)` 과 `(2)` 는 **다른 문자열**이라 항목마다 1 을 센다.
**검출기의 안내문이 스스로 「한 목록에만 쓴다」고 말하는데, 한 목록이 걸린다.**

### ② `M8` 은 **균일한 것과 중요도로 다르게 한 것을 구별하지 못한다**
대조군 `varied.html`(지속 .6/.5/.45/.4s · 지연 0/.08/.14/.18s — emil 이 **옳다고 하는 꼴**):
```
⚠️  [M8] 목록이 하나씩 차례로 나타나는 효과가 4곳에
```
**균일판과 같은 결과다.** 외부 실무자가 말하는 결함(균일성)은 우리 검출기에 **보이지 않는다.**

### ③ `M9` 가 **제대로 만든 끌어 닫는 시트**를 잡는다
대조군 `sheet.html`(`[data-swiping]{transition:none}` + 놓인 뒤 `cubic-bezier(.34,1.42,.64,1)` ·
줄이기 대응 있음 · 누르는 자리 44px):
```
⚠️  [M9] 일하는 부품이 통통 튀며 열린다   ← tool 모드
```
`M9` 의 `WORK` 목록에 `drawer`·`sheet` 가 들어 있고, 이름으로 판정한다.
**`#71 A` 가 이미 정한 원칙과 어긋난다** — 그 승인은 *"검사가 이름 대신 꼴을 본다"* 였고
계속 도는 움직임에만 적용됐다. `M9` 는 아직 이름 목록을 본다.
그리고 **가르는 사실은 외부 소스가 이름으로 알려 줬다**: 손가락이 힘을 주었는가.

### ④ `M8` 에 **음성 대조군이 없다**
`tests/run.mjs:806` 은 `M6`·`M7`·`M8`·`M9` 를 **한 줄로 함께 양성** 확인한다.
음성 대조군은 `M6` 에만 있다(*"한 곳에만 쓴 뿌연 등장은 지나간다"*).
**`M8`·`M7`·`M9` 는 「오탐하지 않는가」를 확인한 적이 없다** — `0.4.4` 가 가리개에서 겪은 것과 같은 모양이다.

## 측정 한계
- `emil-design-eng/SKILL.md`(28,163 B)와 나머지 6개 스킬 본문은 **받았지만 읽지 않았다**(다음 회차)
- 모션 **코드**(Motion/React 구현)를 돌려 보지 않았다 → ③의 「시럽」·「가짜」 같은 지각 주장은 **검증 불가**
- 위 대조군 셋은 **우리 검출기의 동작**을 잰 것이고, **저쪽 주장이 옳은지**를 잰 것이 아니다.
  「균일 스태거가 실제로 더 나쁘게 보이는가」는 **미측정** — 사용자 판정이 필요하다(취향 문항 후보)
