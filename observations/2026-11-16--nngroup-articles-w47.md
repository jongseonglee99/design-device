# NN/g 글(articles), 2026-W47 검증 소스 수집, 11-07 이후 새 글 1건

## L0 메타
- 출처는 Nielsen Norman Group 글이다. https://www.nngroup.com/articles/ (색인), https://www.nngroup.com/feed/rss/ (게시 피드)
- **등록 소스와 같은 것이 아니다** (W44, W45, W46 과 같다). `sources/registry.yaml` 의 `nngroup` 은 **YouTube 채널**(@NNgroup, 구술 자막)이고,
  이번 표본은 **nngroup.com 의 글**이다. registry 에 글 소스 항목이 없다. **고치지 않았다**(이 라운드의 범위 밖).
- 수집일 2026-11-16 (수집 시각 02:02~02:03 UTC, 월), 라운드 2026-W47, 로컬 자동 라운드(사람 없음)
- `kind: spoken` (글 전용 스키마가 없어 구술 스키마를 쓴다. 이번 글은 측정이 아니라 제안과 처방이다. 글 스스로 *"Research-in-the-loop is a proposition, and many questions remain open"* 이라 적었다)
- `verified: false`
- 표본은 **1건**, 게시일 **2026-11-13** 이다. 기준은 게시일 2026-11-07 이후 항목 전부(글, 용어집, 영상)다. W46 은 11-06 글 2건까지 다뤘다.
  RSS 피드(20항목)와 색인 1쪽에서 11-07 이후 항목 **4건**을 확인했고, 그중 **3건을 뺐다**(아래 1절. 재게시 글 1, 영상 2). 용어집은 이번 기간에 없다.
  **[측정]** 새 글의 피드 `pubDate` 는 `Fri, 13 Nov 2026 18:00:00 +0000` 이다. W46 이 적은 "다음 게시는 11-13(금)" 이 맞았고, 시각도 W46 과 같은 18:00 UTC 다. 다음 게시는 11-20(금)으로 보인다 **[추론]**.
- 방법은 다섯 단계다.
  1. RSS 피드와 `/articles/` 색인 1쪽을 **curl 로 직접** 받아 날짜 붙은 항목을 기계로 뽑았다(요약 모델을 거치지 않았다).
     색인 1쪽의 최근 목록이 11-13 ~ 10-26 을 덮는다. 11-07 이후 구간은 1쪽 안에 끝나므로 2쪽은 받지 않았다
  2. 두 목록을 대조했다. 글 2건(새 글 1, 재게시 1)은 양쪽에 다 있고, 영상 2건은 색인에만 있다(피드는 영상을 싣지 않는다. W46 과 같다). **빠진 글 없음**
  3. 글 원문 HTML 을 curl 로 받아(전부 HTTP 200) 텍스트로 바꿔 **전문 통독**했다. 그림 1장은 대체 텍스트와 캡션만 읽었다
  4. **게시일과 저자는 각 페이지 JSON-LD `datePublished`, `author` 로 확인**했다. 이 확인에서 피드 날짜와 JSON-LD 날짜가 다른 글 1건이 나왔다(1절 재게시)
  5. 아래 따옴표 인용 **전수를 원문 텍스트에 문자열 일치로 대조**하고(공백만 정규화), **WebFetch 로 글을 따로 열어 6문장을 교차 확인**했다. 결과는 6절
- 표기. **[측정]** 은 원문 또는 이 레포에서 직접 확인한 것이다(NN/g 의 주장을 우리가 재현했다는 뜻이 아니다). **[추론]** 은 우리 규칙과의 대응과 적용 판단이다
- 직전 NN/g 접촉과의 겹침. `2026-11-09--nngroup-articles-w46.md`, `2026-11-02--nngroup-articles-w45.md`, `2026-10-30--nngroup-articles-w44.md` 와 **겹치는 글 없음.**
  **저자는 처음이다** (Tony Alicea. `observations/` 와 `harness/` 에서 이 이름을 찾으면 0건). 다만 글이 W45 글 A(*The Role of UX in Agentic Software Factories*)와 NN/g 의 `ux-context-design` 글을 본문에서 링크한다. 같은 채널 안의 연속 글이다.

---

## 1. [측정] 표본, 글 목록

| # | 제목 | 게시일 (JSON-LD) | 저자 | 근거 종류 (글에 적힌 대로) | 공백 축 |
|---|---|---|---|---|---|
| A | *Research-In-The-Loop: How UXR Adapts to Development at AI Speed*, https://www.nngroup.com/articles/research-in-the-loop/ | 2026-11-13 (`dateModified` 같은 날 16:28 UTC. 게시 18:00 보다 앞이라 예약 게시로 보인다) | Tony Alicea | **제안 글, 가상 예시 1개(헬프데스크 부서 간 티켓 넘기기), 열린 질문 9개, 시작 방법 3단계**. 사용자 데이터와 표본 없음. 글 스스로 *"That answer is still being written, but new possibilities and revised versions of long-standing practices are already emerging and worth exploring."* | **G7 직접**, G4 간접, G5 간접, 장치 자신 |

뺀 것은 셋이다.

