# NN/g 글(articles), 2026-W52 검증 소스 수집, 12-12 이후 1주치, 새 글 1건(목록 글), 영상 2건(요약만), 지난주 못 읽은 글 1건을 새 판으로 통독

## L0 메타
- 출처는 Nielsen Norman Group 글이다. https://www.nngroup.com/articles/ (색인), https://www.nngroup.com/feed/rss/ (게시 피드)
- **등록 소스와 같은 것이 아니다** (W44~W51 과 같다). `sources/registry.yaml` 의 `nngroup` 은 **YouTube 채널**(@NNgroup, 구술 자막, takes L8 L6 L9)이고,
  이번 표본은 **nngroup.com 의 글**이다. registry 에 글 소스 항목이 없다. **고치지 않았다**(이 라운드의 범위 밖).
- 수집일 2026-12-21 (월), 라운드 2026-W52, 로컬 자동 라운드(사람 없음)
- `kind: spoken` (글 전용 스키마가 없어 구술 스키마를 쓴다. 통독한 글 둘은 **방법 안내 글 하나와 인기 목록 하나**이고 새 실험 데이터가 없다)
- `verified: false`
- 표본은 **글 2건 통독 + 영상 2건 요약만**이다. 기준은 W51 이 다룬 12-11 게시분 이후 항목 전부(글, 용어집, 영상)와, W51 이 본문을 못 읽은 12-11 글 1건의 재수집이다.
  RSS 피드와 색인 1쪽에서 12-12 이후 항목 **3건**을 확인했다. 글 1(12-18), 영상 2(12-14, 12-17)다. 공지는 0건이다.
  **[측정]** 피드 `pubDate` 는 12-18 18:00 UTC 로 금요일이다. W51 의 "다음 게시는 12-18(금)" 이 맞았다. 다음 게시는 12-25(금)인데 연휴라 건너뛸 수 있다 **[추론]**.
- 방법은 다섯 단계다. W51 과 같다.
  1. RSS 피드와 `/articles/` 색인 1쪽을 **curl 로 직접** 받아(둘 다 HTTP 200) 날짜 붙은 항목을 기계로 뽑았다. 색인 1쪽의 최근 목록이 12-18 ~ 11-23 을 덮으므로 2쪽은 받지 않았다
  2. 두 목록을 대조했다. 새 글 1건은 양쪽에 다 있다. 영상 2건은 색인에만 있다(피드는 영상을 싣지 않는다, W46, W51 과 같다). **빠진 글 없음**
  3. 새 글 1건, 영상 2건, 재수집 글 1건의 페이지를 curl 로 받아(전부 HTTP 200) 텍스트로 바꿔 **전문 통독**했다. 그림은 캡션만 읽었다
  4. **게시일과 저자는 각 글 페이지 JSON-LD `datePublished`, `author` 로 확인**했다. 영상 페이지에는 JSON-LD 가 없어 페이지 본문의 날짜와 저자 줄로 확인했다
  5. 아래 따옴표 인용 **전수를 원문 텍스트에 문자열 일치로 대조**했다. 결과는 6절
- 표기. **[측정]** 은 원문 또는 이 레포에서 직접 확인한 것이다(NN/g 의 주장을 우리가 재현했다는 뜻이 아니다). **[추론]** 은 우리 규칙과의 대응과 적용 판단이다
- 직전 NN/g 접촉과의 겹침. 글 A 는 W51 글 E 와 **같은 주소**다(W51 은 옛 2023 판을 받았다, 아래). 글 B 의 목록 10줄 중 3줄은 이미 관측했다(W44 글 A, W44 글 B, W45 의 *Experience Design*). 나머지 7줄은 `observations/`, `harness/`, `signals/` 에서 0건이다.
  저자. Tanner Kohler 는 이 레포에 이미 5회째다(W51 포함). Tony Alicea 는 W47 에 나왔다. Rachel Krause 는 W51 영상 메모에 나왔다.

---

## 1. [측정] 표본, 글 목록

