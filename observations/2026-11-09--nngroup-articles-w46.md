# NN/g 글(articles) — 2026-W46 검증 소스 수집 · 11-02 이후 새 글 2건

## L0 메타
- 출처: Nielsen Norman Group 글 — https://www.nngroup.com/articles/ (색인) · https://www.nngroup.com/feed/rss/ (게시 피드)
- **소스 차이 — 등록 소스와 같은 것이 아니다** (W44·W45 와 같다). `sources/registry.yaml` 의 `nngroup` 은 **YouTube 채널**(@NNgroup, 구술 자막)이고,
  이번 표본은 **nngroup.com 의 글**이다. registry 에 글 소스 항목이 없다 — **고치지 않았다**(이 라운드의 범위 밖).
- 수집일 2026-11-09 (수집 시각 02:03 UTC, 월) · 라운드 2026-W46 · 로컬 자동 라운드(사람 없음)
- kind: **spoken** (글 전용 스키마가 없어 구술 스키마를 쓴다 — 이번 두 글은 측정이 아니라 정의·처방·개론 진술이다)
- verified: **false**
- 표본: **2건** · 게시일 **2026-11-06** 두 건 다. 기준은 「게시일 2026-11-02 이후 글 전부」(W45 는 10-30 글 2건까지 다뤘다).
  RSS 피드(20항목)와 색인 1쪽에서 11-02 이후 항목 **3건**을 확인했고, 그중 **영상 1건을 뺐다**(아래 §1). 용어집은 이번 기간에 없다. 남은 2건을 전부 채택했다.
  **[측정]** 두 글의 피드 `pubDate` 가 `Fri, 06 Nov 2026 18:00:00 +0000` 이다 — W45 가 적은 「금 17:00 UTC」 에서 한 시간 늦다.
  미국 서머타임이 11-01 에 끝났으니 현지 시각은 같다고 보인다 **[추론]**. 다음 게시는 11-13(금)으로 보인다 **[추론]**.
- 방법: ① RSS 피드와 `/articles/` 색인(1·2쪽)을 **curl 로 직접** 받아 날짜 붙은 항목을 기계로 뽑았다(요약 모델을 거치지 않았다).
  색인 1쪽이 11-06 ~ 10-16, 2쪽이 10-16 ~ 09-25 를 덮는다 — 11-02 이후 구간은 1쪽 안에 끝난다
  ② 두 목록을 대조 — 글 2건은 양쪽에 다 있고, 영상 1건은 색인에만 있다. **빠진 글 없음**
  ③ 글 원문 HTML 을 curl 로 받아(전부 HTTP 200) 텍스트로 바꿔 **전문 통독** ④ **게시일·저자는 각 페이지 JSON-LD `datePublished`·`author` 로 확인**
  ⑤ 글 B 는 **2012년 판을 대체한 글**이라 옛 판(`/usability-101-introduction-to-usability/jn/`)도 받아 **무엇이 바뀌었는지** 대조했다(주간 스캔은 diff 다)
  ⑥ 아래 따옴표 인용 **전수를 원문 텍스트에 문자열 일치로 대조**(공백만 정규화) + **WebFetch 로 두 글을 따로 열어 11문장을 교차 확인** — 결과는 §6
