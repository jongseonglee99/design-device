# design-motion-principles — **서로 반대되는 세 관점을 맥락으로 가중한다** · 그리고 우리 「분포 검출」 주장의 범위가 좁아졌다

## L0 메타
- 출처: `skill-recipes` / **kylezantos/design-motion-principles** (`README.md` 7,265 B · `CHANGELOG.md` 7,805 B ·
  `skills/design-motion-principles/SKILL.md` 6,838 B · `references/anti-checklist.md` 12,417 B ·
  `references/audit-checklist.md` 5,148 B · `workflows/audit.md` 12,336 B · `references/creation-gotchas.md` 2,944 B)
- 캡처일: 2026-11-09 (라운드 2026-W46 · 클라우드)
- 플랫폼: 웹 (문서). Claude Code · Cursor · Windsurf 용 스킬 (`npx skills add`)
- 시장: 서구권. 영어권 개발자 대상. MIT
- kind: **system** · verified: **false** (`#61 C` — 이 소스에는 `verified` 를 주지 않는다. **보강 증거**다)
- 수집 방법: `raw.githubusercontent.com` 직접 fetch 7개. `api.github.com` **403**(세션 레포 범위 밖 — W45 와 같다) →
  **커밋 날짜로 델타를 말할 수 없다.** 대신 `CHANGELOG.md` 를 읽었다
- **제작사 독립**: Kyle Zantos — W45 의 Leonxlnx · Nutlope · emilkowalski 와 **다르다** (`single_source_exception` 계수용).
  단 이 스킬 자신이 **Emil Kowalski** 의 공개 작업을 3분의 1 출처로 쓴다(아래 ★) → **제작사 독립이 증거 독립이 아니다**
- 레지스트리 정책: `takes: [L1, L2, L5, L6, L7, L8]` · `drops: [L3]`
- **[측정] 이 레포는 5개월째 멈춰 있다** — `CHANGELOG` 최신 항목 **2.1.1 / 2026-05-30**. W45 가 API 로 센 「10-25 이후 커밋 0」 과 일치한다.
  `watch:` 대상 중 가장 오래 정지한 것이고, **그래서 이번 관측은 델타가 아니라 첫 통독**이다

---

## ★ 제작사 독립의 함정 — 먼저 적는다 [측정]

이 스킬은 자기 입으로 출처를 밝힌다:

> *"Distilled from the publicly published work of **Emil Kowalski**, **Jakub Krehel**, and **Jhey Tompkins**."*
> *"The skill is **not authored or endorsed** by the designers below."*

**W45 가 센 「제작사 셋이 다르다」(Leonxlnx · Nutlope · emilkowalski)에 이 레포를 더하면 넷이 되지만,
그중 둘이 같은 사람(Emil Kowalski)을 먹고 있다.** W45 관측은 emilkowalski/skills 를 **1출처**로 셌고,
이 레포는 그 사람의 공개 글·강의를 **1/3 렌즈**로 쓴다.