| # | 제목 | 게시일 (JSON-LD) | 저자 | 근거 종류 (글에 적힌 대로) | 공백 축 |
|---|---|---|---|---|---|
| A | *AI for UX: Getting Started with 6 Core Proficiencies*, https://www.nngroup.com/articles/ai-ux-getting-started/ | 2026-12-11 (`dateModified` 12-14) | Tanner Kohler | **방법 안내.** 새 데이터 없음. 도구 화면 예시 4개(Gemini, Copilot in Excel, VS Code 의 Claude Code, WisprFlow) | 장치 자신(에이전트, 맥락, 자동 검사) |
| B | *Top 10 UX Articles of 2026*, https://www.nngroup.com/articles/top-articles-2026/ | 2026-12-18 (`dateModified` 12-14, 게시보다 앞선다) | The Experts at NN/G | **인기 목록 10줄과 덤 5줄.** 게시 직후 인기 순이다. 디자인 진술 없음 | 없음 |

**글 A 재수집 결과 [측정].** 한 번만 다시 받았다(HTTP 200, 211,885 바이트). 이번에는 **새 판**이 왔다. JSON-LD `datePublished` 2026-12-11, `dateModified` 2026-12-14, 저자 Tanner Kohler 다. 본문에 여섯 능력이 다 있다.
W51 이 받은 2023 판(Kate Moran, Jakob Nielsen)과 다른 글이다. `dateModified` 가 W51 수집일(12-14)과 같은 날이라, W51 은 그날 고쳐지기 전의 캐시를 받은 것으로 보인다 **[추론]**. 그래서 W51-N11(피드 발췌만)은 이번에 본문으로 다시 다룬다(W52-N11).

뺀 것과 요약만 적은 것은 셋이다.