- 표기: **[측정]** = 원문 또는 이 레포에서 직접 확인한 것(NN/g 의 주장을 우리가 재현했다는 뜻이 아니다) · **[추론]** = 우리 규칙과의 대응·적용 판단
- 직전 NN/g 접촉과의 겹침 — `2026-11-02--nngroup-articles-w45.md` · `2026-10-30--nngroup-articles-w44.md` · `2026-10-30--field-findings-cross-check.md` §3: **겹치는 글 없음.**
  **저자가 겹친다** — 글 A 는 W44 글 C(*The New Siri's Biggest Strength…*)의 저자(Caleb Sponheim), 글 B 는 W45 글 B 와 W44 용어집의 저자(Raluca Budiu)다.

---

## 1. [측정] 표본 — 글 목록

| # | 제목 | 게시일 (JSON-LD) | 저자 | 근거 종류 (글에 적힌 대로) | 공백 축 |
|---|---|---|---|---|---|
| A | *Agent Harness: Definition* — https://www.nngroup.com/articles/agent-harness/ | 2026-11-06 (수정 같은 날 19:35 UTC) | Caleb Sponheim | **정의 글 + 처방 3개** — 가상 예시 1개(AI 일정 비서)를 끝까지 끌고 간다. **사용자 데이터·표본 없음** | AI 인터페이스 · 장치 자신 · G7(평가 방법) |
| B | *Usability 101: Introduction to Usability* — https://www.nngroup.com/articles/usability-101-introduction-to-usability/ | 2026-11-06 (수정 같은 날 22:03 UTC) | Raluca Budiu | **개론 · 개정판** — 글 스스로 *"This article replaces our original Usability 101, written by Jakob Nielsen in 2012 ."* 새 데이터 없음. 인용한 수치(재설계 75% · 5명 · 약 40명)는 NN/g 의 **예전 연구** | G7 · G5(간접) · AI |

색인에 글 A 옆으로 「Mingjin Zhang」 이 읽히는 것은 옆 칸 저자 목록의 마지막 이름이다 — JSON-LD 와 본문 바이라인은 둘 다 Caleb Sponheim 이다.

뺀 것 — *Complex vs. Complicated* (영상, 2026-11-02, Rachel Krause, https://www.nngroup.com/videos/complex-vs-complicated/). 이유 둘:
① 글이 아니라 **YouTube 임베드**(`utnOhRSXkyw`)이고 페이지에 자막·전문이 없다(`transcript` 0건) — 통독과 인용 대조를 할 수 없다
② 영상은 registry 의 `nngroup` YouTube 채널(구술 트랙)이 받는 경로가 따로 있다.
**(메모 — 이번 주 표본에서 G5 에 가장 직접 닿는 항목이 이 영상이다.)** 요약 한 줄이 *"Complexity isn't a design failure—complication is. Learn the difference between perceived and operational simplicity for expert users."* 이고
주제 태그가 `complex applications, expert users` 다. 구술 트랙 라운드의 후보로 남긴다.
영상 페이지가 붙인 관련 글 둘이 G4·G5 재료다 — *Supporting “Power Users” Isn’t Enough: 3 Complex-App User Types*(JSON-LD 게시 2025-06-27) ·
*Data Tables: Four Major User Tasks*(게시 2022-04-03 · 수정 2024-01-25). **둘 다 표본 기간 밖이라 받지 않았다** — 공백 축 소급 수집 후보다.

**[측정] 공백 축 결과** — **G4 데이터시각화 0건**(글 B 의 「10열 비교표」 는 예시 한 줄이다) · **G5 워크툴 간접 1건**(글 B — 매일 몇 시간 쓰는 도구는 효율이 먼저 · 고용주가 정한 도구) ·
AI 인터페이스 2건(A·B) · G7 2건(A 의 「과업 전체를 시험」 · B 전체). W44·W45 에 이어 **AI 쪽 쏠림이 3주째**이고, **데이터 있는 글은 3주 동안 W44 글 A·B 둘뿐**이다.

---

## 2. 분해 — 주장별

### W46-N1 · 같은 모델, 다른 하네스 → 다른 능력 — 글 A
- **[측정] 주장** — 같은 AI 모델 위의 두 일정 비서가 할 수 있는 일이 다르다. 능력은 모델을 둘러싼 소프트웨어(하네스)가 정한다.
- 원문 — *"Both rely on the same AI model, but their capabilities are quite different."* ·
  *"Their capabilities depend on the software that surrounds and supports the AI model, called the harness."* ·
  *"Knowing which AI model a product uses does not tell you whether its harness can support your particular task."*
- 근거 종류: 정의 + 가상 예시
- 모드: 해당 없음 — 작업 공정(장치 자신)에 대한 주장
- **관계 [추론] — 지지(거울).** 이 장치가 바로 Claude 를 둘러싼 하네스 층이다(플러그인 · hook · 스킬 · 단계 파일).
  **[측정]** `CLAUDE.md` 재대결 3 항목 — 블라인드 3전 3승 뒤 「같은 모델에 역할만 바꿨다」(굵게 표시만 뺐다). 6전 6패와 3전 3승 사이에 바뀐 것은 모델이 아니라 하네스(누가 생성하고 누가 편집하나)였다.

### W46-N2 · 지시는 따르지 않을 수 있고, 한계는 하네스가 강제한다 — 글 A
- **[측정] 주장** — 하네스는 실행에 엄격한 한계를 걸 수 있고, 행동 지시도 줄 수 있지만 모델이 지시를 늘 따르지는 않는다. 응답이 가드레일을 어기면 하네스가 다른 응답을 요구할 수 있다.
- 원문 — *"The harness can enforce hard limits on execution and give the model behavioral instructions about which responses to prefer, although the model may not always follow them."* ·
  *"The harness can also inspect the model’s response and request another if it breaks a guardrail."*
- 모드: 해당 없음 — 장치 자신
- **관계 [추론] — ★ 강한 지지. `D-19`(Stop hook)의 구조 그대로다.**
  - **[측정]** `CLAUDE.md` 생태계 전수 대조 — 10만★ 셋이 「전부 모델이 읽는 마크다운이고 hook 이 없다」(굵게 표시만 뺐다). 그 마크다운이 원문 첫 문장의 *behavioral instructions* 다.
  - `D-19` 의 Stop hook 은 원문 둘째 문장 — 응답(턴 종료)을 검사하고, 영수증이 없으면 다시 하게 한다. 「`Stop` 은 **턴 종료**를 막으므로 *재지 않고 끝내는 것*은 실제로 막힌다」(`CLAUDE.md`).
  - 외부 근거로는 **NN/g 한 채널의 정의 글**이다. 우리 결정의 근거는 이미 레포 안 실측(9경로 직접 호출)이었고, 이 글은 **같은 구분(지시 vs 강제)을 제3자가 쓴 것**일 뿐이다.

### W46-N3 · 텍스트만 받은 모델은 배치가 전하는 관계를 놓친다 — 글 A
- **[측정] 주장** — 같은 PDF 를 한 제품은 추출 텍스트만, 다른 제품은 페이지 이미지까지 모델에 준다. 텍스트만 받은 모델은 배치가 전하는 관계를 놓칠 수 있다.
- 원문 — *"One product's agent harness might process the PDF and provide the model only the extracted text, while another might also convert the pages into images."* ·
  *"The model receiving only text may miss relationships conveyed by the layout, even though both products can access the same file."*
- 모드: 전 모드 (평가 입력에 대한 주장)
- **관계 [추론] — ★ 충돌. 교차 채점(`design-review.mjs`)이 「텍스트만 받는 쪽」 이다.**
  - **[측정]** `scripts/design-review.mjs` 75~82행 — 다른 모델에게 주는 산출물 본문은 대상 폴더의 `.html`·`.css` 를 `readFileSync` 로 읽어 이어 붙인 **소스 텍스트**다(`MAX_CHARS = 60_000` 에서 자른다). 이미지·스크린숏 입력은 없다.
    여기에 `slop-scan`·`contrast-check` 의 JSON 이 붙는다 — 둘 다 소스를 읽는 검사다.
  - 그 스크립트가 다른 모델에게 요구하는 것이 「Claude 자신은 볼 수 없는 것을 보는 것」 이고(`SYSTEM` 문자열), `craft` 축은 대비 · 위계 · 반응형 재배치를 묻는다 — **전부 배치가 전하는 관계**다.
    그런데 받는 입력은 Claude 가 이미 본 것과 같은 소스다.
  - **레포 안에 이 차이의 실측이 이미 있다** — 「`tests/fixtures/render-trap.html` 은 `slop-scan`·`contrast-check` 를 **둘 다 통과하고** 렌더에서 **1:1** 로 걸린다」(`CLAUDE.md` `#39 C`). 소스는 통과, 렌더는 실패.
  - 대응되는 쪽도 있다 — D 단계는 `--shots` 스크린숏을 **Read 로 한 장씩 연다**(`steps/D-gates.md` 26행). **기본 점검은 이미지를 보고, 교차 채점은 보지 않는다.**
  - W44-N1 은 첫 섀도 런에서 codex 4축이 사람이 지운 쪽을 높게 매긴 것을 「모드 붕괴」 기전으로 읽었다. 이 글은 **세 번째 후보 기전**(배치를 못 봤다)을 준다. 표본 1건이고 **어느 기전인지 이 관측은 가리지 못한다.**

### W46-N4 · 저장된 정보는 하네스가 넘겨줄 때만 쓸모 있다 — 글 A
- 원문 — *"Saved information is useful only if the harness passes it to the model."*
- 모드: 해당 없음 — 장치 자신
- **관계 [추론] — 지지(거울).** **[측정]** `CLAUDE.md` 0.5.1 항목 — 「「쉬운 말」 규칙이 플러그인에 없었다 — 메모리는 이 맥의 이 레포에만 있어서, 다른 맥은 물론 이 맥의 control_tower 세션도 몰랐다」(굵게 표시만 뺐다).
  사용자가 저장한 선호가 하네스(플러그인)에 실리기 전까지 다른 세션에 닿지 않았던 레포 안 사례다. 원문 예시(금요일 회의 피하기 선호를 넘기지 않아 사용자가 다시 말해야 한다)와 같은 모양이다.

### W46-N5 · 화면 옆에 동작을 명세한다 — 승인 대화상자 · 취소하면 무엇이 멈추고 이미 한 일은 어떻게 되나 — 글 A
- **[측정] 주장** — 인터페이스에 있는 조작이 시스템에서 어떻게 수행되는지 명세하라. 승인이 필요한 조작과 그 강제 방식을 엔지니어와 일찍 정하라. 취소할 수 있다면 무엇이 멈추고 이미 끝난 동작은 어떻게 되는지 정하라.
- 원문 — *"Specify how the system carries out the actions available in the interface."* ·
  *"If a new connector exposes many read and write capabilities, work with engineers to set reasonable defaults and design the permission dialogs users will see."* ·
  *"If users can cancel a task, define what stops and what happens to actions already completed."* ·
  *"Work with engineering early to decide which actions require approval and how the system enforces that approval behind the confirmation dialog."*
- 모드: tool · consumer (AI 기능이 있는 화면)
- **관계 [추론]**
  - **지지** — `templates/SCREEN.template.md` §5 조작 표의 열이 「조작 · 결과 · 되돌리기 · 확인 요구」 이고, `validate-screen` 이 「되돌릴 수 없는 조작의 확인 요구」 를 검사한다(`CLAUDE.md` 화면 상세 문서 항목). 원문 넷째 문장과 같은 자리다.
    둘째 문장의 「합리적 기본값」 은 톤 카드 10 *"'자동'은 디폴트인거고 … 나중에 사람이 컨트롤하면 되는거잖아"* 와 같은 쪽이다(약).
  - **공백** — **[측정]** `templates/SCREEN.template.md` 에서 「취소 · 중단」 을 찾으면 **0건**이다(Grep). 조작 표는 한 번에 끝나는 조작을 전제한다 — **시간이 걸리는 조작(AI 생성 · 일괄 처리)을 도중에 멈추면 무엇이 남는가**를 적을 칸이 없다.
    대상 레포에 그런 조작이 있다는 것은 톤 카드 10 의 *"프롬포트 기능은 '보조'지 '메인'이 아님"* 이 control_tower 판정이라는 데서 알 수 있다.

### W46-N6 · 과업 전체를 시험한다 — 부분이 잘 되는 것은 전체를 증명하지 않는다 — 글 A
- **[측정] 주장** — AI 평가는 현실적 맥락 · 도구 · 권한으로 과업 전체를 시험하라. 초대장을 잘 쓰는 것은 일정 확인이나 승인 대기를 증명하지 않는다. 연결 해제 · 선호 변경 · 해가 없는 경우를 넣고, 결과와 함께 **사용자가 확인·수정에 쓴 노력**을 기록하라. 실패하면 어느 부분(인터페이스 · 하네스 · 모델)이 깨졌는지 가린다.
- 원문 — *"When running AI evals, test the entire task your AI experience supports, using realistic context, tools, and permissions."* ·
  *"For an AI scheduling assistant, whether an agent writes an invitation well does not prove that the system successfully checks availability or waits for approval."* ·
  *"Record each outcome, along with the effort users spend checking and correcting the results."* ·
  *"When something fails, work with engineering to determine which part of the system broke: the interface, the harness, or the core AI model."*
- 모드: 전 모드 (평가 방법)
- **관계 [추론]**
  - **지지 — `signals/local-vs-global-optimization.md` 명제**(*「부분이 전부 잘 만들어졌는데 합치면 무너지는 종류의 실패」*)와 같은 모양이다. 원문 둘째 문장이 그 명제의 평가판이다.
    **같은 NN/g 채널이라 출처 5 · 채널 4 그대로.** 가상 예시라 신호 머리말의 「검출 사례 0건」 도 그대로다. 재관측으로 셀지는 §5 에 적었다.
  - **공백** — 우리 `evals/` 의 판정 단위는 **정지 아트보드에 대한 판정자 선호**이고, D 게이트는 화면 하나씩 잰다. 과업 전체를 돌리는 시험 · **확인·수정 노력의 기록**은 없다. W45-N2 의 3번과 같은 빈자리를 다른 글이 다시 짚었다.

### W46-N7 · 같은 과업·같은 입력으로 비교하되, 출력 차이만으로는 원인을 모른다 — 글 A
- 원문 — *"Compare products using the same tasks and inputs."* ·
  *"Differences in output are a reason to investigate the system; they do not, by themselves, identify the cause."*
- 모드: 전 모드 (평가 방법)
- **관계 [추론]**
  - **지지** — 섀도 런의 설계(같은 브리프 · 같은 레포 복제본 · 장치 켬/끔 · 맥락 없는 새 세션)가 첫 문장 그대로다.
  - **충돌(약)** — **[측정]** `CLAUDE.md` 는 첫 블라인드 패배 뒤 「장치가 진 원인: C-2 의 「같은 내용·구조 축 하나」(측정 타당성)가 생성을 평평하게 했다」 고 적었다. 출력 차이 + 판정자의 말에서 원인을 읽은 것이다.
    다만 그 뒤 생성 방식을 바꿔 재대결(`#49` → `#50`)을 했으니 **개입으로 원인을 시험한 셈**이다 — 둘째 문장의 「조사하라」 를 부분적으로 했다. 남는 한계는 레포당 1회(N13).

### W46-N8 · 사용성은 디자인만의 성질이 아니다 — 누구에게 · 어떤 과업에 · 어떤 조건에서 — 글 B
- **[측정] 주장** — 같은 인터페이스가 어떤 사용자·과업·맥락에서는 쉽고 다른 데서는 어렵다. 사용성 주장은 늘 상대적이다.
- 원문 — *"Usability is not a property of the design alone."* ·
  *"For example, a 10-column comparison table may work well on a large monitor but poorly on a mobile phone."* ·
  *"A usability claim is therefore always relative: usable for whom, for which task, and under what conditions?"*
- 모드: 전 모드
- **관계 [추론] — 지지.** `CLAUDE.md` 핵심 규약 「모드는 프로젝트 단위가 아니라 **산출물 단위**다」 · 안티패턴 모드별 가중치(같은 코드가 `tool` 에서 차단, `marketing` 에서 통과) · 2차 통독의 독립 2출처 「접근성=상황의 함수」.
  화면 폭으로는 `measure-render` 의 「모바일 폭 가정 → Electron `minWidth`」 정정(`CLAUDE.md` 첫 실사용 항목)이 둘째 문장의 반대 방향 사례다 — 데스크톱 도구를 휴대폰 폭으로 재서 오탐을 냈다.

### W46-N9 · 다섯 요소의 비중은 제품에 따라 다르다 — 매일 몇 시간 쓰는 도구는 효율이 먼저 — 글 B
- **[측정] 주장** — 사용성 5요소(학습 용이성 · 효율 · 기억 용이성 · 오류 · 만족)의 상대적 중요도는 제품에 달렸다. 1년에 한 번 쓰는 세금 신고 사이트는 학습 용이성, 건축가가 하루 몇 시간 쓰는 CAD 는 효율이 먼저다.
- 원문 — *"The relative importance of these components depends on the product."* ·
  *"For a CAD desktop application that an architect uses for hours a day, efficiency matters most, because the architect will learn the system once and then will use it thousands of times."*
- 모드: **tool** (G5)
- **관계 [추론] — G5 공백.**
  - **어긋나지는 않는다** — `system/invariants.md` Ⅱ-1 `tool` 의 우선순위가 「정보 밀도 > 학습 용이성 > 표현」 이고, 학습 용이성이 앞에 있지 않다는 점에서 같은 방향이다.
  - **그러나 「효율」(익힌 뒤 과업을 얼마나 빨리 하나)이 우리 우선순위에 없다.** 정보 밀도는 화면의 성질이고 효율은 **조작의 비용**(단계 수 · 반복 조작 · 단축키)이다.
    우리 `tool` 규칙과 검출기는 시각 쪽(밀도 · 위계 채널 · 대비 · 배치)을 재고, 조작 비용을 재는 것은 없다 — 화면 문서 §5 조작 표도 결과·되돌리기·확인만 묻는다.
  - **모션 축과의 접점(간접)** — 이번 주 클라우드 라운드가 상신한 `#75` 의 「입력 양식(단축키는 애니메이션하지 않는다)」 · 「반복 노출 감쇠(두 번째부터 즉시)」 는 **익숙한 사용자의 반복 조작**에 대한 처방이다.
    이 글의 「수천 번 쓴다 → 효율이 먼저」 가 그 처방들의 **사용성 이론 쪽 근거 틀**이다. 우리 `templates/MOTION-CARD.md` §1 도 이미 같은 축으로 시작한다 — 「매일 여러 번 보는 화면이면 움직임은 짧고 조용해야 지치지 않는다.」
    **단, 이 글은 움직임을 한 마디도 말하지 않는다**(§6 — `animat·motion·keyboard·shortcut` 0건). 모션 근거로 세면 안 된다.

### W46-N10 · 떠날 수 없는 사용자 — 고용주가 정한 도구에서도 나쁜 사용성은 비용이다 — 글 B
- 원문 — *"When people cannot leave — for example, because they must use a government service or a product mandated by their employer — poor usability still has consequences."* ·
  *"Users end up spending more time on tasks, making more errors, and needing more training and support."* ·
  *"Usability matters for internal tools and AI products as much as for traditional websites and apps."*
- 모드: tool (G5)
- **관계 [추론] — 지지(G5).** 우리 1순위 대상 셋(control_tower · Seemilar 워크툴 · dogu 워크툴)이 이 범주다. 「매일 반복해서 쓴다」(`invariants.md` Ⅱ 모드 표 `tool` 행)와 맞는다.
  **[측정] 2012년 판과의 차이** — 옛 판은 같은 자리를 인트라넷 생산성으로 썼다: *"For intranets , usability is a matter of employee productivity ."*(옛 판 원문 그대로 — 링크 앞뒤 공백 포함). 새 판은 정부 서비스 · 고용주 지정 제품으로 넓혔다.

### W46-N11 · 구현 전에 단순한 시제품으로 일찍 시험하고, 디자인이 바뀌는 동안 계속 시험한다 — 글 B
- **[측정] 주장** — 사용성 개선의 기본 방법은 대표 사용자에게 대표 과업을 시키고 관찰하는 것이다. 문제를 찾는 질적 시험은 5명이면 대개 충분하다. 구현 전 단순한 시제품으로 일찍 시작하고 디자인이 진화하는 동안 계속한다. 기본을 익히면 누구나 할 수 있다.
- 원문 — *"For qualitative usability testing, where the goal is to find and fix problems, testing with 5 users is often sufficient to identify many of the more important usability issues in a design."* ·
  *"Start testing early with a simple prototype, before the design is implemented, and continue testing as the design evolves."* ·
  *"The next test often reveals new usability issues."* ·
  *"Anyone can run a usability test, provided that they have learned the basics of facilitation and task writing; a poorly run test (with leading questions or a facilitator who helps participants) can produce misleading results."*
- 근거 종류: 개론 — NN/g 의 오래된 처방을 다시 쓴 것
- 모드: 전 모드
- **관계 [추론] — ★ 충돌 (W45-N2 의 반복, 이번에는 NN/g 의 기초 글에서).**
  1. `CLAUDE.md` 1순위 — 「`UI_GUIDE.md`와 **실제 와이어프레임**을 빌드 시작 전에 전부 확정한다」(굵게는 원문). 원문 둘째 문장이 시험을 가장 싸게 하라고 지목한 단계(**구현 전 시제품**)가 **우리가 기계 게이트 + 판정자 선택으로 확정하는 단계**다.
     그리고 원문은 「디자인이 바뀌는 동안 계속」 이라 하고, 우리는 「전부 확정」 이라 한다.
  2. 넷째 문장은 비용 쪽 반론을 약하게 만든다 — 시험에 연구실도 전문가도 필요 없다는 진술이다. 1인 개발자가 아트보드를 5명에게 보이는 것이 가능한 범위라는 뜻이 된다. **그 작업을 장치가 맡을지는 W45 §5 가 남긴 범위 질문 그대로다.**
  - **충돌을 약하게 하는 조건** — W45 와 같다. 판정자 = 쓰는 사람인 도구(control_tower)에서는 판정자의 시안 판정과 실사용 지적이 그 사람에 대한 시험에 가깝다.
  - **[측정] 2012년 판과의 차이** — 옛 판에 있던 두 문장이 새 판에 **없다**: *"Subtle usability problems always creep in during implementation."* · *"Don't defer user testing until you have a fully implemented design."*
    (새 판에서 `creep in during implementation` 0건.) 「구현 뒤 다시 시험」 단계 목록이 빠지고, 대신 AI 로 실서비스 데이터를 모아 다음 재설계에 쓰는 가능성이 들어왔다.
    옛 판의 첫 문장은 우리 PRD 목적 2(빌드 중 변형 측정)의 근거와 같은 쪽이었다 — **새 판은 그 진술을 더 이상 하지 않는다.** 철회인지 축약인지는 글이 밝히지 않는다.

### W46-N12 · AI 평가 방법의 신뢰성은 열린 질문이다 — 합성 사용자는 실제 사용자를 대신하지 못한다 — 글 B
- 원문 — *"The reliability of these methods is still a very open research question."* ·
  *"In particular, synthetic users and digital twins should not be treated as reliable substitutes for real users."*
- 모드: 전 모드 (평가 방법)
- **관계 [추론] — 지지.** 앞 문장이 가리키는 방법 목록에 「AI 로 인터페이스의 사용성 문제를 찾기」 가 들어 있다 — `design-review.mjs` 가 그 종류다. W44-N1·N4 의 조심(교차 채점은 검증 사례 1건 · 사람 판정과 불일치)과 같은 쪽이다.
  `evals/` 의 판정을 **사람(사용자 본인)의 블라인드 선택**으로 둔 것이 둘째 문장 쪽이다. W44 글 B(합성 응답 연구)와 같은 채널이다.

### W46-N13 · 같은 요청에도 출력이 달라 사용성이 상호작용마다 달라진다 — 평가 방법이 그 변동을 다뤄야 한다 — 글 B
- 원문 — *"Thus, even for the same user and the same task, usability could vary from one interaction to another."* ·
  *"Usability-evaluation methods need to adapt to account for this variability."*
- 모드: 전 모드
- **관계 [추론] — 지지(이미 적힌 한계).** W45-N10(*「비결정적 시스템은 반복 실행으로」*)과 같은 명제이고 **같은 저자**(Raluca Budiu)다 — 독립 출처가 아니다.
  **[측정]** `CLAUDE.md` 재대결 3 항목이 스스로 「한계: 레포당 1회 · dogu 근소」 라 적었다. 생성자(서브에이전트)가 비결정적이면 3승은 레포마다 한 번의 추첨이다.
  `#49` 의 「여러 안을 주고 확인하면서」 는 **생성 쪽에서** 그 변동을 받아들인 설계다 — 평가 쪽(같은 브리프 n회)은 아직 없다.

### W46-N14 · 에이전트가 쓸 수 있는 것과 사람이 쓸 수 있는 것은 다르다 — 저대비 글자 예시 — 글 B
- **[측정] 주장** — 사용성은 에이전트가 시스템을 다루는 능력과 구별해야 한다. 에이전트는 HTML 을 읽어 사람이 거의 못 보는 저대비 글자의 전화번호도 찾는다. 반대로 사람에게 좋은 사이트가 에이전트에게 어려울 수 있다.
- 원문 — *"Finally, usability should be distinguished from an AI agent’s ability to interact with a system."* ·
  *"An agent could work with a system (through an API or other means) even when humans find it unusable."* ·
  *"For example, an agent may find a customer-service phone number by reading a website’s HTML, even if the number appears in a low-contrast font that a human user can barely see."*
- 모드: 전 모드
- **관계 [추론]**
  - **지지(거울) — 우리 검사기들이 「HTML 을 읽는 에이전트」 다.** `slop-scan`·`contrast-check` 는 소스를 읽는다. 그래서 `#39 C` 가 렌더를 재게 했고(`measure-render`), D 단계 기본 점검이 스크린숏을 열게 했다. 위 render-trap 실측(N3)이 원문 셋째 문장의 우리 쪽 판본이다.
    불변항 Ⅰ-1(대비)이 **사람의 눈** 쪽 규칙이라는 것도 이 예시가 그대로 보여 준다.
  - **남는 자리** — N3 의 교차 채점(소스만 받는다). 그리고 W45-N7(에이전트가 쓰는 표면은 모드·유형 밖)의 연장이다 — 같은 저자의 세 번째 글이라 독립이 아니다.

### W46-N15 · 사람이 에이전트에게 맡기고, 이해하고, 끼어들어 제어를 되찾는 방식을 연구해야 한다 — 글 B
- 원문 — *"For example, designers will need to study how people delegate tasks to agents, how they understand what agents are doing, and how they intervene or regain control."*
- 모드: tool · consumer (AI 보조가 있는 화면)
- **관계 [추론] — 지지(모양).** 톤 카드 10 「AI 는 거들고, 손이 한다」 가 이 질문에 대한 **이 사용자의 답**이다. W45-N9 와 같은 질문 · 같은 저자 — **근거를 더하지 않는다.**

---

## 3. 관계 — 충돌 / 지지 / 공백

### 3-1. 충돌 — 우리가 틀렸을 수 있다 (먼저 적는다)

| 주장 | 우리 쪽 | 무엇이 부딪히나 |
|---|---|---|
| **N3** 텍스트만 받은 모델은 배치 관계를 놓친다 (+ N14) | `scripts/design-review.mjs` 75~82행 — 다른 모델에게 소스 텍스트만 준다 · 목적은 「Claude 자신은 볼 수 없는 것을 보는 것」 | **교차 채점이 Claude 와 같은 입력(소스)을 받는다.** 레포 안 render-trap 이 「소스 통과 · 렌더 1:1」 을 이미 실측했다. D 기본 점검은 이미지를 보는데 교차 채점은 보지 않는다 — **이번 주 가장 구체적이고 기계로 고칠 수 있는 충돌** |
| **N11** 구현 전 시제품으로 일찍 · 계속 시험 | 1순위 「빌드 시작 전에 전부 확정」 | W45-N2 의 반복. 이번에는 분석 글이 아니라 NN/g 의 **기초 개론**이다. 같은 채널이라 출처 수는 늘지 않는다 |
| **N7** 출력 차이만으로는 원인을 모른다 (약) | 첫 패배 뒤 원인 판정(C-2 축 하나 → 평평함) | 재대결로 개입 시험을 했으니 약하다. 남는 것은 레포당 1회 |

### 3-2. 지지

| 주장 | 우리 규칙 |
|---|---|
| N2 지시는 안 따를 수 있고 한계는 하네스가 강제 | **`D-19` Stop hook** · 생태계 대조(10만★ 셋은 hook 없는 마크다운) — 강한 지지, 단 정의 글 1편 |
| N1 같은 모델 · 다른 하네스 | 재대결 3 「같은 모델에 역할만 바꿨다」 |
| N4 넘겨줘야 쓸모 있다 | 0.5.1 「쉬운 말」 규칙이 메모리에만 있었다 (레포 안 사례) |
| N5 승인 대화상자를 화면과 함께 명세 | 화면 문서 §5 「확인 요구」 · `validate-screen` · 톤 카드 10 (기본값, 약) |
| N6 과업 전체를 시험 | **`local-vs-global-optimization` 명제** (같은 채널 · 출처 5 · 채널 4 그대로) |
| N8 사용성은 상대적 | 모드는 산출물 단위 · 모드별 가중치 · 「접근성=상황의 함수」 · Electron `minWidth` 정정 |
| N10 떠날 수 없는 사용자 · 내부 도구 | `tool` 모드 「매일 반복해서 쓴다」 (G5) |
| N12 AI 평가는 열린 질문 · 합성은 대체물 아님 | W44-N1·N4 · `evals/` 사람 블라인드 판정 |
| N13 출력 변동 → 사용성 변동 | 「한계: 레포당 1회」 · `#49` 여러 안 (같은 저자 W45-N10) |
| N14 에이전트의 HTML 읽기 ≠ 사람의 눈 | `#39 C` `measure-render` · D 기본 점검 · 불변항 Ⅰ-1 |
| N15 위임 · 제어 회복 연구 | 톤 카드 10 (같은 저자 W45-N9) |

`#49`(생성은 자유롭게, 검증은 엄격하게) · `#50`(장치는 편집자)과의 관계 — N2 의 구분(행동 지시 vs 강제 한계)으로 보면 `#50` 은 **생성자에게 주는 행동 지시를 톤 카드로 줄이고, 강제는 편집 단계의 기계 검사로 옮긴** 결정이다 [추론]. 두 글 어디에도 생성 단계 규칙에 대한 직접 진술은 없다.

### 3-3. 공백 — 우리 규칙에 없다

| 주장 | 비어 있는 것 |
|---|---|
| N9 (G5) | `tool` 우선순위에 **효율(조작 비용)** 이 없다 — 시각 성질(밀도)만 있다. 조작 단계 수 · 반복 조작 · 단축키를 적을 자리가 화면 문서에도 없다 |
| N5 | 화면 문서 조작 표에 **취소 · 중단 시 무엇이 남는가** 칸이 없다 (Grep 0건) |
| N6 | 평가에 **확인·수정 노력** 기록이 없다 · 과업 전체를 돌리는 시험이 없다 |
| N3 | 교차 채점의 **이미지 입력** |

### 3-4. `local-vs-global-optimization` — 재관측인가

- **지지하는 글이 있다** — N6(글 A)의 *"whether an agent writes an invitation well does not prove that the system successfully checks availability or waits for approval."* 는 명제(부분 성공 ≠ 전체 성공)의 평가판이다.
  부수로 N8(사용성은 맥락의 함수)은 같은 신호가 아니다 — 국소·전역이 아니라 상대성이다.
- **출처 수는 늘지 않는다** — NN/g 한 채널(`require_different_channel`). 출처 5 · 채널 4 그대로. 저자도 W44 글 C(Siri — 단계는 성공, 과업은 실패)와 같은 Caleb Sponheim 이다.
- **「검출 사례 0건」 도 그대로** — 가상 예시다. 이 장치의 E-2 전이 관찰이 무언가를 잡은 사례가 아니다.
- **재관측으로 셀지는 이 관측이 정하지 않는다 [측정 + 판단 보류].** 규칙 문장은 `harness/weekly-scan.md` §3 「승격 후 8주간 재관측 없음 | 가중치 0.5배 (반감기)」 이고 **채널 조건을 적지 않았다.**
  그런데 지금까지의 관행은 같은 채널 지지를 재관측으로 세지 않았다 — W44 「같은 NN/g 채널이라 출처 수는 늘지 않는다」 · W45 L-8 「NN/g N5·N8 이 지지하나 같은 채널」 · W46 반감기 표의 「마지막 재관측」 칸이 셋 다 **W41 승격**에 머물러 있다.
  관행대로면 이번 글도 세지 않고, **W49 감쇠는 그대로 다가온다.** 다른 채널(Figma · 노먼 · CX 쪽)의 재관측이 필요하다는 뜻이다. 판정은 라운드 문서·사람 몫이다.

### 3-5. 이번 주 상신된 모션 축(`#75`)에 닿는 NN/g 근거

- **직접 근거 0건** — 두 글에 움직임 · 키보드 · 단축키 · 제스처 중단 진술이 없다(§6 Grep).
- **간접 1건** — N9 의 「매일 쓰는 도구는 익힌 뒤의 효율이 먼저」 가 「단축키는 애니메이션하지 않는다」 · 「두 번째부터 즉시」 의 사용성 쪽 틀이다. 처방의 근거가 아니라 **왜 그런 처방이 나오는가**의 틀이다.
- 이번 주 빠진 영상 *Complex vs. Complicated*(전문가 사용자의 인지된 단순성 vs 작동상 단순성)가 이 축에 더 가까울 수 있다 — 자막이 없어 확인하지 못했다.

---

## 4. 기계로 환원 가능한 것 — 검출기 후보 (만들지 않았다)

1. **N3 → 교차 채점에 렌더 이미지 입력** — `design-review.mjs` 가 `measure-render --shots` 의 PNG 를 같이 넘기거나, 넘기지 못하면 리포트에 「소스만 봤다」 를 찍는다. 지금은 표시도 없다. `#39 C` 의 「미측정이라 말하고 통과」 와 같은 모양의 정직 표시다.
2. **N5 → 화면 문서 조작 표의 「중단」 행** — 시간이 걸리는 조작이 있는 화면이면 「중단하면 무엇이 남나」 를 적는다. 단 「시간이 걸리는 조작」 을 어휘로 고르면 `#34` 처럼 놓친다 — 조작 표에 「걸리는 시간: 즉시 / 기다림」 열을 두고, 기다림이면 중단 행을 요구하는 쪽이 정적으로 잰다.
3. **N9 → 화면 문서의 「자주 하는 조작」 칸** — `tool` 화면에서 하루에 가장 많이 하는 조작 1~3개와 그 단계 수. 「이유 없는 공란은 실패」 와 같은 모양이라 환원 가능. 단계 수 자체를 재는 것은 흐름을 돌려야 해서 정적 환원이 안 된다.
4. **N6·N13 → `evals/RESULTS.md` 의 반복 수 열 · 수정 노력 열** — W45 §4-3 과 같은 후보에 「판정자가 고친 횟수」 를 더한다.
5. 환원 불가로 표시 — N11(사람 시험은 사람이 한다 — 표시만 가능, W45 §4-1) · N15(연구 질문).

---

## 5. 승격 지위

- 이 관측의 주장은 **어느 것도 단독으로 승격되지 않는다.** 글 소스도 구술처럼 `verified: false` 이고, `promotion.spoken_track` 은 **서로 다른 채널 3출처 + 기계 환원 가능**을 요구한다. 이번 2건은 전부 **NN/g 한 채널**이다.
- **채널 판정 [추론, 사람 확인 대기]** — W44·W45 와 같이 NN/g 글과 NN/g YouTube 는 같은 채널로 센다. 저자 수준에서도 독립이 아니다(A = W44 글 C 저자, B = W45 글 B · W44 용어집 저자).
- 기존 신호에 대한 영향 — `local-vs-global-optimization`: N6 이 지지하나 **같은 채널 → 출처·채널 수 불변**, 재관측 계수는 §3-4(관행대로면 세지 않는다 → W49 감쇠 그대로). `hangul-typesetting`: 닿는 진술 없음.
- 승격 재료로 가장 가까운 것: **N3(교차 채점은 렌더를 봐야 한다)** — 레포 안 실측 1건(render-trap) + 기계 환원 가능(§4-1). 다만 이것은 신호보다 **도구 결함 후보**에 가깝다 — 상신 여부는 라운드 몫이다.
- **N11 은 승격 재료가 아니라 범위 질문이다** — W45 §5 와 같다(「장치가 최종 사용자 검증을 맡는가, 맡지 않는다고 적는가」).

---

## 6. 한계 · 실패

- **근거 층이 얇다** — 글 A 는 정의 + 가상 예시, 글 B 는 개론(예전 연구 수치 재인용)이다. 둘 다 새 사용자 데이터가 없다. 3주 연속 NN/g 글이 AI 쪽으로 쏠려 있다.
- **G4·G5 직접 재료 0건** — 이번 주 G5 에 가장 직접 닿는 것은 자막 없는 영상이었다. 관련 글 둘(2025-06 · 2022-04)은 기간 밖이라 받지 않았다. **새 글만 보는 방식으로는 이 공백이 채워지지 않는다** — 소급 수집은 라운드가 정할 일이다.
- **[측정] 움직임 어휘** — 원문 텍스트에서 `animat|motion|keyboard|shortcut|gesture` 를 찾으면 글 A **0건**, 글 B **1건**(*gestures* — 대면 시험이 필요한 경우의 예시, 움직임 설계와 무관).
- **[측정] 인용 대조** — 위 `*"…"*` 인용 중 **NN/g 원문 44개 단위**(글 A 19 — 그중 1개는 §3-4 에서 N6 문장을 조각으로 다시 쓴 것 · 글 B 21 · 영상 요약 1 · 2012년 판 3 · 관련 글 제목은 제외)를 원문 텍스트에 문자열 일치로 대조했다 — **44/44 일치** (스크립트 대조, 39개는 공백 정규화 없이도 일치).
  정규화는 공백만 — 원문 HTML 의 링크 태그를 벗기면 쉼표·마침표 앞에 공백이 생긴다(`evals ,` · `inputs .`). 그 공백을 지우고 대조한 것이 5개다. 단 글 B 의 머리 인용 1개와 2012년 판 1개는 **원문 그대로의 공백**으로 두었다(그렇게 표시했다).
  3개는 원문이 곧은 따옴표 `'` 다(*product's* · *isn't* · *Don't*). 나머지 아포스트로피는 원문대로 굽은 따옴표 `’`.
  **WebFetch 교차 확인** — 두 글을 WebFetch 로 따로 열어 11문장(글 A 5 · 글 B 6)을 찾게 했다 — **11/11 FOUND**, 저자·게시일도 JSON-LD 와 같다. WebFetch 는 요약 모델을 거치므로 1차 대조는 curl 원문의 문자열 일치다.
  레포 인용 — 톤 카드 10 의 `*"…"*` 2개와 「」 로 적은 `CLAUDE.md` · `scripts/design-review.mjs` · `system/invariants.md` · `templates/MOTION-CARD.md` · `harness/weekly-scan.md` · 신호 파일 문장은 해당 파일에서 문자열을 확인했다(`CLAUDE.md` 는 굵게 표시만 뺐다).
- 인용 확인은 원문 HTML → 텍스트 변환본에 대한 문자열 일치다. 그림 속 문구(글 A 의 실행 루프 그림 · 글 B 의 5요소 그림)는 읽지 않았다.
- **1차 출처를 읽지 않았다** — 글 B 가 인용한 2020 재설계 분석(75%)은 받지 않았다.
- **이해 상충** — 두 글 다 본문에 자기 강좌 광고 1개(A: *Designing AI Experiences* · B: 휴리스틱 강좌)와 끝에 강좌 목록이 있다. 그리고 이 장치는 Claude 위에서 돌고, 이 관측을 쓴 것도 Claude 다 — 글 A 의 「하네스」 는 지금 이 세션을 돌리는 것과 같은 종류의 소프트웨어다.
- 실패한 요청 없음 — 피드 · 색인 2쪽 · 글 2 · 영상 1 · 2012년 판 1 · 관련 글 2, curl 9요청 전부 HTTP 200 + WebFetch 2요청 성공.