→ `single_source_exception.require_different_producer` 는 **레포 소유자**를 센다. 그것은
`spoken_track.require_different_channel` 이 이미 닫은 구멍과 **같은 모양**이다 —
*"기전의 독립은 출처의 독립이 아니다"*(승인 #19). 여기서는 **레포의 독립이 증거의 독립이 아니다.**
판정하지 않는다 — 규칙 변경이므로 상신한다.

---

## L1 여백·리듬
**미측정.** 이 레포에서 받는 것은 값이 아니라 **판정 문턱**이다(L6).
단 하나는 관계로 적을 수 있다 — 리포트 자신의 자세: *"the report's **no-entrance-animation** motion posture"*
(`output-format.md` 요지, `CHANGELOG` 2.1.1). **감사 보고서는 스스로 움직이지 않는다.**
우리 `build-review.mjs` 산출물과 결정 브리프가 같은 자리에 있다.

## L2 타이포
**미측정.** 모션 전용 소스다. `CHANGELOG` 2.1.1 이 리포트 금지 3종을 적는데 그중 하나가 타이포다 —
*"the absolute bans (no accent border-stripes, **no gradient text**, no pulsing demos)"*.
`no gradient text` 는 우리 `T2`(그라디언트 텍스트)와 **같은 금지**이고, 외부에서 **보고서 자신의 규칙**으로 왔다.

## L3 색
**미측정** — `drops: [L3]`. 값은 적지 않는다. 다만 **색을 쓰지 않는 결정**은 관계이므로 적는다:
> *"the cool slate-graphite OKLCH neutral palette (**severity is the only color signal**)"*

유채색을 **심각도 한 채널에만** 쓴다 = 우리 `decision-logic` 의 「채널은 0단계 또는 3단계 이상」 과 같은 형태의
**단일 채널 전유**다. 그리고 OKLCH 로 적혀 있다 — 우리 미결 항목(`#14 A` hex → `oklch()` 전환)의 외부 사례 하나.

## L4 깊이
**미측정.** 그림자 언급 없음. W45 의 그림자 충돌(taste-skill 「없음」 vs emil 「반투명 그림자」)에 **이 소스는 표를 던지지 않는다.**

## L5 모션 — 이 소스의 본령 [측정: 문서 본문]

### ① 하한이 **개수가 아니라 구조**로 와 있다 — `#66` 의 두 번째 외부 증거
> *"**Motion gap analysis** (Audit) — Searches for **conditional UI that should be animated but isn't**:
> conditional renders without `AnimatePresence`, dynamic styles without transitions, instant state swaps."*
> *"**No animation at all** — Instant state changes feel broken to modern users."* (General Motion Design Mistakes)

taste-skill 의 하한은 **세는 것**이었다(*"움직이는 것을 세고 8개 미만이면 실패"*). 이쪽 하한은 **자리를 찾는 것**이다 —
조건부 렌더에 퇴장이 없다 · 동적 스타일에 전환이 없다 · 상태가 순간 교체된다.
**둘은 같은 주장이 아니다.** 앞은 출력에 거는 개수 규칙(`#50 A` 가 실측으로 거절했다),
뒤는 **구조 결손 탐지**이고 개수를 세지 않으므로 `#50` 과 충돌하지 않는다.

→ `#66`(모션 하한을 어디에 두나)은 `MOTION-CARD` 로 해소됐는데, **카드에는 「움직여야 하는데 안 움직이는 자리」 절이 없다.**
현행 7절은 전부 「무엇을 쓸 수 있나」 다. 상신 대상.

### ② 지속시간 — 숫자가 **관점에 귀속돼** 있다
> *"Animations over 300ms — UI animations should be under 300ms; **180ms feels more responsive than 400ms**"* (Emil 렌즈)
> *"Note: Duration is **designer-dependent**. Emil prefers under 300ms for productivity tools. Jakub and Jhey may use longer."*

우리 `M4` 각주의 허용 범위(fade-in 200~400ms · slide-up 300~500ms · press scale ≤1.03/100ms)와 **대역이 겹치지만 소속이 다르다** —
우리는 연출 종류에 묶고, 이쪽은 **누구의 렌즈인가**에 묶는다. 그리고 숫자를 하나로 합치기를 **명시적으로 거부한다.**

### ③ 우리에게 없는 축 셋 [측정]
| 축 | 이 소스의 말 | 우리 상태 |
|---|---|---|
| **입력 양식** | *"Animating keyboard-initiated actions — Keyboard shortcuts should **NEVER** animate"* | **없다.** `kinds.md` 모션 관계 6줄에 입력 양식이 없다. `MOTION-CARD` §4 는 「입력하는 **동안**」 이고 이것은 「입력**으로 시작된**」 이다 |
| **반복 노출 감쇠** | *"Same tooltip behavior everywhere — First tooltip: delayed + animated. **Subsequent: instant**"* | **없다.** 우리 모션은 전부 무상태다 — 같은 요소가 두 번째로 나타날 때 줄어드는 규칙이 하나도 없다 |
| **사용 빈도** | *"If users trigger this 100s of times daily, remove the animation"* | **있다** — `MOTION-CARD` §1 「이 페이지는 몇 번 보나」. 독립 수렴 |

①②는 `r0~r3`(순간 단위)로 환원되지 않는다 — `r1` 은 「폼·모달·탭」 이라는 **요소 종류**로 나뉘는데,
이 둘은 같은 요소가 **어떻게 불렸는가**와 **몇 번째인가**로 나뉜다.

### ④ 커브·오리진 — 독립 수렴
*"Using default CSS easing — built-in `ease`/`ease-in-out` lack strength"* · *"Ignoring transform-origin — Dropdowns should expand from **their trigger**, not center"* ·
*"Same duration for all animations — **Smaller elements should animate faster**"* · *"Making enter and exit equally prominent — **exits should be subtler**"* ·
*"Using keyframes for interruptible animations — keyframes can't **retarget mid-flight**; use CSS transitions with state"*
= 우리 `kinds.md` 모션 관계 4줄(원점은 요소가 오는 곳 · 나감 ≤ 들어옴 ×0.67~0.87 · 지속시간은 거리·면적 · 끊을 수 있고)과 **같은 다섯.**
`M1`(단일 커브·듀레이션)도 *"Same animation everywhere — context should drive timing and easing"* 와 같다.

## L6 구조 — 절차의 구조 [측정]

### ① 모드가 **둘**이다 — create / audit, 라우터가 요청에서 판별하고 애매하면 **묻는다**
> *"The skill detects which mode you want from your request. **If it's ambiguous, it asks.**"*
> `STEP 0` 모드 판별 → `workflows/create.md` · `workflows/audit.md` (SKILL.md 는 라우터)

우리 `/design` 과 **같은 둘**(설계 / 검수)이고, 우리도 지도 + `steps/` 8개로 쪼갰다(0.2.4 — 36KB → 7.7KB).
이쪽은 같은 이유를 적는다 — *"SKILL.md reduced from 328 lines to ~204 via **progressive disclosure**"*(1.2.0).
**부르는 쪽 비용 때문에 쪼갠다**는 판단이 외부에서 독립으로 왔다.

### ② ★ AI 슬롭 모션 **7종에 숫자 문턱이 붙어 있다** — 우리 「분포 검출 12개 중 0개」 주장의 범위
> *"They're not always wrong in isolation — what makes them slop is **frequency and uniformity**.
> Finding one instance is normal polish; finding the same pattern slapped across the codebase is the tell.
> Each category includes a **flagging heuristic** so the audit isn't tripped by single intentional uses."*

| 범주 | 문턱 (원문) |
|---|---|
| Pulsing indicators | **any** — 예외는 *"a single brand element with explicit design rationale **stated in code comments or design docs**"* |
| Blur-everywhere entrances | **≥3** distinct components in the same view, 같은 `blur()` 값 |
| Hover-scale-on-everything | **≥3** distinct components, 같은 `scale(1.0X)`, 구분 맥락 없음 |
| Stagger-spam-on-every-list | **≥2** lists in the same view |
| Bouncy-springs-on-utility | **any** spring with `bounce > 0` on dropdown·menu·toggle·modal·settings |
| Uniform-fade-in | **≥4** distinct components, 동일 opacity·translateY·duration·easing (*"Three is acceptable polish baseline; four is uniformity slop"*) |
| Motion-on-mount-for-static | **any** on text-only·nav where motion's only purpose is the entrance |

**우리 2026-10-11 생태계 대조는 「분포 측정형 검출 — 12개 중 0개」 라고 적었고 그 절의 제목은 「전수 대조로 확인」 이다.**
이 레포는 **그 12개에 없었다**(파일 전체 grep: `kylezantos` 0건). 그리고 이 문턱들은 **2026-05-20**(v2.1.0)에 들어왔다 —
우리 대조보다 **5개월 앞이다.**

정확히 말하면 셋이다:
1. **주장 자체는 반증되지 않았다** — 12개 표본 안에서는 0개가 맞다
2. **「전수」 는 과장이다** — 표본은 지표로 고른 12개였고 생태계가 아니다. 13번째가 둘을 갖고 있었다
3. **그런데 종류가 다르다**(아래 ③) — 집행이 스크립트가 아니라 **모델 자가채점**이다. 그 칸의 인구는 여전히 둘일 수 있다

### ③ 집행 형태 — **스크립트가 없다** [측정]
`README` 의 「What's Included」 전체가 `.md` 11개 + `.html` 2개다. `.mjs`·`.js`·`package.json` **0개**.
→ 우리 2026-10-11 분류로 **「교리」**(모델 자가채점)이고 **「장치」**(종료코드 + hook)가 아니다.
문턱은 **모델이 읽고 적용하는 숫자**이지 기계가 센 숫자가 아니다.

**이것이 우리가 지킬 구분이다** — 「문턱이 쓰여 있다」 와 「문턱이 집행된다」 는 다른 사실이다(`#38 D`: 규칙의 강도 ≠ 기계의 확신도).
`D-23` 이 같은 것을 우리 안에서 닫았다 — *"승인만 되고 검출기 없는 코드는 아무 일도 하지 않는다."*

### ④ 「본 것을 보여 준다」 — 보고서가 **움직이는 데모를 옆에 둔다**
> *"a self-contained HTML file with **auto-looping CSS demos beside each Critical and Important finding**,
> so reviewers can **see** the recommended motion instead of mentally simulating it from code."*
> `--terminal` 은 **옵트인 폴백**(headless·CI 용)

우리 결정 브리프 규약(*"실제 사이트나 서비스처럼 디자인해서 예를 주면 피드백을 주는 방식이 가장 효율적"* — 사용자, 2026-10-30)과
`build-review.mjs` 의 존재 이유가 **같다.** 그리고 **기본값이 HTML, 텍스트가 폴백**이라는 방향까지 같다.
덤: 데모 카드마다 `prefers-reduced-motion` 가드와 접미사 이름 규약(*"so multiple findings don't collide on keyframe/class names"*)을 요구한다 —
우리 측정기(`taste-probe`)가 같은 충돌을 실제로 겪었다(W45 L-7: #61 칸과 #44 스위치가 같은 `data-st`).

## L7 톤·태도
**관점 셋이 서로를 반증하게 둔다.**
> *"The point isn't a single set of rules — it's the **productive tension between three lenses that genuinely disagree.**
> Emil would cut an animation Jhey would add."*
> 보고 문구를 *"[Designer] would say"* 에서 *"**Through [Designer]'s lens**"* 로 고쳤다(2.0.0) — *"it's a documented lens, not a quote from the person"*

우리 **크리틱 4축**(generic / craft / currency / fit)이 같은 구조다 — 서로 다른 루브릭을 보게 해 한 축이 다른 축을 못 덮게 한다.
다른 것은 **가중을 무엇에 거는가**다: 우리는 **산출물의 모드·유형**(tool/consumer/marketing/graphic × app-screen/dashboard/event/landing/diegetic),
이쪽은 **프로젝트 성격 → 사람 셋의 철학 비중**(primary / secondary / selective).

## L8 트레이드오프 [필수]

- **신선함**: 중간. 문서는 2026-05-30 이후 **5개월 정지**다. 문턱 숫자들은 「2026 AI 생성 모션의 지문」 이라 자칭하고 **우리 검출기 29종과 겹치지 않는 자리가 넷**이다
- **포화**: 높음 — 목록 자체가 **포화 목록**이다. 7종(pulse · blur · hover-scale · stagger · bouncy spring · uniform fade · mount) 전부
  「AI 가 만든 UI 에서 알아보게 되는 모션 지문」 으로 호명돼 있다. 우리 `anti-patterns.md` 의 M 계열 6종과 교집합은 **M1·M2·M3·M4** 쪽이고, **blur·hover-scale·stagger·bouncy-spring 은 우리에게 없다**
- **이식 최소단위**: **「문턱을 범주 바로 아래에 적는다」.** 범주 이름만 있는 금지는 단일 의도 사용을 걸러낼 수 없다 —
  각 범주가 *"Flag when you see"*(꼴) + *"Heuristic"*(수) + *"Fix lens"*(누가 고치나) **세 칸**을 갖는다.
  우리 레지스트리는 `#38 D` 로 「기계 상한」 열을 이미 만들었고, **빠진 칸은 「누가 고치나」**다
- **트레이드오프 쌍**:
  - **얻은 것**: 서로 반대되는 세 관점을 맥락으로 가중해 **한 철학을 전역 적용하는 것을 구조로 막았다**(*"instead of applying one philosophy everywhere"*)
  - **포기한 것**: **집행.** 문턱은 전부 산문이고 세는 기계가 없다 → 같은 코드를 두 번 감사하면 같은 답이 나온다는 보장이 없다.
    우리가 `products/` 에서 실측한 회귀 두 종(0.4.4 가리개 · #62 고아 면제)은 **기계가 있어야 발견되는 종류**다
  - **얻은 것**: 보고서가 권고 모션을 **돌아가는 데모로** 보인다 → 리뷰어가 코드를 머릿속으로 돌리지 않는다
  - **포기한 것**: 그 보고서를 **매번 모델이 조립한다**(`report-template.html` 을 읽어 맞춘다) → 서식 일관성이 모델 성능에 달린다.
    `CHANGELOG` 2.1.0 이 *"Agent Gotchas self-check … for HTML-report generation failure modes"* 를 추가한 것이 그 비용의 영수증이다
  - **얻은 것**: 1.2.0 이 `SKILL.md` 를 328 → 204 줄로 줄였다(progressive disclosure)
  - **포기한 것**: 모드 판별이 틀리면 엉뚱한 워크플로가 실린다 → 그래서 *"If it's ambiguous, it asks"* 를 넣어야 했다(비용: 왕복 1회)

## L9 적용 가능 모드

- **`tool`** — ③의 입력 양식·반복 노출 축이 가장 직접적이다(고빈도 조작 도구). Emil 렌즈가 우리 `tool` 모드와 거의 같은 자리에 있다
- **`consumer`** — 「반복 노출 감쇠」(첫 번째만 연출)가 온보딩·툴팁에 바로 쓰인다
- **`marketing`** — blur·stagger·uniform-fade 문턱 셋이 랜딩에서 가장 많이 걸린다(우리 `M2` 가 같은 자리)
- **`graphic`** — 적용 낮다. 정적 산출물에는 모션 축이 없다. 단 L3 의 「심각도가 유일한 색 신호」 는 포스터 색 전유 판단에 쓸 수 있다

유형 축(`kinds.md`)으로는 `app-screen`·`dashboard` 가 Emil 렌즈, `landing`·`event` 가 Jakub·Jhey 렌즈 쪽에 대응한다 — **[추론]**, 다음 라운드 재확인.