1. *UX Context Design* (영상, 2026-12-17, Tony Alicea, 6분, https://www.nngroup.com/videos/ux-context-design/). 페이지에 자막과 전문이 없다(`transcript` 0건). 요약은 메타 설명에서 잘려 있다: *"As AI tools produce more designs, research and design output must become context that guides AI. The video introduces UX context design and a proposed ux.md"*. **(메모. `#41 A` 루트 `DESIGN.md` 와 대상 레포 `docs/UI_GUIDE.md` 가 같은 자리의 파일이다. W47, W48 이 링크만 보고 받지 않은 `ux-context-design` 글의 영상판이다. 전문이 없어 근거로 세지 않는다.)**
2. *Segments, Cohorts, and Funnels: Looking Beyond Averaged Metrics* (영상, 2026-12-14, Rachel Krause, 7분, https://www.nngroup.com/videos/segments-cohorts-and-funnels/). 같은 이유. 요약도 잘려 있다: *"Headline metrics are averages that hide real differences between users. Combining segments, cohorts, and funnels gives a truer picture, as an e-commerce case"*. **(메모. G4 데이터 시각화에 가장 가까운 이번 주 항목이지만 차트나 표의 모양 이야기인지는 요약으로 알 수 없다.)**
3. 글 B 의 목록 줄마다 붙은 요약 15줄. 링크된 글을 받지 않았으므로 주장으로 세지 않는다. 다만 셋을 메모로 적는다(3-4 절).

**[측정] 공백 축 결과.**
- **G7 사용성 연구 0건.** 글 A 는 연구 작업을 예로 들 뿐 연구 방법을 다루지 않는다.
- **G4 데이터 시각화 0건.** 글 A, B 에서 `chart|visualiz|dashboard` 0건. 영상 하나가 지표를 다루지만 요약만 있다.
- **G5 워크툴 0건.**
- 움직임 어휘. `animat|motion` 은 두 글 모두 0건이다.
- AI 쪽 쏠림은 9주째다. 글 B 의 올해 인기 글 10줄이 **10줄 모두** 제목이나 요약에 AI 를 단다. **데이터 있는 글은 이번 4주 동안 0건이다.**

---

## 2. 분해, 주장별

글 A 의 주장만 분해한다. 글 B 는 목록이라 주장이 없다.

### W52-N1. [글 A] 맥락은 많을수록 좋은 것이 아니다, 상관없는 맥락도 결과를 바꾼다
- **[측정] 주장.** 맥락에는 모든 작업에 걸리는 것(답의 형식, 쓰지 말아야 할 말)과 특정 작업에만 걸리는 것이 있다. 상관없는 회의록 네 개를 더 주면 수천 단어가 늘고, 상관없는 맥락도 AI 가 무엇에 주의를 두는지와 답의 모양을 바꾼다.
- 원문. *"But not all context is always relevant"*
  *"However, more context is not always better."*
  *"Even irrelevant context influences what the AI pays attention to and shapes its responses."*
- 근거 종류는 처방이다. 이 글 안에 실험은 없다. 모드는 넷 다 해당한다(생성자에게 주는 맥락 이야기라 모드와 무관하다).
- **관계 [추론], 반대. 이번 주 가장 큰 충돌이다.**
  1. **[측정]** `steps/C-wireframe.md` 7항(2026-12-17)은 사용자 앱에서 "**셋 모두 취향 메모 전체를 받는다.**" 이다. 취향 메모(`system/tone-card.md`) 6번은 *"메뉴바가 간소화되어 가볍게 읽히고"* 로 시작하는 **작업 도구** 줄이다. 사용자 앱 생성자에게 그 줄은 이 글이 말하는 상관없는 맥락이다.
  2. 우리 기록 안에서 이미 양쪽이 다 나왔다. **[측정]** 같은 파일 89줄은 시안의 결이 같아진 원인 하나를 "**같은 지시문과 같은 취향 메모 열 줄**" 로 적었다(0.6.0). 이 글 둘째, 셋째 원문과 같은 방향의 진단이다. 그런데 113줄은 메모를 한 줄만 받은 시안이 투박해졌다고 메모 전체로 되돌렸다(0.7.1). 이 글의 처방은 둘 사이의 셋째 길이다. 전체도 한 줄도 아니고 **그 작업에 맞는 줄만**이다.
  3. **충돌을 약하게 하는 조건.** 이 글의 상관없는 맥락은 회의록 같은 큰 덩어리이고, 우리 취향 메모는 열 줄, 4,060 바이트다 **[측정]**. 수천 단어와는 크기가 다르다. 또 0.7.1 의 판단은 사용자 판정(셋 다 투박하다)에서 나왔고 이 글은 판정 기록이 없다. 그래서 반박이 아니라 **0.7.1 을 실측으로 가를 수 있는 다음 비교 하나**를 가리킨다.

### W52-N2. [글 A] 에이전트가 적어 둔 품질 기준을 지키는 것이 증명되면 덜 확인해도 된다
- **[측정] 주장.** 새 팀원처럼 처음에는 꼼꼼히 보고, 기준을 지키는 것이 쌓이면 덜 본다. 단 일은 여전히 내 것이다. 모든 일을 내가 확인해야 하면 내 시간이 에이전트가 낼 수 있는 양의 천장이 된다.
- 원문. *"As an agent proves it can meet your documented quality standards, you can check less of its work."*
  *"Just remember that the work is still yours."*
  *"If you must check all your agents’ work yourself, your time and attention become the ceiling on how much they can produce."*
- 근거 종류는 처방과 비유다.
- **관계 [추론], 반대(약)와 공백.**
  - **반대.** 우리 장치에는 **확인을 줄이는 사다리가 없다.** Stop 훅은 매 턴 영수증을 요구하고(`D-19`), 시안은 매 라운드 사용자가 보드에서 고른다(0.7.0). 무엇이 쌓이면 사람이 덜 봐도 되는지가 적혀 있지 않다.
  - **충돌을 약하게 하는 조건.** 이 글이 줄이라는 것은 **사람의 손 확인**이다. 우리 기계 검사는 사람 시간을 쓰지 않으므로 줄일 이유가 없다. 사람이 하는 확인은 취향 판정뿐이고, 같은 글이 판단이 필요한 일은 계속 보라고 한다(N4). 그리고 이 글의 기준으로도 아직 줄일 때가 아니다. **[측정]** 블라인드 기록은 6전 6패 뒤 3전 3승(0.4.1)이고, 그 뒤 12-17 웨딩 투두에서 사용자가 *"내가 직접하는것보다 디자인퀄리티가 너무 떨어져."* 라고 했다(`CLAUDE.md` 0.7.1).
  - **공백.** 줄일 때를 알려면 "적어 둔 기준을 지킨 기록" 이 있어야 한다. 우리 원장은 고른 안과 이유를 적지만 **장치 시안이 몇 번 연속으로 고른 안이 됐는가**를 세지 않는다.

### W52-N3. [글 A] 드문 일은 기준이 얼마나 정밀해야 하든 준비할 만한 값이 거의 없다
- **[측정] 주장.** 자동화할 일을 빈도와 정밀도 두 축에 놓는다. 자주 하고 대충 돼도 되는 일부터 맡긴다. 자주 하고 정밀해야 하는 일은 검토 단계를 넣으면 맡길 만하다. 드문 일은 준비 비용을 거의 정당화하지 못한다.
- 원문. *"However, low-frequency tasks rarely justify the setup effort — regardless of the precision required."*
  *"Start by automating high-frequency, low-precision work where “good enough” is acceptable and delivers real time savings"*
  *"Starting with an AI tool and looking for problems it can solve is working backward."*
- 근거 종류는 처방이다(빈도 정밀도 표, 수치 없음).
- **관계 [추론], 반대(약). 빈도를 재지 않아 판정 보류.**
  - 우리는 **이벤트 페이지**에 준비를 많이 쌓았다. **[측정]** `system/kinds.md` 의 event 유형, `system/tone-card-event.md`, `templates/EVENT-BUILD.md`, `templates/DIRECTIONS-event.md`(방향 21) 이다. 레포 기록에 남은 이벤트 산출물은 dogu 짝꿍미션 두 쪽(본 페이지, 사전 신청)이다. 이벤트가 이 사용자에게 드문 일인지는 **재지 않았다.**
  - 반대로 화면 설계와 검수는 여러 레포에서 매주 돈다. 이 글의 표로 보면 자주 하고 정밀해야 하는 쪽이고, 검토 단계(보드에서 고르기)를 넣은 우리 구조와 맞는다.
  - 셋째 원문(도구에서 출발해 문제를 찾는 것은 거꾸로다)은 우리 2순위(트렌드 수집)가 1순위에 쓸 재료를 만드는 일이라는 `CLAUDE.md` 의 위치와 같은 방향이다.

### W52-N4. [글 A] 기준이 분명한 일은 자동 검사로, 판단이 필요한 일은 사람이 계속 본다. 예로 든 것이 색 대비다
- 원문. *"Other tasks require less judgment and lend themselves to automated checks, such as verifying that design components meet color-contrast requirements."*
  *"For tasks where the process and quality standard are clearly defined, consider how the agent can check its own work, so you’re no longer the bottleneck."*
  *"Tasks that rely on judgment, such as synthesizing research findings, still need your oversight."*
- 근거 종류는 처방이다.
- **관계 [추론], 같은 방향. 이번 주 가장 가까운 진술이다.**
  - 첫째 원문의 예가 우리 `contrast-check` 와 불변항 I-1 그대로다. 둘째 원문은 `D-19`(재지 않은 편집으로 턴을 끝내지 못한다)와 `gate.mjs` 영수증의 일이다.
  - 셋으로 나누는 모양이 `#49 A` "생성은 자유롭게, 검증은 엄격하게" 와 같다. 기계는 기본(깨짐, 대비)만 막고, 취향은 사람이 고른다.

### W52-N5. [글 A] 검사가 실제로 오류를 잡는지 먼저 시험하고, 실수가 나오면 다음에 그것을 검사하게 지시를 고친다
- 원문. *"Test whether those checks reliably catch errors before reducing your manual review."*
  *"When the AI makes a mistake, refine your instructions so it checks for that mistake next time."*
- 근거 종류는 처방이다.
- **관계 [추론], 같은 방향.**
  - 첫째 원문은 `tests/` 의 양성 대조군 규칙과 같다. **[측정]** `CLAUDE.md` 0.4.4 항목: 가리개 하나가 양성 대조군을 끄고 있었고 `npm test` 만 그것을 잡았다. 한 번도 발화하지 않는 검사는 결함 없는 코드와 구별되지 않는다는 우리 기록(`D-20` 앞뒤)이 이 문장의 실례다.
  - 둘째 원문은 우리가 실수마다 검출기를 더해 온 방식(IA9, ㉤ 배치 무결성, 비텍스트 대비)과 같다. 다만 우리는 **지시를 고치는 것보다 검출기를 만드는 쪽**을 먼저 택했다(`D-23` 승인만 되고 검출기 없는 코드는 아무 일도 하지 않는다).

### W52-N6. [글 A] 스킬은 좁게, 절차와 품질 기준으로 나눠 쓰고, 말로 풀어 AI 에게 초안을 맡긴다
- 원문. *"Keep each skill narrow and share useful ones with your team."*
  *"To create a skill, dictate your process and let the AI draft it for you."*
  *"A quality standard: the criteria and priorities guiding work that vary each time"*
- 근거 종류는 처방이다.
- **관계 [추론], 같은 방향.**
  - 첫째 원문은 0.2.4 의 지도와 단계 파일 분리(36KB 에서 지도 7.7KB)와 같다. 단계에서 필요한 파일만 읽게 한 것이 N1 의 상관없는 맥락을 줄이는 일이기도 하다.
  - 글이 나눈 절차와 품질 기준은 우리 `steps/`(절차)와 `system/`(기준)의 구분과 같은 모양이다.
  - 둘째 원문은 톤 카드가 사용자의 말 그대로라는 원칙과 같은 방향이다. 사용자가 말하고 AI 가 적는다.

### W52-N7. [글 A] 에이전트에게는 필요한 권한만 주고, 실패하면 AI 가 못 한다고 결론 내리기 전에 권한부터 본다
- 원문. *"Give agents only the permissions they need to accomplish the task."*
  *"When an agent fails at a task, check whether it lacked the access or permissions it needed before concluding that AI can’t do it."*
- 근거 종류는 처방이다.
- **관계 [추론], 같은 방향.**
  - 첫째 원문은 `D-18`(설정 없는 레포에서 훅은 아무것도 쓰지 않는다)과 원장을 레포 밖에 두는 결정과 같은 방향이다.
  - 둘째 원문은 `harness/round-prompt.md` 0-C 의 W39 기록과 같은 모양이다. 수집이 막힌 원인을 "정책을 바꿔야 한다" 로 넘겨짚었는데 실제로는 허용 도메인 세 줄이었다.

### W52-N8. [글 A] 인용과 숫자는 원 자료에 대조하고, 주장마다 어디서 왔는지 짚게 한다
- 원문. *"Spot-check quotes and numbers against the transcripts or data they came from and ask the AI to point you to where each claim originated."*
  *"AI presents wrong information as confidently as correct information"*
- 근거 종류는 처방이다.
- **관계 [추론], 같은 방향.** 이 관측 형식의 인용 전수 문자열 대조(6절)와 `[측정]` `[추론]` 분리가 이 일이다. 글은 표본 대조(spot-check)를 말하고 우리는 전수를 한다. 이 관측 안에서는 우리 쪽이 더 엄격하다.

### W52-N9. [글 A] 계획은 높은 모델, 실행은 가벼운 모델에 맡길 수 있다
- 원문. *"you might let a higher-level model solve a complex problem and plan the work but delegate the execution to a lighter one."*
- 근거 종류는 처방이다.
- **관계 [추론], 공백.** **[측정]** `CLAUDE.md` 0.4.1 항목은 "같은 모델에 **역할만 바꿨다**" 이다. 생성자와 편집자가 같은 모델이다. 생성자를 다른 모델로 바꾸는 비교는 해 본 적이 없다. 2순위(균질성 끊기)로 보면 모델을 바꾸는 것도 결을 벌리는 한 방법일 수 있다 **[추론]**. 다만 이 글의 이유는 결이 아니라 비용이다.

### W52-N10. [글 A] 맡겨도 보내기 전에는 승인을 받게 할 수 있다
- 원문. *"Note that delegating work to an agent doesn’t mean giving it complete autonomy."*
  *"the facilitator could ask the agent to prepare the followup messages but require approval before sending them."*
- 근거 종류는 처방과 예시다.
- **관계 [추론], 같은 방향.** `scripts/approvals.mjs` 사람 승인 창구와, 라운드가 `system/invariants.md` 같은 규칙 파일을 사람 승인 없이 바꾸지 않는 규칙(`harness/round-prompt.md` 6절)과 같다. 이 수집도 관측 파일만 쓰고 커밋하지 않는다.

### W52-N11. [글 A] 하네스, 맥락 공학 같은 말 대신 쉬운 말로 (W51-N11 을 본문으로 확인)
- 원문. *"much of the advice about using them is full of terms like harnesses and context engineering"*
  *"explained in plain language and applied to everyday UX work"*
  *"tokens (the units AI providers use to measure and limit usage)"*
- 근거 종류는 글의 의도 진술과, 본문에서 실제로 쓴 방식이다.
- **관계 [추론], 같은 방향.** **[측정]** 본문은 전문 용어를 쓸 때 괄호로 바로 풀어 쓴다(셋째 원문, 그리고 *context window*, *common ground* 도 같다). `CLAUDE.md` 쉬운 말 규칙(2026-11-03, 장치 안의 말을 쓰면 풀어 쓴다)과 같은 방법이다. W51 은 피드 발췌만 보고 "약" 이라 했는데, 본문으로 같은 방향이 확인됐다.

---

## L8 판정

- **신선함 [측정].** 새 실험 데이터는 0건이다. 글 A 는 우리 장치가 하는 일(에이전트에 맥락 주기, 스킬, 자동 검사, 권한)을 UX 실무자에게 처음부터 설명하는 글이라, 새 지식보다는 **우리 구조와의 대조표**로 쓸모가 있다. 우리 쪽을 바로 겨누는 문장은 N1 의 *"Even irrelevant context influences what the AI pays attention to and shapes its responses."* 하나다.
- **포화 [추론].** N4~N8, N10 은 우리가 이미 가진 것과 같은 방향이다. 같은 방향 진술이 많은 것 자체가 확인 편향을 부를 수 있다(6절).
- **이식 최소단위 [추론].**
  1. 사용자 앱 생성자에게 주는 취향 메모에서 **그 모드에 상관없는 줄을 빼는 판본**을 세 조건 비교의 한 칸으로 시험한다. 예: `consumer` 에는 6번(작업 도구)을 뺀다. 0.6.0(메모 열 줄이 결을 같게 만든다)과 0.7.1(한 줄이면 투박하다) 사이를 실측으로 가르는 비교다(N1).
  2. 판정 원장에 **장치 시안이 고른 안이 된 연속 횟수**를 세는 줄. 사람 확인을 줄일 때를 알 근거가 된다. 지금은 줄이지 않는다(N2).
  3. 생성자 모델을 바꾼 비교 한 번. 비용이 아니라 결이 벌어지는지를 본다(N9).
- **트레이드오프 쌍.**
  1. 글 A, 상관있는 맥락만 준다. 얻은 것은 주의가 흩어지지 않는 생성이다. 포기한 것은 상관없어 보이는 줄이 우연히 주던 방향이다. 우리 0.7.1 은 반대쪽(메모 전체)을 골랐고, 근거는 사용자 판정 한 번이다.
  2. 글 A, 기준을 지키는 것이 쌓이면 덜 본다. 얻은 것은 사람 시간이다. 포기한 것은 기준에 적히지 않은 결함을 사람이 잡을 기회다. 우리 섀도 런에서 결함은 기준에 적힌 쪽(깨짐)보다 적히지 않은 쪽(취향)에서 나왔다.
  3. 글 A, 드문 일은 준비하지 않는다. 얻은 것은 준비 비용이다. 포기한 것은 드문 일의 질이다. 이벤트 페이지가 이 쌍의 어느 쪽인지는 빈도를 재야 안다.
  4. 글 A, 기준이 분명한 일은 기계에 맡긴다. 얻은 것은 사람이 병목에서 빠지는 것이다. 포기한 것은 기준 밖의 결함이다(같은 글이 판단이 필요한 일은 계속 보라고 해서 이 쌍을 스스로 막는다).
  5. 글 A, 실행은 가벼운 모델에. 얻은 것은 비용이다. 포기한 것은 복잡한 일에서의 질이다(글 자신이 적는다).

## L9 적용 가능 모드
- 글 A 의 N1, N9 는 `tool`, `consumer`, `marketing`, `graphic` 넷 다 해당한다. 생성자에게 주는 맥락과 모델 이야기라 산출물 모드와 무관하다. 다만 N1 의 실제 충돌은 `consumer` 의 `app-screen` 에서 나온다(취향 메모 전체를 받는 유일한 경우).
- N4, N5 는 `tool`, `consumer` 에 무게가 있다(기계 검사가 가장 많이 걸리는 모드). `marketing`, `graphic` 은 대비 검사 쪽으로만 닿는다.
- N3 은 `marketing` 의 `event` 유형에 한정된다.
- 글 B 는 어느 모드에도 진술이 없다.

---

## 3. 관계, 반대와 같은 방향과 공백

### 3-1. 반대, 우리가 틀렸을 수 있다 (먼저 적는다)

| 주장 | 우리 쪽 | 무엇이 부딪히나 |
|---|---|---|
| **N1** 맥락은 많을수록 좋은 것이 아니다, 상관없는 맥락도 결과를 바꾼다 (글 A) | `steps/C-wireframe.md` 7항 사용자 앱은 "셋 모두 취향 메모 전체", 메모 6번은 작업 도구 줄 | 사용자 앱 생성자가 상관없는 줄을 받는다. 우리 기록이 이미 양쪽(0.6.0, 0.7.1)을 오갔다. 크기가 작다는 것이 충돌을 약하게 한다 |
| **N2** 기준을 지키는 것이 증명되면 덜 확인한다 (글 A, 약) | Stop 훅 매 턴, 보드 매 라운드 | 줄이는 사다리가 없다. 다만 줄이라는 것은 사람 손 확인이고, 지금 기록으로는 이 글 기준으로도 줄일 때가 아니다 |
| **N3** 드문 일은 준비할 값이 거의 없다 (글 A, 약) | 이벤트 전용 유형, 취향 메모, 만드는 법, 방향 21 | 이벤트 빈도를 재지 않았다. 판정 보류 |

### 3-2. 같은 방향

| 주장 | 우리 규칙 |
|---|---|
| N4 기준이 분명한 일은 자동 검사, 예가 색 대비. 판단은 사람 | 불변항 I-1, `contrast-check`, `D-19` Stop 훅, `#49 A` |
| N5 검사가 오류를 잡는지 먼저 시험, 실수마다 검사를 더한다 | `tests/` 양성 대조군, 0.4.4 가리개, `D-23` |
| N6 스킬은 좁게, 절차와 기준을 나눈다, 말로 풀어 초안을 맡긴다 | 0.2.4 지도와 단계 파일, `steps/` 와 `system/`, 톤 카드 사용자 말 그대로 |
| N7 필요한 권한만, 실패하면 권한부터 본다 | `D-18`, 원장 레포 밖, 0-C W39 기록 |
| N8 인용과 숫자를 원 자료에 대조 | 이 관측의 인용 전수 대조, `[측정]` `[추론]` 분리 |
| N10 보내기 전 승인 | `approvals.mjs`, 라운드의 사람 승인 목록 |
| N11 쉬운 말, 용어는 괄호로 풀어 쓴다 | `CLAUDE.md` 쉬운 말 규칙 |
| N1 진단 쪽, 같은 맥락이 같은 결과를 낳는다 | 0.6.0 "같은 지시문과 같은 취향 메모 열 줄" 원인 진단 |

### 3-3. 공백, 우리 규칙에 없다

| 주장 | 비어 있는 것 |
|---|---|
| N1 | 모드에 맞춰 취향 메모의 줄을 고르는 단계 |
| N2 | 장치 시안이 고른 안이 된 기록을 세는 칸 |
| N3 | 산출물 유형별 빈도 기록 |
| N9 | 생성자 모델을 바꾼 비교 |

### 3-4. 기존 신호에 대한 영향과 메모

- **`local-vs-global-optimization` 에 닿는 진술은 없다** [측정, 이번 표본 전문 기준]. 가장 가까운 것은 영상 *Segments, Cohorts, and Funnels* 요약의 *"Headline metrics are averages that hide real differences between users."* 다. 그러나 이것은 **전체 평균이 부분의 차이를 가린다**는 말이고, 신호 명제(부분을 따로 최적화해도 전체 최적이 아니다)와 방향이 반대인 다른 주장이다 **[추론]**. 게다가 요약뿐이라 근거로 세지 않는다. 그래서 이 신호의 재관측은 이번에도 0건이다. 신호 파일의 다음 선(2027-02-08 무렵)은 바뀌지 않는다.
- `hangul-typesetting` 도 없다.
- 글 B 요약 중 메모 셋(링크된 글을 받지 않았다, 근거로 세지 않는다).
  1. *The Custodial Era of UX: Cleaning Up After AI* 요약 *"AI lets teams build faster than UX can evaluate."* 는 W51-N3(*"When production is cheaper than evaluation"*)과 같은 주장의 다른 글이다. 레포 0건이다.
  2. *Design Process Isn’t Dead, It’s Compressed* 요약 *"As AI speeds up design work, the argument to “throw out the process” misrepresents how experienced designers work."* 는 우리 A~G 단계를 줄이지 않고 나눈 방향과 닿는다. 레포 0건이다.
  3. 덤 목록(2025 글)의 *Neobrutalism: Definition and Best Practices* 와 *Liquid Glass Is Cracked, and Usability Suffers in iOS 26* 는 `templates/STYLES.md` 의 양식 이름 쪽 재료 후보다. 받지 않았다.

---

## 4. 기계로 환원 가능한 것, 검출기 후보 (만들지 않았다)

1. **N1. 생성자 지시문에 실린 취향 메모 줄과 모드의 대응.** 지시문을 만드는 단계가 모드를 알고 있으므로, `tool` 전용 줄(6번)이 `consumer` 지시문에 실렸는지는 기계로 센다. 줄을 빼는 것이 나은지는 사람 판정이다.
2. **N2. 회수(`collect-feedback.mjs`)가 생성 조건별로 고른 안이 된 횟수를 센다.** 원장에 `생성 조건` 칸이 이미 있으므로(0.6.0) 세는 것까지는 환원된다.
3. **N3. 산출물 유형별 건수.** 대상 레포 원장의 유형 칸을 세면 된다. 빈도의 기준선을 몇으로 둘지는 사람이 정한다.
4. 환원 불가로 표시. N2 의 "증명되었다" 의 문턱, N9 의 모델 비교 판정.

---

## 5. 승격 지위

- 이 관측의 주장은 **어느 것도 단독으로 승격되지 않는다.** 글 소스도 구술처럼 `verified: false` 이고, `promotion.spoken_track` 은 **서로 다른 채널 3출처와 기계 환원 가능**을 요구한다. 이번 표본은 **NN/g 한 채널, 한 저자의 글 하나**다.
- **채널 판정 [추론, 사람 확인 대기].** W44~W51 과 같이 NN/g 글과 NN/g YouTube 는 같은 채널로 센다.
- N4 는 장치의 기존 구조(기계가 기본, 사람이 취향)와 같은 방향의 외부 진술이다. 새 승격이 아니다.
- N1 은 승격 후보가 아니라 **우리 0.7.1 결정을 다시 볼 이유 하나**다. 근거가 처방 하나이고 실험이 없다.

---

## 6. 한계와 실패

- **근거 층.** 두 글 모두 방법 안내와 목록이다. 새 데이터는 0건이다.
- **[측정] 글 A 재수집 성공.** 한 번만 받았고 새 판(2026-12-11, Tanner Kohler)이 왔다. 옛 판이 오지 않았다.
- **영상 2건은 요약만.** 자막과 전문이 없고, 요약 자체가 메타 설명에서 문장 중간에 잘려 있다.
- **글 B 의 링크된 글 15개는 받지 않았다.** 목록 줄의 요약만 읽었다. 7개는 레포 0건이라 다음 라운드의 후보지만 기간 밖(올해 전체)이다.
- **G4, G5, G7 직접 재료 0건.**
- **글 B 의 `dateModified`(12-14)가 `datePublished`(12-18)보다 앞선다** [측정]. 예약 게시로 보인다 [추론]. 판단에 영향은 없다.
- **[측정] 인용 대조.** 이 파일의 기울임 따옴표 인용 **NN/g 원문 전수**를 스크립트로 원문 텍스트(curl HTML 을 텍스트로 바꾼 것, 영상 요약은 영상 페이지 메타 설명)에 문자열 일치로 대조했다. 결과는 아래 줄에 적는다.
  - NN/g 원문 인용: 34개 중 33개가 이번에 받은 원문과 일치 (공백만 정규화, 굽은 아포스트로피 `’` 와 굽은 따옴표 `“ ”` 는 원문 그대로 옮겼다). 남은 1개(3-4 절의 *"When production is cheaper than evaluation"*)는 W51 글 C 의 인용을 다시 옮긴 것이라 이번에 받지 않았다. W51 관측의 문자열과는 일치한다
  - 레포 문장을 옮긴 굵은 글씨 인용(`steps/C-wireframe.md`, `CLAUDE.md`)과 사용자 말 기울임 인용(`system/tone-card.md`, `CLAUDE.md`): 5개 중 5개 일치 (굵게 표시만 정규화)
- **이해 상충.** 글 A 에 자기 강좌 광고가 있다. 글 A 는 Claude Code 화면을 예시 그림으로 쓴다. 이 관측을 쓴 것은 Claude 이고 장치도 Claude 위에서 돈다. 같은 방향 진술이 일곱이라 확인 편향을 경계한다. 그래서 반대 셋을 먼저 적었다.
- 실패한 요청 없음(HTTP 기준). 피드, 색인 1쪽, 글 2건, 영상 2건, curl 6요청 전부 HTTP 200.