1. *Journey Mapping 101* (https://www.nngroup.com/articles/journey-mapping-101/, Sarah Gibbons). **재게시다.** 피드 `pubDate` 는 `Fri, 13 Nov 2026 18:00:00 +0000` 이고 색인 최근 목록에도 *November 13, 2026* 으로 나온다.
   그런데 JSON-LD `datePublished` 는 **2018-12-09**, `dateModified` 는 **2026-07-15** 이고, 본문 바이라인이 *"December 9, 2018 · Last reviewed Jul. 15, 2026"* 이다. 11-13 에 내용이 바뀐 흔적이 없다.
   W44 글 F(*Empathy Mapping*)는 JSON-LD 게시일 자체가 새 날짜(10-02)인 **개정판**이었다. 이번 것은 **게시일을 바꾸지 않고 피드에만 다시 올린 것**이라 다르다.
   **피드 날짜만 보면 새 글로 센다.** JSON-LD 확인이 없었으면 이 표본에 들어왔을 것이다. 내용은 여정 지도의 정의와 구성 요소 5개다. 공백 축에는 G7(연구 산출물) 간접으로만 닿는다. 소급 수집 후보로도 우선순위가 낮다.
2. *6 Tips for Better Tabs* (영상, 2026-11-10, Evan Sunwall, https://www.nngroup.com/videos/6-tips-for-better-tabs/). **YouTube 임베드**(`hPxrudx1iXg`)이고 페이지에 자막과 전문이 없다(`transcript` 0건). 통독과 인용 대조를 할 수 없다.
   요약 한 줄은 *"Six tips for designing better tab controls: selection indicators, visibility, content connection, tab count, labels, and discoverable advanced features."* 이다.
   **(메모. 이번 주 표본에서 화면 설계에 가장 직접 닿는 항목이 이 영상이다.)** 탭은 워크툴 화면의 흔한 부품이라 G5 와 메뉴, 정보 구조 축의 재료다. 같은 저자의 *Tabs Used Right* 영상(10-26)을 W45 가 같은 이유로 뺐다. 두 영상이 구술 트랙 라운드의 후보로 쌓였다.
3. *NN/G Membership: Access Every Self-Paced Course* (영상, 2026-11-11, 1분, `4-u02pND4X8`). 강좌 회원제 광고다. 디자인 진술이 없다.

**[측정] 공백 축 결과.**
- **G4 데이터 시각화 간접 1건.** 글 A 의 예시 속에 부서별로 묶은 작은 대시보드 처방과, 대시보드는 무엇이 일어났는지만 보여 준다는 진술이 있다. 차트와 표 설계 진술은 없다(`chart|visualiz` 0건).
- **G5 워크툴 간접 1건.** 가상 예시가 헬프데스크 제품이다. 공식 절차를 우회하는 비공식 소통이 데이터에 잡히지 않는다는 진술이 있다.
- **G7 직접 1건.** 글 전체가 연구와 평가를 개발 주기에 넣는 방법이다.
- 움직임 어휘(`animat|motion|keyboard|shortcut|gesture`)는 **0건**이다. 글 안에 `usability` 라는 단어도 **0건**이다.
- W44~W46 에 이어 **AI 쪽 쏠림이 4주째**이고, **데이터 있는 글은 4주 동안 W44 글 A, B 둘뿐**이다.

---

## 2. 분해, 주장별

### W47-N1. 생성이 싸지면 배움이 찍은 뒤로 옮겨 가고, 고르는 사람이 남는다 (사진 비유)
- **[측정] 주장.** 필름 시절에는 한 장씩 공들여 찍었고, 디지털은 여러 장 찍고 보고 고쳐서 다시 찍는다. 소프트웨어 개발도 같은 변화를 겪고 있다. 그래도 남길 사진을 아는 사람은 필요하다.
- 원문. *"Now you hold down the button, take dozens of frames, look at what you got, adjust, and shoot again."*
  *"But much of the learning happens after the shot, because each shot costs almost nothing."*
  *"Someone still has to know which picture is the one to keep."*
- 근거 종류는 비유다. 모드는 해당 없음(작업 공정).
- **관계 [추론], 지지(거울).** `#49`(생성은 자유롭게, 검증은 엄격하게)의 사용자 원칙 *"항상 베스트 시안을 한 번에 만들 수는 없다. 여러 안을 주고 확인하면서"* 와 같은 모양이다.
  마지막 원문은 `#50`(장치는 편집자)과 판정자의 자리다. **[측정]** `CLAUDE.md` 재대결 3 항목에 "같은 모델에 역할만 바꿨다" 가 있다(굵게 표시만 뺐다).
  **다른 점.** 글은 이 비유를 **출시**에 건다. 찍는 것이 출시이고, 보는 것이 실사용 데이터다. 우리는 같은 비유를 **빌드 전 시안 단계 안에서만** 쓴다. 출시 뒤에 결과를 보는 단계가 없다(N2).

### W47-N2. 빌드 전 긴 연구는 정당화하기 어려워졌다, 먼저 출시하고 나중에 묻는다
- **[측정] 주장.** 예전에는 출시 뒤 고치는 비용이 커서 형성 연구가 먼저였다. AI 코딩 에이전트가 출시 뒤 고치는 비용을 크게 줄였다. 하루 오후면 기능을 만드는데 빌드 전 긴 연구는 정당화하기 어렵고, 많은 팀이 먼저 출시한다. 그래도 나쁜 출시는 실제 사람에게 닿고, 틀린 것을 빨리 만드는 것도 실패다.
- 원문. *"So formative research went first."*
  *"AI coding agents have removed much of the cost of fixing a mistake after launch."*
  *"When a feature can be implemented in an afternoon, a long study before the build is harder to justify, and many teams now ship first and ask questions later."*
  *"Unlike a bad photo, a bad release reaches real people."*
  *"Building the wrong thing quickly is still a failure."*
- 근거 종류는 업계 관행 묘사와 저자 판단이다. 몇 팀이 그렇게 하는지 수치는 없다. 모드는 전 모드(작업 공정).
- **관계 [추론], 충돌. 이번 주 가장 큰 충돌이다. 배움을 어디에 두는가가 반대다.**
  1. **[측정]** `CLAUDE.md` 1순위는 "UI_GUIDE.md와 실제 와이어프레임을 빌드 시작 전에 전부 확정한다" 이다(굵게, 코드 표시만 뺐다). `docs/PRD.md` 2절 목적 1은 "빌드 전에 화면을 확정한다. 즉흥의 여지를 없앤다." 이다.
     우리 장치는 배움을 **전부 빌드 전**에 둔다. 글은 고치는 비용이 내려간 만큼 배움의 상당 부분을 **출시 뒤**로 옮기라고 한다.
  2. 출시 뒤 쪽에서 우리가 재는 것은 `docs/PRD.md` 2절 목적 2(빌드 중 변형)와 추천 원장이다. **[측정]** 둘 다 추천이 코드에 살아남았는지를 잰다. `templates/DESIGN-LEDGER.template.md` 의 칸은 판정자의 선택과 그 이유이고, 이 틀에서 `성공`, `지표`, `가설`, `계측` 을 찾으면 **각 0건**이다(Grep). 사람에게 효과가 있었는지를 재는 칸은 없다. W45-N3(최종 사용자의 행동 신호가 없다)의 빈자리와 같다.
  3. 그래서 충돌의 모양은 빌드 전 확정이 틀렸다는 것이 아니다. **빌드 전에는 사람에게 시험하지 않고(W45-N2, W46-N11), 출시 뒤에는 결과를 재지 않는다.** 글이 말하는 두 자리(되돌리기 어려운 결정 전의 증거 N11, 출시 뒤 계측 N4) 어느 쪽에도 사용자 근거가 없다.
  - **충돌을 약하게 하는 조건.** 우리 대상 레포 셋은 1인 개발자의 워크툴이고, control_tower 는 판정자가 곧 쓰는 사람이다. 출시와 실사용 데이터의 규모가 글의 가상 예시(여러 부서가 쓰는 헬프데스크)와 다르다. 실사용 지적 경로(`products/field-findings.md`)가 그 규모에서의 출시 뒤 배움이다.
  - 같은 채널 안의 긴장은 3-4절에 적었다.

### W47-N3. 출시는 무엇이 일어났는지 말하지만, 왜는 거의 말하지 않는다
- 원문. *"But a release tells you what happened. It rarely tells you why."*
  *"A team watching its dashboards can see that people abandoned a workflow. It can't see what they were trying to do or what confused them."*
- 모드는 tool, consumer.
- **관계 [추론]**
  - **G4 간접.** 대시보드의 한계를 말하는 진술이고, 대시보드를 어떻게 그리는가는 말하지 않는다.
  - **지지(거울).** `docs/PRD.md` 5절의 D-11 은 기계가 바뀐 사실까지만 알고 이유는 사람이 한 줄 쓴다는 결정이다. 원장 diff 가 무엇이 일어났는가이고, 사람의 한 줄이 왜다. 같은 분업이다.

### W47-N4. 연구 계측은 기능만큼 싸다, 요구 사항 옆에 연구 절을 평이한 말로 둔다
- **[측정] 주장.** 이탈 시 뜨는 설문, 이벤트 기록, 피드백 단추, 막히는 곳을 보이는 대시보드는 예전에 엔지니어 시간을 썼다. 이제 코딩 에이전트가 요구 사항 몇 줄로 기능과 함께 만든다. 팀과 에이전트가 함께 읽는 요구 사항에 연구 절을 넣는다.
- 원문. *"Now a coding agent can build those things alongside the feature itself, often from a few lines in the requirements."*
  *"Research instrumentation is as cheap to build as everything else."*
  *"One way to support this process is by adding a research section to the requirements a team and its coding agents build from."*
  *"It may be written in plain language in a file next to the rest of the spec, so people and agents can both read it."*
  *"Research sections live alongside the UX-context and the product requirements."*
- 모드는 전 모드(작업 공정).
- **관계 [추론]**
  - **지지(배선).** 우리 인계가 바로 이 장치다. `steps/G-handoff.md` 4번이 빌드 step 의 읽기 목록에 `UI_GUIDE.md` 와 화면 상세 문서 경로를 넣고, 5번이 AC 에 검사 명령을 넣는다. 같은 파일 끝에 "구속력은 문서가 아니라 배선에서 나온다." 가 있다.
    글의 마지막 원문으로 보면 우리 화면 문서와 UI_GUIDE 는 **UX 맥락(UX-context)** 칸이다.
  - **공백(내용).** 같은 배선에 **연구 절**이 없다. **[측정]** `templates/SCREEN.template.md` 의 절은 목적, 진입 경로, 상태, 위계, 조작, 금지, 반응형, 근거 여덟 개다. `성공`, `지표`, `가설`, `추적`, `계측`, `기록` 을 찾으면 **각 0건**이다. `신호` 1건은 8절 근거 표의 "신호 `<이름>`"(우리 `signals/` 파일)이라 무관하다(Grep).
    빌드 세션은 화면을 **어떻게 만들지**는 읽지만, 만든 뒤 **무엇으로 됐다고 볼지**는 읽지 않는다.

### W47-N5. 연구 절의 다섯 칸, 기대, 됐다는 신호, 문제 신호, 기록할 것, 사람에게 물을 때
- **[측정] 주장.** 가상 예시다. 여러 지원 부서가 쓰는 헬프데스크에 부서끼리 티켓을 바로 넘기는 기능을 넣는다. 연구 절에는 기대, 됐다는 신호, 문제 신호, 기록할 것, 사람에게 물을 때를 적는다. 앞 셋은 평가할 결과(사용자 결과와 사업 결과를 일부러 함께)이고, 뒤 둘은 조사의 실마리다.
- 원문. *"Letting departments pass tickets directly to each other will get tickets to the right team faster, with fewer handoffs."*
  *"More tickets sent back for review, or more tickets reopened by customers."*
  *"Show this in a small dashboard for the research team. Group it by department rather than by person. Its purpose is to help the researchers determine who to talk to."*
  *"When a department sends back an unusually high share of tickets, or tickets stall there, schedule contextual inquiry with people from that department."*
  *"Write one research section. A hypothesis, success and harm criteria, what to track, and when to talk to people."*
- 근거 종류는 가상 예시 1개다. 모드는 tool(예시가 워크툴이다).
- **관계 [추론]**
  - **G5 간접.** 예시가 여러 부서가 매일 쓰는 업무 도구다. 측정 대상은 넘김 횟수, 되돌려 보낸 비율, 처리 시간이다. `system/invariants.md` 2부 모드 표의 `tool` 행 "매일 반복해서 쓴다" 쪽 제품의 결과 지표다. W46-N9(익힌 뒤의 효율)이 말한 조작 비용을 **출시 뒤 데이터로** 재는 방법이기도 하다.
  - **G4 간접, 지지(약).** 대시보드 처방이 무엇을 정하려고 보는가(누구와 이야기할지)에서 묶는 단위(사람이 아니라 부서)를 정한다. `templates/SCREEN.template.md` 1절 "사용자가 이 화면에 와서 무엇을 끝내려 하는가." 와 같은 순서다. 예시 한 줄이라 차트 설계 근거로 세지 않는다.
  - **공백.** 우리 화면 문서와 원장에 이 다섯 칸이 없다(N4 의 Grep). 기계 환원 후보는 4절 1번.
  - **거울(장치 자신).** `docs/PRD.md` 4-2절 추천 원장의 `관계` 칸("측정의 전부")이 장치 수준의 기록할 것이다. 다만 재는 것이 **코드의 값**이지 사람의 결과가 아니다(N2 의 2번).

### W47-N6. 사양은 아직 평가 설계가 아니다, 원인, 비교군, 표본, 기간, 지표의 타당성
- **[측정] 주장.** 연구 절은 무엇을 잴지만 정하고, 관측된 변화가 그 기능 때문인지는 정하지 않는다(인력 변화나 계절 탓일 수 있다). 제대로 된 평가에는 비교군, 표본 크기, 관찰 기간이 필요하고, 지표가 의도한 결과를 정말 담는지도 따져야 한다.
- 원문. *"Importantly, this specification is not yet a complete evaluation design."*
  *"It identifies what to measure but it does not establish whether any observed changes in the measurements were caused by the new feature."*
  *"It may involve specifying a comparison group, a sample size, an observation period."*
  *"Researchers would also need to determine whether the metrics adequately capture the intended outcomes"*
- 모드는 전 모드(평가 방법).
- **관계 [추론]**
  - **충돌(약).** `docs/PRD.md` 5절 판정 표의 `변형` 행에 "변한 방향이 추천의 오류를 말한다" 가 있다. 관측된 변화(빌드가 값을 바꿨다)의 원인을 추천의 오류로 읽는다. 글의 둘째 원문이 바로 이 추론을 경계한다.
    **레포 안 반례가 이미 있다.** **[측정]** `CLAUDE.md` 의 control_tower 항목에 PRD 가 v1.0 에서 v2.0 으로 대체되어 "우리 파일럿 전체의 입력이 폐기된 문서다" 라고 적혀 있다. 화면이 무효가 된 원인은 추천의 오류가 아니라 **제품 전환**이었다.
    우리 쪽은 원인을 가르는 장치를 이미 셋 두었다. D-10 "애초에 구현 불가능했던 추천의 폐기는 빌드의 잘못이 아니라 장치의 결함이다." 와 D-11(이유는 사람이 한 줄), 그리고 `#34 C`(화면 문서의 PRD 버전을 대상 PRD 와 대조)다. **남은 것은 5절 표의 그 한 문장이다.** 셋을 거친 뒤에야 성립하는 문장인데 조건 없이 적혀 있다.
  - **지지.** 섀도 런은 비교군(같은 브리프, 장치 켬과 끔)을 둔다. 표본 크기는 레포당 1회라는 한계가 이미 적혀 있다(W45-N10, W46-N13. 저자는 다르지만 같은 채널).
  - **거울(지표의 타당성).** 6회차 취향 측정기의 중립색 색 온도 축은 자극이 보이지 않았는데 판정이 확신으로 기록됐다. **[측정]** `CLAUDE.md` 는 일관성 검정, 교차 문항, 지각 강도 셋 다 "자극이 보이는가" 를 묻지 않았다고 적었다. 넷째 원문(지표가 의도한 결과를 담는가)의 레포 안 판본이다. 그 뒤 `probe-lint` 검출기를 만든 것이 이 질문을 기계로 내린 사례다.

### W47-N7. 계측은 설정한 것만 본다, 독립된 발견을 대신하지 못한다
- **[측정] 주장.** 계측은 평가와 조사를 빠르게 하지만 독립된 발견을 대신하지 못한다. 정량은 출시가 담도록 설정한 것만 담는다. 신호만 따르는 팀은 계측한 것만 연구한다. 예시로, 지원 담당자들이 공식 이관 절차를 건너뛰고 아는 사람에게 직접 연락하면 그 일은 티켓 시스템 밖이라 데이터에 잡히지 않는다.
- 원문. *"Instrumentation can make evaluation and investigation more efficient, but it cannot replace independent discovery."*
  *"However, quant only covers what the release was set up to capture."*
  *"A team that follows only signals will study only what it instrumented."*
  *"For example, it could identify that support agents often bypass the official ticket-transfer process, relying instead on informal communication with people they know in other departments."*
  *"Because these interactions happen outside of the ticketing systems, they may not be reflected in the data."*
- 모드는 전 모드.
- **관계 [추론]**
  - **지지(거울). 우리 기계 게이트가 이 계측이다.** 검출기는 만든 것만 잰다. **[측정]** `CLAUDE.md` 에 "한 번도 발화하지 않는 검사는 결함 없는 코드베이스와 구별되지 않는다" 와 "승인만 되고 검출기 없는 코드는 아무 일도 하지 않는다" 가 있다(`D-23`. 원문의 줄바꿈은 공백으로 읽었다).
    그리고 6전 6패가 셋째 원문의 우리 쪽 사례다. 섀도 런 3전 3패 항목에 "기본은 장치 압도(깨짐 0 vs 8)인데 취향은 대조 3/3" 이 있다. 게이트가 계측한 것(기본)에서는 이겼고, 계측하지 않은 것(취향)에서 졌다. 그것을 본 것은 사용자의 블라인드 판정, 곧 **독립된 발견** 쪽이었다.
  - **G5 간접, 공백(약).** 시스템 밖의 우회 경로다. 우리 화면 문서의 진입 경로, 조작 표와 `system/criteria.md` R10(1인칭 시뮬레이션)은 전부 **화면 안**에서 출발한다. 사용자가 화면을 건너뛰고 다른 경로(메신저, 엑셀)로 일을 끝내는 경우를 적을 자리가 없다. 가상 예시라 근거가 약하다.

### W47-N8. 모든 출시를 재면 작고 잴 수 있는 개선으로 끌려가는가 (열린 질문)
- 원문. *"What is the impact of measuring every release? Does it pull teams toward small, measurable improvements at the expense of bigger questions?"*
- 근거 종류는 열린 질문이다. 글은 답하지 않는다. 모드는 전 모드.
- **관계 [추론], 지지. 이 레포의 실측이 이 질문에 그렇다는 쪽 사례를 두 건 갖고 있다.**
  1. **[측정]** `CLAUDE.md` `#45 A` 항목은 취향을 재려고 나눈 22개 축이 "작은 폰트 크기 조정" 이 됐다고 적었다. 그 결과 사용자가 *"텍스트나 색 수준에서 거의 같아 보이는 화면만 주구장창 골랐다."*
  2. **[측정]** 첫 블라인드 패배 뒤, 장치는 C-2 단계의 같은 내용, 구조 축 하나 규칙을 원인으로 적었다. 원문은 "(측정 타당성)가 생성을 평평하게 했다" 이고, 결론은 "측정과 생성은 목적이 다르다" 였다(`#48 B`).
  - 같은 방향의 결정이 하나 더 있다. `#50` 에서 강조 과잉 검출기를 만들지 않은 이유가 "개수로 막으면 이긴 쪽을 막는다" 였다.
  - `signals/local-vs-global-optimization.md` 의 `#745`(파레토, 소수 지표 과최적화는 정체를 낳는다)와 같은 명제다. **같은 NN/g 채널이라 출처와 채널 수는 늘지 않는다.**

### W47-N9. 시스템 수준 효과, 기능 하나로는 괜찮아도 다른 부분에 영향을 준다 (열린 질문)
- 원문. *"How do we monitor and evaluate system-level effects, where a feature may work okay by itself but affect other parts of the system"* (원문에 물음표가 없다. 그대로 옮겼다)
- 모드는 전 모드.
- **관계 [추론], 지지.** `signals/local-vs-global-optimization.md` 명제 "부분이 전부 잘 만들어졌는데 합치면 무너지는 종류의 실패" 와 같다. 질문의 형태이고 사례가 아니라서 신호 머리말의 "지금은 처방만 있고 검출 사례가 0건이다." 도 그대로다. 재관측으로 셀지는 3-5절.

### W47-N10. 연구자의 새 일, 에이전트가 구현할 요구 사항을 쓰고, 연구 방법을 에이전트 스킬로 묶고, 시킨 뒤 확인한다
- 원문. *"Writing research requirements that coding agents can implement"*
  *"Packaging research methods as agent skills, such as drafting research requirements from a feature's intent"*
  *"Directing coding agents: asking an agent to build something, then checking what it built"*
  *"An agent can build a survey in minutes. The researcher is accountable for asking the right questions."*
- 모드는 해당 없음(작업 공정).
- **관계 [추론]**
  - **지지(거울).** 이 장치가 **디자인 방법을 에이전트 스킬로 묶은 것**이다(플러그인, `skills/design-device/SKILL.md`, 단계 파일). 셋째 원문은 `#50` 의 분업(생성은 서브에이전트, 장치는 만든 것을 확인하는 편집자)과 `D-19` Stop hook(재지 않고 끝내지 못한다)이다.
    W45-N6(UX 스킬을 먼저 초안으로 쓰고 이름을 붙여라)과 같은 채널의 같은 방향이다. 근거를 더하지 않는다.
  - **빈자리.** 우리가 묶은 것은 디자인 방법이고 **연구 방법**은 없다. N4 의 공백과 같다.

### W47-N11. 되돌리기 어려운 결정은 커밋 전에 증거가 필요하다, 에이전트로 구현 전 상호작용 시제품을 만든다
- 원문. *"Some decisions are hard to reverse: pricing, promises to customers, how sensitive data is handled, a new mental model."*
  *"Those deserve evidence before the team commits."*
  *"Coding agents, for example, can quickly build interactive prototypes to assist with research prior to implementation."*
- 모드는 전 모드.
- **관계 [추론]**
  - **지지(부분).** 우리 아트보드(`prototypes/*.html`)가 구현 전 시제품이다. 목록의 새 멘탈 모델은 `#48` 개념 라운드(제품 본질을 서로 다르게 읽는 시안 셋)가 다루는 층이다. 글의 기준으로도 이런 결정은 빌드 전에 다룰 만하다. N2 의 충돌은 **모든** 결정에 걸리는 것이 아니다.
  - **차이.** 글의 증거는 연구(사람에게 보이고 관찰)이고, 우리 것은 판정자 1인의 선택이다. W45-N2, W46-N11 과 같은 빈자리다.
  - **우리에게 없는 축, 결정의 되돌리기 비용.** 1순위는 "전부 확정" 이라 모든 화면과 결정을 같은 무게로 확정한다. **[측정]** `templates/SCREEN.template.md` 5절의 `되돌리기` 칸은 **사용자 조작**을 되돌리는가이고, 원장의 `강도`(불변항, 신호, 제안)는 근거의 세기다. **설계 결정 자체를 되돌리기 어려운가로 가르는 칸은 없다.** 글의 배분(어려운 것은 빌드 전 증거, 쉬운 것은 출시 뒤 계측)을 우리 쪽에 옮기려면 이 칸이 먼저 필요하다.

### W47-N12. 계측이 많으면 같은 사람에게 쌓이고 감시처럼 느껴진다
- 원문. *"Intercepts and surveys can pile up on the same people, and too much instrumentation can feel like surveillance."*
- 모드는 tool, consumer.
- **관계 [추론], 해당 약함.** 우리 구조에서 질문이 쌓이는 사람은 판정자 1인이다(결정 브리프, 취향 측정기, 시안 판정 대기). 그런데 그 사람이 스스로 *"미루고 있는 것을 지속적으로 푸쉬"* 를 요청했다(`CLAUDE.md` `#53` 항목). 동의한 판정자라 이 경고의 대상이 아니다. 대상 레포의 최종 사용자에게 계측을 넣게 되면 그때 다시 볼 진술이다.

---

## 3. 관계, 충돌과 지지와 공백

### 3-1. 충돌, 우리가 틀렸을 수 있다 (먼저 적는다)

| 주장 | 우리 쪽 | 무엇이 부딪히나 |
|---|---|---|
| **N2** 빌드 전 긴 연구는 정당화하기 어렵다. 배움의 상당 부분은 출시 뒤에 있다 | `CLAUDE.md` 1순위 "빌드 시작 전에 전부 확정", `docs/PRD.md` 목적 1 "즉흥의 여지를 없앤다", 원장은 코드 생존만 잰다 | **배움의 배분이 반대다.** 우리는 빌드 전에 전부 정하고 출시 뒤 사람의 결과는 재지 않는다. 빌드 전에도 사람에게 시험하지 않는다(W45-N2, W46-N11). 판정자가 곧 사용자인 control_tower 에서만 약해진다 |
| **N6** 관측된 변화가 그 기능 때문인지는 사양이 정하지 않는다 (약) | `docs/PRD.md` 5절 `변형` 행 "변한 방향이 추천의 오류를 말한다" | 변화의 원인을 추천의 오류로 읽는다. 레포 안 반례(control_tower PRD 대체)가 있고 D-10, D-11, `#34 C` 가 이미 원인을 가르지만, 표의 문장은 조건 없이 남아 있다 |

### 3-2. 지지

| 주장 | 우리 규칙 |
|---|---|
| N1 여러 장 찍고 고른다. 고르는 사람이 남는다 | `#49` 여러 안, `#50` 편집자, 재대결 3 "같은 모델에 역할만 바꿨다" |
| N3 출시는 무엇만 말하고 왜는 말하지 않는다 | `docs/PRD.md` 5절 D-11 (기계는 바뀐 사실, 사람은 이유 한 줄) |
| N4 요구 사항 옆에 사람과 에이전트가 함께 읽는 파일 | `steps/G-handoff.md` 4, 5번 배선 "구속력은 문서가 아니라 배선에서 나온다." (배선만. 내용은 공백) |
| N5 대시보드는 정할 일에서 묶는 단위가 나온다 (약) | 화면 틀 1절 목적 (기능 목록이 아니라 끝낼 일) |
| N6 비교군과 지표의 타당성 | 섀도 런 장치 켬과 끔, `probe-lint` (자극이 보이는가) |
| N7 계측은 설정한 것만 본다 | `D-23`, 발화하지 않는 검사, 6전 6패(기본은 이기고 취향은 졌다), 사용자 블라인드 판정 |
| N8 잴 수 있는 작은 개선으로 끌려간다 | `#45 A` 22축, `#48 B` "측정과 생성은 목적이 다르다", `#50` 개수 검출기 거절, 신호 `#745` (같은 채널) |
| N9 시스템 수준 효과 | `local-vs-global-optimization` 명제 (같은 채널, 수 불변) |
| N10 방법을 에이전트 스킬로 묶고, 시키고 확인한다 | 플러그인과 SKILL, `#50`, `D-19` (W45-N6 과 같은 채널) |
| N11 되돌리기 어려운 결정은 구현 전 시제품으로 | 아트보드, `#48` 개념 라운드 (부분. 증거의 종류가 다르다) |

`#49`, `#50` 과의 관계. N1 과 N10 은 두 결정을 **출시 단위로 키운 판본**이다. 우리는 많이 만들고 고르는 일을 시안 단계에, 시키고 확인하는 일을 편집 단계에 두었고, 글은 둘 다 출시와 실사용 데이터에 둔다 [추론].

### 3-3. 공백, 우리 규칙에 없다

| 주장 | 비어 있는 것 |
|---|---|
| N4, N5 | 화면 문서와 원장에 **연구 절**(기대, 됐다는 신호, 문제 신호, 기록할 것, 사람에게 물을 때)이 없다. 배선은 있는데 실을 내용이 없다 |
| N11 | **설계 결정의 되돌리기 비용** 칸. 지금은 전부 같은 무게로 확정한다 |
| N7 | 화면 **밖**으로 우회하는 경로 (진입 경로, 조작 표, R10 이 전부 화면 안에서 출발한다. 약) |
| N10 | 장치에 묶인 **연구 방법** (디자인 방법만 있다) |

### 3-4. 같은 채널 안의 긴장, W46 글 B 와 W47 글 A

- W46-N11(*Usability 101*, Raluca Budiu)은 구현 전 단순한 시제품으로 일찍 시험하고 계속 시험하라고 했다. W47-N2(Tony Alicea)는 빌드 전 긴 연구는 정당화하기 어려워졌다고 한다.
- **[추론] 둘은 반대가 아니다.** 앞은 싼 시제품 시험이고 뒤는 긴 사전 연구다. 그리고 W47 도 되돌리기 어려운 결정에는 구현 전 시제품을 권한다(N11). 둘을 합친 NN/g 의 모양은 이렇다. 빌드 전에는 싸게 시험하고, 출시 뒤에는 계측하고, 되돌리기 어려운 것만 미리 증거를 모은다.
- **그 합친 모양으로 봐도 우리 쪽 충돌은 그대로다.** 두 글 어느 쪽도 빌드 전에 사람 시험 없이 전부 확정하고 출시 뒤 결과는 재지 않는 방식을 지지하지 않는다.

### 3-5. `local-vs-global-optimization`, 재관측인가

- **지지하는 글이 있다.** N9 는 명제의 질문 형태이고, N8 은 `#745`(파레토)의 질문 형태다.
- **출처 수는 늘지 않는다.** NN/g 한 채널이다(`require_different_channel`). 출처 5, 채널 4 그대로다. 저자는 이번에 처음이지만 **채널 기준**이라 달라지지 않는다.
- **검출 사례 0건도 그대로다.** 열린 질문이지 사례가 아니다.
- **재관측으로 셀지는 이 관측이 정하지 않는다 [측정, 판단 보류].** W46 3-4절이 적은 상황 그대로다. `harness/weekly-scan.md` 3절의 "승격 후 8주간 재관측 없음" 줄은 채널 조건을 적지 않았고, 지금까지의 관행은 같은 채널 지지를 재관측으로 세지 않았다.
  관행대로면 이번 글도 세지 않고, **W49 감쇠는 그대로 다가온다(남은 기간 2주).** 판정은 라운드 문서와 사람 몫이다.

---

## 4. 기계로 환원 가능한 것, 검출기 후보 (만들지 않았다)

1. **N4, N5. 화면 문서의 출시 뒤 볼 것 절.** 기대(한 줄), 됐다는 신호, 문제 신호, 기록할 것, 사람에게 물을 때의 다섯 칸이다. `validate-screen` 의 "이유 없는 공란은 실패" 와 같은 모양이라 정적 환원이 된다. 칸마다 해당 없음(이유)을 허용한다. 빌드 step 이 이미 화면 문서를 읽으므로(G-handoff 4번) **새 배선이 필요 없다.** 글의 시작 방법(연구 절 하나)과 같은 크기다.
2. **N11. 결정 칸 되돌리기 비용(쉬움, 어려움).** 어려움이면 빌드 전 증거 칸(판정자 선택만인지, 사람에게 보였는지)을 요구한다. W45 4절 1번의 검증 근거 칸과 합칠 수 있다.
3. **N6. `docs/PRD.md` 5절 문장의 조건.** 기계가 아니라 문서 수정 후보다. `변형` 의 해석에 PRD 버전 대조(`#34 C`)와 구현 가능성(D-10)을 통과한 뒤라는 조건을 붙인다. 이번 라운드의 범위 밖이라 고치지 않았다.
4. 환원 불가로 표시. N7 의 화면 밖 우회(흐름을 실제로 관찰해야 보인다), N8 과 N9(열린 질문), N12(대상 레포에 계측이 생긴 뒤의 일).

---

## 5. 승격 지위

- 이 관측의 주장은 **어느 것도 단독으로 승격되지 않는다.** 글 소스도 구술처럼 `verified: false` 이고, `promotion.spoken_track` 은 **서로 다른 채널 3출처와 기계 환원 가능**을 요구한다. 이번 1건은 **NN/g 한 채널**이다.
- **채널 판정 [추론, 사람 확인 대기].** W44~W46 과 같이 NN/g 글과 NN/g YouTube 는 같은 채널로 센다. 저자는 새 사람이지만 글이 W45 글 A 를 직접 링크하며 그 위에 쌓는다.
- 기존 신호에 대한 영향. `local-vs-global-optimization` 은 N8, N9 가 지지하나 **같은 채널이라 출처와 채널 수 불변**이다. 재관측 계수는 3-5절(관행대로면 세지 않는다. W49 감쇠 그대로). `hangul-typesetting` 은 닿는 진술 없음.
- 승격 재료로 가장 가까운 것은 **N4, N5(화면 문서에 출시 뒤 볼 것)** 이다. 기계 환원이 되고(4절 1번) 배선이 이미 있다. 다른 채널 2곳이 더 필요하다. 신호보다는 **범위 질문**에 가깝다.
- **N2 는 승격 재료가 아니라 범위 질문이다.** W45 5절, W46 5절과 같은 질문("장치가 최종 사용자 검증을 맡는가, 맡지 않는다고 적는가")에 **출시 뒤 쪽**이 더해졌다. 어느 쪽이든 사람이 정한다 [추론].

---

## 6. 한계와 실패

- **근거 층이 얇다.** 제안 글과 가상 예시 1개와 열린 질문이다. 사용자 데이터가 없고, 많은 팀이 먼저 출시한다는 진술에도 수치가 없다. 4주 연속 NN/g 글이 AI 쪽으로 쏠려 있다.
- **G4, G5 직접 재료 0건.** 이번 주 화면 설계에 가장 직접 닿는 것은 자막 없는 탭 영상이었다. W46 의 영상(*Complex vs. Complicated*)과 W45 의 탭 영상에 이어 **영상으로만 나온 G5 재료가 3주째 쌓였다.** 새 글만 보는 방식으로는 이 공백이 채워지지 않는다(W46 과 같은 결론).
- **[측정] 피드 날짜는 게시일이 아니다.** 이번 주 피드 새 항목 2건 중 1건(*Journey Mapping 101*)이 2018년 글의 재게시였다. JSON-LD 확인을 빼면 재게시가 새 글로 들어온다. 이 방법의 4번 단계가 실제로 걸러 낸 첫 사례다.
- **[측정] 인용 대조.** 이 파일의 기울임 따옴표 인용 **47개 전수**를 스크립트로 원문에 문자열 일치로 대조했다. **47/47 일치.**
  그중 **NN/g 원문 44개**(글 A 42, *Journey Mapping 101* 바이라인 1, 탭 영상 요약 1)는 **44/44 일치**이고, 44개 전부 공백 정규화 없이도 그대로 일치했다. 2개는 원문이 곧은 따옴표 `'` 다(*can't*, *feature's*).
  나머지 3개는 `CLAUDE.md` 에 기록된 사용자 말이다(`#49` 의 원칙, `#45 A` 의 말, `#53` 의 요청). 그 파일에서 공백만 정규화해 일치를 확인했다.
  레포 문장을 옮긴 보통 따옴표 인용 **32개**(중복 포함)는 `CLAUDE.md`, `docs/PRD.md`, `steps/G-handoff.md`, `templates/SCREEN.template.md`, `system/invariants.md`, `signals/local-vs-global-optimization.md`, `harness/weekly-scan.md`, W46 관측에서 **32/32 일치**를 확인했다(굵게와 코드 표시, 줄바꿈만 정규화).
  일치하지 않아 지우거나 따옴표를 뺀 인용은 **0개**다. 다만 쓰는 중에 원문을 옮긴 것이 아닌 번역 표현에서 따옴표를 뺐다(연구 절 하나, 새 멘탈 모델 같은 것). 인용이 아니라는 것을 분명히 하려는 것이다.
  **WebFetch 교차 확인.** 글 A 를 WebFetch 로 따로 열어 6문장(N2 둘, N4 하나, N6 하나, N7 하나, N1 하나)을 찾게 했다. **6/6 FOUND** 이고, 저자(Tony Alicea)와 게시일(November 13, 2026)도 JSON-LD 와 같다. WebFetch 는 요약 모델을 거치므로 1차 대조는 curl 원문의 문자열 일치다.
- 인용 확인은 원문 HTML 을 텍스트로 바꾼 것에 대한 문자열 일치다. 그림 1장(연구가 반복 주기에 들어가는 도식)은 그림 속 문구를 읽지 않았다. 대체 텍스트와 캡션만 읽었고, 캡션은 본문 문장과 같다.
- **1차 출처를 읽지 않았다.** 글이 링크한 *formative vs. summative* 글과 `ux-context-design` 글은 받지 않았다(기간 밖).
- **이해 상충.** 본문에 자기 강좌 광고 1개(*"Our live online course, Accelerating Research with AI, teaches you how to incorporate AI practices that speed up research without messing with quality."*)와 끝에 강좌 목록 3개가 있다. 새 일 목록(N10)의 두 항목이 NN/g 의 자기 강좌 페이지로 링크된다.
  그리고 이 장치는 Claude 위에서 돌고, 이 관측을 쓴 것도 Claude 다. 글이 말하는 코딩 에이전트가 지금 이 세션과 같은 종류다.
- 실패한 요청 없음. 피드, 색인 1쪽, 글 2(새 글 1, 재게시 1), 영상 2, curl 6요청 전부 HTTP 200 이고 WebFetch 1요청도 성공했다.
