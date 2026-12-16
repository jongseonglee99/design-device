# NN/g 글(articles), 2026-W51 검증 소스 수집, 11-21 이후 3주치, 개정판 3건과 목록 글 1건, 본문을 못 읽은 글 1건

## L0 메타
- 출처는 Nielsen Norman Group 글이다. https://www.nngroup.com/articles/ (색인), https://www.nngroup.com/feed/rss/ (게시 피드)
- **등록 소스와 같은 것이 아니다** (W44~W48 과 같다). `sources/registry.yaml` 의 `nngroup` 은 **YouTube 채널**(@NNgroup, 구술 자막, takes L8 L6 L9)이고,
  이번 표본은 **nngroup.com 의 글**이다. registry 에 글 소스 항목이 없다. **고치지 않았다**(이 라운드의 범위 밖).
- 수집일 2026-12-14 (월), 라운드 2026-W51, 로컬 자동 라운드(사람 없음)
- `kind: spoken` (글 전용 스키마가 없어 구술 스키마를 쓴다. 이번 글 넷은 전부 **방법 안내와 정의 글**이고 새 실험 데이터가 없다)
- `verified: false`
- 표본은 **글 4건 통독 + 본문 미확인 1건**이다. 기준은 게시일 2026-11-21 이후 항목 전부(글, 용어집, 영상)다. W48 은 11-20 글까지 다뤘고, W49 와 W50 에는 NN/g 관측이 없다(3주 공백).
  RSS 피드와 색인 1쪽에서 11-21 이후 항목 **10건**을 확인했다. 글 5, 영상 2, 공지 3(컨퍼런스 1, 채용 2)이다. 공지 3건은 뺐고 영상 2건은 전문이 없어 요약만 적었다(1절).
  **[측정]** 피드 `pubDate` 는 11-27 17:00 UTC, 12-04 18:00 UTC, 12-11 18:00 UTC 로 매주 금요일이다. W48 의 "다음 게시는 11-27(금)" 이 맞았다. 다음 게시는 12-18(금)으로 보인다 **[추론]**.
- 방법은 다섯 단계다.
  1. RSS 피드와 `/articles/` 색인 1쪽을 **curl 로 직접** 받아(둘 다 HTTP 200) 날짜 붙은 항목을 기계로 뽑았다. 색인 1쪽의 최근 목록이 12-11 ~ 11-13 을 덮으므로 2쪽은 받지 않았다
  2. 두 목록을 대조했다. 글 5건은 양쪽에 다 있다. 영상 2건(11-23, 12-03)은 색인에만 있다(피드는 영상을 싣지 않는다, W46 과 같다). 공지 3건은 피드에만 있다. **빠진 글 없음**
  3. 글 5건과 영상 2건의 페이지를 curl 로 받아(전부 HTTP 200) 텍스트로 바꿔 **전문 통독**했다. 그림은 캡션만 읽었다
  4. **게시일과 저자는 각 페이지 JSON-LD `datePublished`, `author` 로 확인**했다. 이 확인에서 **피드와 페이지가 서로 다른 글을 가리키는 항목 1건**이 나왔다(1절 글 E). 재시도는 하지 않았다
  5. 아래 따옴표 인용 **전수를 원문 텍스트에 문자열 일치로 대조**했다. 결과는 6절
- 표기. **[측정]** 은 원문 또는 이 레포에서 직접 확인한 것이다(NN/g 의 주장을 우리가 재현했다는 뜻이 아니다). **[추론]** 은 우리 규칙과의 대응과 적용 판단이다
- 직전 NN/g 접촉과의 겹침. W44~W48 과 **겹치는 글 없음.** 다만 글 A 와 글 C 는 W48 글 A(*Qualitative User-Research Methods*, Maria Rosala)와 같은 저자, 같은 주제(정성 사용성 테스트, 5명, 사흘)를 되풀이한다.
  저자. Maria Rosala 는 W44, W48 에 나왔다. Tanner Kohler 는 이 레포에 이미 4회 나온다. Kate Moran, Therese Fessenden, Susan Farrell 은 `observations/`, `harness/`, `signals/` 에서 0건이다.

---

## 1. [측정] 표본, 글 목록

| # | 제목 | 게시일 (JSON-LD) | 저자 | 근거 종류 (글에 적힌 대로) | 공백 축 |
|---|---|---|---|---|---|
| A | *Usability Testing 101*, https://www.nngroup.com/articles/usability-testing-101/ | 2026-11-27 (`dateModified` 11-30) | Kate Moran, Maria Rosala | **정의와 방법 안내.** 새 데이터 없음. 실제 연구의 과제 예시 3개, 비용 목록 | **G7 직접** |
| B | *Design Systems 101*, https://www.nngroup.com/articles/design-systems-101/ | 2026-12-04 (`dateModified` 12-06) | Therese Fessenden | **정의와 처방.** 실제 시스템 예시 6개(Backpack, Mailchimp, NASA 1976, Material 3, Carbon, USWDS). 2025 년 AI 디자인 도구 평가를 한 줄 언급(수치 없음) | 장치 자신(토큰, 정본), G5 간접 |
| C | *UX Research Cheat Sheet*, https://www.nngroup.com/articles/ux-research-cheat-sheet/ | 2026-12-04 (`dateModified` 12-11) | Susan Farrell, Maria Rosala | **방법 목록(4단계 지도)과 처방.** 새 데이터 없음. 새 절 *Research When Building Is Fast* | **G7 직접** |
| D | *Top 10 UX Study Guides and Glossaries: 2026 Edition*, https://www.nngroup.com/articles/top-guides-2026/ | 2026-12-11 | The Experts at NN/G | **인기 목록 10줄.** 디자인 진술 없음 | 없음 |
| E | *AI for UX: Getting Started with 6 Core Proficiencies* (피드 제목), https://www.nngroup.com/articles/ai-ux-getting-started/ | 피드 12-11, **페이지 JSON-LD 2023-11-03** | 피드 Tanner Kohler, **페이지 Kate Moran, Jakob Nielsen** | **본문 미확인.** 아래 설명 | 판단 보류 |

**재게시와 개정 구분 [측정, 일부 추론].**
- 글 A, B, C 는 셋 다 JSON-LD `datePublished` 가 새 날짜이고 바이라인에 "Last reviewed" 나 옛 날짜가 없다. W47 의 *Journey Mapping 101* 같은 **피드만 다시 올린 재게시가 아니다.**
- 다만 세 URL 은 오래된 기본 글의 이름 꼴(`...-101`, `cheat-sheet`)이고, 본문마다 AI 를 다루는 새 문단이 있다(A 의 *Usability Testing and AI*, B 의 *Design Systems as Context for AI Generation*, C 의 *Research When Building Is Fast*). 그래서 **옛 글을 고쳐 새 날짜로 다시 낸 개정판**으로 본다 **[추론]**. W44 글 F(*Empathy Mapping*)와 같은 종류다. 옛 판을 받아 대조하지 않았으므로 무엇이 새로 들어갔는지는 확인하지 않았다.
- 글 E 는 다르다. **피드**는 12-11, Tanner Kohler, 제목 *...with 6 Core Proficiencies*, 요약 *"Frequent AI use doesn’t guarantee skilled use."* 이다. 그런데 같은 주소를 받은 **페이지**는 2023-11-03 게시, `dateModified` 2024-01-26, 저자 Kate Moran 과 Jakob Nielsen 의 옛 글 *AI for UX: Getting Started* 였다(본문에 `proficienc` 0건). 같은 주소를 새 글이 이어받았는데 받은 쪽이 옛 판을 돌려준 것으로 보인다(캐시 추정) **[추론]**. 재시도 금지라 다시 받지 않았다. **새 글 본문은 피드에 실린 첫 두 문단만 읽었고, 옛 2023 글은 이번 표본으로 세지 않는다.**

뺀 것은 다섯이다.

1. *UX Conference March Announced (Mar 15 - Mar 26)* (피드 12-08, `/training/march/`). 교육 행사 공지다.
2. *Job Opening: Senior Experience Designer* 두 건 (피드 12-02, `/news/item/...`). 채용 공고다.
3. *Humanizing Your Brand Voice* (영상, 2026-11-23, Rachel Krause, 4분, https://www.nngroup.com/videos/humanizing-your-brand-voice/). 페이지에 자막과 전문이 없다. 요약은 *"Tips for humanizing brand voice: match tone to context, avoid repetitive personality tricks, and use specific copy to signal authenticity and build trust."* 이다. **(메모. 톤 카드 9번의 말투 줄과 닿는다. 전문이 없어 근거로 세지 않는다.)**
4. *Generating Realistic Mock Data with AI for UX Prototypes* (영상, 2026-12-03, Evan Sunwall, 6분, https://www.nngroup.com/videos/generating-realistic-mock-data-with-ai/). 같은 이유. 요약은 *"7 tactics for prompting AI to generate realistic mock data for UX prototypes and better usability testing feedback."* 이다. **(메모. `templates/GENERATE.prompt.md` 의 실제 데이터 모양 칸과 같은 주제다. 같은 저자의 탭 영상 둘과 함께 구술 트랙 후보로 쌓인다.)**
5. 글 E 의 페이지가 돌려준 2023 글(위 설명).

**[측정] 공백 축 결과.**
- **G7 사용성 연구 직접 2건**(A, C). 둘 다 정성 사용성 테스트를 가장 효과가 큰 방법으로 놓는다.
- **G4 데이터 시각화 0건.** 네 글에서 `chart|visualiz` 0건, `dashboard` 0건.
- **G5 워크툴 간접 1건.** 글 B 가 내부용 제품에서는 기성 디자인 시스템을 그대로 써도 된다고 한다.
- 움직임 어휘. `animat|motion` 은 글 B 에만 2건이고 둘 다 토큰 목록 속 항목(얼마나 오래, 어떻게 빨라지고 느려지나)이다. 나머지 글은 0건이다.
- AI 쪽 쏠림은 8주째다(A, B, C 모두 AI 절이 새로 붙었다). **데이터 있는 글은 이번 3주 동안 0건이다.**

---

## 2. 분해, 주장별

### W51-N1. [글 C] 의견을 모으지 말고, 과제를 얼마나 잘 해내는지를 본다
- **[측정] 주장.** 탐색 단계에서 대화형 시제품을 대상 사용자에게 시험하며 고친다. 의견을 모으지 말고, 사람들이 과제를 마치고 실수를 피하는 데 설계가 얼마나 도움이 되는지를 적는다.
- 원문. *"Don’t gather opinions."*
  *"If you can do only one activity and aim to improve an existing system, do qualitative usability testing, which is the most effective method to improve usability."*
- 근거 종류는 처방이다(NN/g 의 오래된 권고를 다시 적은 것). 모드는 tool, consumer, marketing, graphic 넷 다 해당하지만 무게는 tool, consumer 쪽이다.
- **관계 [추론], 반대. 이번 주 가장 큰 충돌이다.**
  1. 우리 장치가 가진 사람의 근거는 **판정자의 선호와 그 이유 한 줄**이다. 층 B 원장(`system/taste-layer-b.md`)과 톤 카드가 전부 그것으로 이루어진다. 톤 카드 머리말은 "문장은 가능한 한 **사용자의 말 그대로**다." 이다. 글 C 의 기준으로는 이것이 바로 모으지 말라는 **의견**이다.
  2. W48-N7(인터뷰는 보고된 행동이지 관찰된 행동이 아니다)의 같은 채널 재확인이다. 이번에는 처방이 한 문장으로 더 단단하다.
  3. **충돌을 약하게 하는 조건.** 글 C 의 의견은 시험 참가자의 의견이고, 우리 판정자는 **제품을 만드는 사람이면서 control_tower 에서는 쓰는 사람**이다. 또 우리가 재는 것은 쓸 수 있는가가 아니라 어느 쪽이 좋아 보이는가(취향)다. 섀도 런에서 장치 쪽이 기본(깨짐 0)에서 이기고 취향에서 진 기록이 그 축이 따로 있다는 근거다. 그래서 반박이 아니라 **우리가 재는 축과 NN/g 이 재라는 축이 다르다**는 확인이다. 다만 우리는 과제 수행 축을 재는 단계가 아예 없다.

### W51-N2. [글 A] 가장 좋은 디자이너도, 가장 좋은 AI 디자인 도구도, 실제 사용자를 관찰하지 않고는 맞히지 못한다
- **[측정] 주장.** 한 화면에서 통하는 패턴이 다른 화면에서는 헷갈리게 한다. 사용자는 다른 제품에서 만든 정신 모형을 들고 온다. 그래서 관찰 없이는 누구도 예측하지 못한다. AI 로 화면을 빨리 만들고 바꿀수록 사용성 테스트를 더 자주 해야 할 수 있다.
- 원문. *"Even the best UX designers (or the best AI-based design tool) can’t design a perfect user experience without iterative design driven by observations of real users interacting with the design."*
  *"no designer (or AI) can reliably predict how people will interact with a design without observing them."*
  *"teams may need to conduct usability testing more frequently to ensure that design decisions remain grounded in real user behavior."*
  *"someone on the team still needs to watch the sessions and analyze what participants did."*
- 근거 종류는 처방과 저자의 해석이다. 이 글 안에 새 데이터는 없다. 모드는 tool, consumer.
- **관계 [추론], 반대. 1순위와 부딪힌다.**
  - **[측정]** `CLAUDE.md` 1순위는 `UI_GUIDE.md` 와 실제 와이어프레임을 "빌드 시작 전에 전부 확정한다" 이다. 글 A 는 관찰에 따른 반복 없이 확정하는 것을 불가능하다고 본다. 첫째 원문의 괄호(AI 디자인 도구)는 **우리 장치를 직접 가리키는 범주**다.
  - W45-N2, W46-N11, W47-N2, W48-N8 에 이어 **같은 빈자리의 6주째 재관측**이다(같은 채널). 이번에 더해진 것은 셋째 원문이다. 생성이 빨라질수록 시험을 **더 자주** 해야 한다는 진술은, 우리가 생성 쪽만 빠르게 만들어 온 방향과 반대다.
  - **[측정]** `system/criteria.md` R10(1인칭 시뮬레이션)은 설계자가 사용자가 되어 상상하는 절차다. 둘째 원문은 그 상상이 관찰을 대신하지 못한다는 말이다(W48-N9 와 같은 방향).

### W51-N3. [글 C] 만드는 비용이 평가 비용보다 싸지면, 만들 수 있어서 만든 기능이 쌓인다
- **[측정] 주장.** AI 로 하루 만에 시제품을 만들 수 있으니 발견과 탐색 단계를 건너뛰고 싶어진다. 하지만 시험과 듣기는 만든 것을 쓸 수 있는지를 말할 뿐 옳은 것을 만들었는지는 말하지 않는다.
- 원문. *"But testing and listening mostly tell you whether people can use what you built, not whether you built the right thing."*
  *"When production is cheaper than evaluation, teams end up with features built because they could be built, and someone has to clean them up later."*
  *"Research has the most impact before the team settles on what to build."*
- 근거 종류는 처방이다.
- **관계 [추론], 공백.** 우리 장치의 검사는 전부 **만든 것의 꼴**을 잰다(대비, 배치 무결성, 안티패턴). 무엇을 만들지가 맞는지는 대상 레포의 PRD 가 정하고 장치는 받는다. 0.2.2 의 `#34` 기록(제품 전환을 놓쳤다)이 이 빈자리의 실례다. 둘째 원문은 우리 장치 자체에도 걸린다. 생성자 셋, 시안 셋을 매번 만드는 비용은 판정자 한 명의 판정 비용보다 싸다 **[추론]**.

### W51-N4. [글 C] 여러 방향을 빨리 만들고, 하나로 정하기 전에 사용자에게 시험한다
- 원문. *"Explore with prototypes. Build several different directions quickly and test them with users before committing to one."*
  *"Keep real users in the loop. AI-moderated interviews don’t replace in-depth sessions led by people, and the team learning that comes from watching users can’t be outsourced."*
- 근거 종류는 처방이다.
- **관계 [추론]. 앞 절반은 같은 방향, 뒤 절반은 반대.**
  - **같은 방향.** `#49` 사용자 원칙 *"항상 베스트 시안을 한 번에 만들 수는 없다. 여러 안을 주고 확인하면서"* 와 0.6.0 의 뼈대 두세 안, 시안 셋이 첫 문장과 같은 모양이다.
  - **반대.** 우리는 여러 방향을 **판정자 한 명이 보고 고른다.** 글 C 는 고르기 전에 **사용자에게 시험한다.** N1 과 같은 충돌이다.

### W51-N5. [글 B] AI 결과물은 그 팀의 토큰, 부품, 패턴을 쓸 때만 쓸모 있다
- **[측정] 주장.** AI 도구는 받은 맥락으로만 일한다. 디자인 시스템이 없으면 어떤 제품과도 닮지 않은 흔한 배치와 모양으로 돌아간다. 대부분의 팀은 기존 제품 안에서 일하므로 흔한 부품으로 짠 시제품은 쓸모가 적다.
- 원문. *"Without a design system to draw from, they fall back on generic layouts and styles that don’t resemble any particular product."*
  *"AI-generated work is useful to a team only when it uses that team’s tokens, components, and patterns."*
  *"A stable reference for AI tools: AI tools are nondeterministic, so their output can drift in quality and style from one prompt to the next."*
  *"the floor for one-shot generative AI design is much higher than it used to be, and teams are increasingly able to leverage their design systems as context to build more brand-specific, clearer, and user-centered designs with fewer iterations."*
- 근거 종류는 저자의 처방과, 2025 년 자체 평가를 수치 없이 한 줄 언급한 것이다.
- **관계 [추론]. 진단은 같은 방향, 처방은 일부 반대.**
  - **같은 방향(진단).** 첫째 원문은 `CLAUDE.md` 2순위의 전제(AI 생성 디자인의 균질성)와 같다. NNgroup 관측 `#853` 과도 같은 채널이다.
  - **반대(처방 일부).** **[측정]** `templates/GENERATE.prompt.md` 는 생성자에게 토큰은 주지만(*"색과 서체는 이것을 쓴다."*) 배치는 풀어 준다("메뉴·배치는 바꿔도 된다"). 자유 조건은 "왼쪽 메뉴와 흰 카드 격자에서 출발하지 않는다." 이다. 글 B 의 둘째 원문은 **부품과 패턴까지** 그 팀의 것을 쓰라고 한다. 우리 생성은 패턴을 일부러 벗어나게 한다.
  - **충돌을 약하게 하는 조건.** 글 B 가 말하는 맥락은 디자인 시스템(토큰, 부품, 패턴)이고, 섀도 런 6전 6패에서 생성에 줬다가 진 것은 **장치 규칙**(채널 예산, 안티패턴 회피, 한 축 제한)이다. 둘은 다른 것이다. 그리고 우리 시안은 첫 라운드 재료이고, 정제 라운드와 인계에서 대상 레포의 체계로 돌아온다. 그래서 반대는 **생성 첫 라운드에서 패턴을 얼마나 풀어 주는가**에 한정된다.
  - 넷째 원문(맥락이 있으면 한 번에 나오는 결과의 바닥이 높아졌다)은 W48 글 B 실험과 같은 방향의 주장이지만 이 글 안에는 수치가 없다.

### W51-N6. [글 B] 좋은 디자인 시스템은 고를 수 있는 값을 일부러 줄이고, 토큰은 목적으로 이름 짓는다
- 원문. *"Good design systems deliberately limit the number of styles applied."*
  *"That means tokens named for their purpose (primary-link-color rather than blue-60), components with distinct names and descriptions (not Card, Card2, and NewCard), and usage guidelines that are documented instead of living in a senior designer's head."*
  *"When the design library and the coded components drift apart, designers specify things developers can’t build, and AI tools that read from one source produce results that don’t match the other."*
- 근거 종류는 처방과 실제 시스템 예시다.
- **관계 [추론], 같은 방향.**
  - 첫째 원문은 `system/criteria.md` 9(예산 3연작, 디테일에는 세 개의 상한이 있다)와 채널 예산과 같은 방향이다. 글은 예로 간격 값 8개, 서체 2개를 든다.
  - 둘째 원문은 `CLAUDE.md` 의 독립 2출처 목록에 있는 **시멘틱 명명**과 같은 방향이다. 그 목록의 출처에 NN/g 이 들어 있는지는 이번에 확인하지 않았다. 이번 글은 그 이유를 **AI 도구가 읽기 위해서**로 든다.
  - 셋째 원문은 `CLAUDE.md` 이식 방법(복사가 아니라 참조, 드리프트가 구조적으로 불가능)과 독립 2출처 목록의 **코드가 정본**과 같은 방향이다.

### W51-N7. [글 B] 내부용 제품은 기성 디자인 시스템을 그대로 써도 된다, 브랜드 차별이 필요하면 고친다
- 원문. *"However, when pressed for time, or for internal-facing products where branding is less of a priority, adopting a design system out-of-the-box can be a quick way to achieve visual consistency while postponing a branding overhaul that never makes it in front of customers."*
  *"Most teams tend to adapt an existing design system rather than adopt one with no changes, given the lack of brand differentiation that comes with it."*
  *"For one-off artifacts where branding, cohesion, and consistency aren’t an issue (like personal tools or portfolios), it might be a bigger time-waster than time-saver."*
- 근거 종류는 처방이다.
- **관계 [추론], 같은 방향.** **[측정]** `system/invariants.md` 정정 이력의 2026-10-31 `#58 A`(shadcn 미사용 철회, 사용자 판정: 기본 모양이 가장 좋다)와 같다. 사용자의 말은 *"가장 보기 좋아. 이건 확실해"* 였다(`CLAUDE.md` 0.4.7 항목). 우리 1순위 대상(워크툴)이 첫째 원문의 내부용 제품 쪽이다.
  둘째 원문(차별이 없으면 고친다)은 `tool` 이 아닌 모드(consumer, marketing)에서 우리가 기본값을 피하는 것과 같은 방향이다. 모드가 처방을 가른다는 우리 구조와 맞는다.

### W51-N8. [글 B] 접근성은 권고가 아니라 표준이고, 시스템이 맡는 곳과 팀이 맡는 곳의 경계를 문서에 적는다
- 원문. *"text and background color pairings that meet WCAG contrast requirements, so teams don’t have to check each combination themselves"*
  *"Each component’s documentation should draw that line explicitly (for instance, identifying when certain components or patterns are new or untested)."*
- 근거 종류는 처방이다.
- **관계 [추론], 같은 방향.** 첫째 원문은 불변항 I-1(접근성, 대비)과 `contrast-check` 의 일을 시스템 쪽에 두라는 말이다. 둘째 원문은 `#38 D` 기계 상한 열(규칙의 강도와 기계의 확신도를 따로 적는다)과 닮은 모양이다. 무엇을 기계가 보장하고 무엇을 사람이 봐야 하는지를 적는다는 점에서 같다.

### W51-N9. [글 A, C] AI 의 해석은 원 데이터에 대조하고, 근거는 다음 팀까지 남긴다
- 원문. *"researchers need to verify AI-generated interpretation against the original data."*
  *"Map features to needs. Tie each feature to the research behind it, so the rationale survives to the next round or the next team."*
  *"Use evidence-based guidelines, such as the usability heuristics, especially when you can’t run your own research."*
- 근거 종류는 처방이다.
- **관계 [추론], 같은 방향.**
  - 첫째 원문은 이 관측 형식 자체의 규율(따옴표 인용 전수 문자열 대조, 6절)과 같다.
  - 둘째 원문은 대상 레포 `docs/design-ledger.md` 의 판정 이유 칸과, 이유가 빈 판정을 회수하지 않는 `#45 A` 규칙과 같은 방향이다. W48-N7 은 그 규칙의 무게가 거꾸로라고 적었는데, 이번 원문은 **근거를 남기는 쪽**을 지지한다.
  - 셋째 원문은 우리 `system/` 이 사용자 연구를 못 하는 자리의 대체재라는 위치와 같다. `system/criteria.md` R12 끝도 분업이 없는 자리를 다음 검사가 대신한다고 적었다.

### W51-N10. [글 A] 가능하면 장애가 있는 참여자를 넣는다
- 원문. *"Whenever possible, include participants with disabilities, such as people who use screen readers or other assistive technologies."*
- 근거 종류는 처방이다.
- **관계 [추론], 공백.** 우리 접근성 근거는 전부 기계 측정(대비, 비텍스트 대비, 포커스 표시)이다. 사람이 보조 기술로 써 보는 단계는 없다. N2 의 빈자리 안에 들어 있는 더 좁은 빈자리다.

### W51-N11. [글 E, 피드 발췌만] 하네스, 맥락 공학 같은 말 대신 쉬운 말로
- 원문(피드 `content:encoded` 첫 문단). *"This article covers 6 proficiencies to get started with, explained in plain language and applied to everyday UX work."*
- 근거 종류는 글의 의도 진술이다. 본문을 읽지 못했으므로 **주장으로 세지 않는다.**
- **관계 [추론], 같은 방향(약).** `CLAUDE.md` 의 쉬운 말 규칙(2026-11-03, 장치 안의 말을 쓰지 않는다)과 같은 방향이다. 본문의 여섯 능력은 다음 라운드에 페이지가 새 판으로 바뀌었는지 확인한 뒤 다룬다.

---

## L8 판정

- **신선함 [측정].** 새 실험 데이터는 0건이다. 새로운 것은 세 기본 글에 붙은 **AI 절**이다. 특히 글 C 의 *"When production is cheaper than evaluation"* 문장과 글 B 의 *"AI-generated work is useful to a team only when it uses that team’s tokens, components, and patterns."* 는 우리 장치의 위치(빠른 생성, 패턴을 벗어난 시안)를 바로 겨눈다.
- **포화 [추론].** 5명, 사흘, 질문이 방법을 고른다, 정성 사용성 테스트가 가장 효과적이다는 W48 글 A 와 NN/g 의 오래된 권고의 반복이다. 우리 쪽 안티패턴 후보는 없다.
- **이식 최소단위 [추론].**
  1. 판정 원장의 판정 하나에 **과제 한 줄**을 붙이는 칸. 판정자가 시안을 고르기 전에 그 시안으로 한 가지 일을 해 보고(예: 첫 조작을 눌러 본다) 막힌 곳을 적는다. 선호 판정과 과제 수행을 같은 자리에서 따로 적는다(N1, N4).
  2. 생성 첫 라운드의 시안 셋 중 기준 조건에는 대상 레포의 **부품과 패턴**도 준다. 참고와 자유 조건은 지금대로 둔다. 세 조건이 이미 비교 실험이므로 글 B 의 처방을 그 안에서 잴 수 있다(N5).
  3. 화면 상세 문서에 **이 화면을 사람이 써 본 기록** 칸(해당 없음은 이유와 함께). 지금은 전부 비어 있을 것이고, 비어 있다는 것이 보이게 하는 것이 목적이다(N2).
- **트레이드오프 쌍.**
  1. 글 C, 의견 대신 과제 수행을 본다. 얻은 것은 실제로 쓸 수 있는가에 대한 근거다. 포기한 것은 좋아 보이는가, 이 제품다운가에 대한 직접 근거다. **우리 섀도 런의 승패는 포기한 쪽에서 갈렸다**(W48-N4 와 같은 구도).
  2. 글 A, 관찰로 반복한다. 얻은 것은 설계자도 AI 도 예측 못 하는 문제의 발견이다. 포기한 것은 빌드 전 확정이다. 우리 1순위와 정면으로 맞바꾸는 쌍이다.
  3. 글 B, AI 에 그 팀의 토큰과 부품과 패턴을 준다. 얻은 것은 일관성과 한 번에 쓸 만한 결과다. 포기한 것은 그 팀의 패턴 밖에 있는 형식이고, 우리 2순위(균질성 끊기)가 노리는 것이 바로 그쪽이다.
  4. 글 B, 내부용은 기성 시스템을 그대로 쓴다. 얻은 것은 시간과 시각 일관성이다. 포기한 것은 브랜드 차별이다(내부용에는 작다).
  5. 글 B, 고를 수 있는 값을 일부러 줄인다. 얻은 것은 적은 불일치와 한 번에 퍼지는 변경이다. 포기한 것은 화면마다의 표현 폭이다.
  6. 글 C, 만들기 전에 문제가 진짜인지 확인한다. 얻은 것은 만들 수 있어서 만든 기능을 줄이는 것이다. 포기한 것은 AI 가 준 속도의 일부다.

## L9 적용 가능 모드
- 글 A 와 글 C 는 `tool`, `consumer` 에 무게가 있다(과제 수행이 있는 화면). `marketing` 은 글 C 의 듣기와 A/B 시험 쪽으로만 닿고, `graphic` 은 거의 닿지 않는다.
- 글 B 는 `tool` 에 가장 직접이다(내부용 제품, 기성 시스템). `consumer` 와 `marketing` 은 둘째 원문(차별이 필요하면 고친다) 쪽이다. `graphic` 은 브랜드 스타일 가이드 절(NASA 1976 예시)로만 닿는다.

---

## 3. 관계, 반대와 같은 방향과 공백

### 3-1. 반대, 우리가 틀렸을 수 있다 (먼저 적는다)

| 주장 | 우리 쪽 | 무엇이 부딪히나 |
|---|---|---|
| **N1** 의견을 모으지 말고 과제 수행을 본다 (글 C) | 층 B 원장, 톤 카드 "사용자의 말 그대로" | 우리 사람 근거는 선호 판정 한 종류뿐이다. 재는 축이 다르다는 것이 충돌을 약하게 하지만, 과제 수행 축은 아예 없다 |
| **N2** 관찰 없이는 디자이너도 AI 도구도 맞히지 못한다, AI 로 빨라질수록 시험을 더 자주 (글 A) | `CLAUDE.md` 1순위 "빌드 시작 전에 전부 확정한다", `system/criteria.md` R10 | 6주째 같은 빈자리. 이번에는 AI 디자인 도구를 이름으로 든다 |
| **N4** 여러 방향을 만들고, 고르기 전에 사용자에게 시험한다 (글 C) | 시안 셋을 판정자 한 명이 고른다 | 앞 절반(여러 방향)은 같고, 누가 고르는가가 다르다 |
| **N5** AI 결과물은 그 팀의 부품과 패턴을 쓸 때만 쓸모 있다 (글 B) | `templates/GENERATE.prompt.md` 배치 자유, 자유 조건 "왼쪽 메뉴와 흰 카드 격자에서 출발하지 않는다." | 생성 첫 라운드에서 패턴을 일부러 벗어난다. 정제와 인계에서 돌아오므로 첫 라운드에 한정된 충돌이다 |
| **N3** 만드는 비용이 평가보다 싸면 만들 수 있어서 만든 것이 쌓인다 (글 C, 약) | 장치 검사는 만든 것의 꼴만 잰다 | 무엇을 만들지의 맞음은 장치 밖이다. 시안 셋을 만드는 비용이 판정 비용보다 싸다 |

### 3-2. 같은 방향

| 주장 | 우리 규칙 |
|---|---|
| N4 앞 절반, 여러 방향을 빨리 만든다 | `#49` 여러 안, 0.6.0 뼈대 두세 안과 시안 셋 |
| N5 진단, AI 는 맥락이 없으면 흔한 배치로 돌아간다 | `CLAUDE.md` 2순위(균질성 끊기), 관측 `#853` |
| N6 고를 수 있는 값을 줄인다, 토큰은 목적으로 이름 짓는다, 정본이 갈라지면 AI 결과가 어긋난다 | `system/criteria.md` 9 예산, 시멘틱 명명, 코드가 정본, 플러그인 참조 이식 |
| N7 내부용은 기성 시스템 그대로, 차별이 필요하면 고친다 | `#58 A` shadcn 허용, 모드가 처방을 가른다 |
| N8 대비는 시스템이 보장한다, 경계를 문서에 적는다 | 불변항 I-1, `contrast-check`, `#38 D` 기계 상한 열 |
| N9 AI 해석은 원 데이터에 대조, 근거를 다음 팀까지 남긴다 | 인용 전수 대조, 판정 이유 칸, `#45 A` |
| N11 쉬운 말 (약, 피드 발췌만) | `CLAUDE.md` 쉬운 말 규칙 |

### 3-3. 공백, 우리 규칙에 없다

| 주장 | 비어 있는 것 |
|---|---|
| N1, N4 | 과제 수행을 보는 단계. 선호 판정과 따로 적는 칸 |
| N2 | 확정 전 사용성 테스트 (W45-N2, W46-N11, W47-N2, W48-N8 과 같은 자리) |
| N3 | 무엇을 만들지가 맞는지에 대한 장치 쪽 확인 |
| N10 | 보조 기술 사용자의 실제 사용 |

### 3-4. 기존 신호에 대한 영향

- `local-vs-global-optimization` 에 닿는 진술은 없다. `hangul-typesetting` 도 없다.
- W48 3-5 의 감쇠 상황은 이 관측으로 바뀌지 않는다.

---

## 4. 기계로 환원 가능한 것, 검출기 후보 (만들지 않았다)

1. **N2, N10. 화면 문서의 사람 사용 기록 칸.** `validate-screen` 에 해당 없음(이유)을 허용하는 칸으로 둔다. 관찰 자체는 환원되지 않지만, 칸이 비었다는 사실은 환원된다.
2. **N1, N4. 판정 원장의 과제 칸.** 회수(`collect-feedback.mjs`)가 과제 칸이 있는 판정과 없는 판정을 따로 센다.
3. **N5. 기준 조건에 부품과 패턴을 준 판본.** 기존 세 조건 비교의 한 칸을 바꾸는 것이라 실행까지는 환원된다. 판정은 사람이 한다.
4. 환원 불가로 표시. N3(무엇을 만들지의 맞음), N9 셋째 원문(휴리스틱의 질).

---

## 5. 승격 지위

- 이 관측의 주장은 **어느 것도 단독으로 승격되지 않는다.** 글 소스도 구술처럼 `verified: false` 이고, `promotion.spoken_track` 은 **서로 다른 채널 3출처와 기계 환원 가능**을 요구한다. 이번 4건은 **NN/g 한 채널**이다.
- **채널 판정 [추론, 사람 확인 대기].** W44~W48 과 같이 NN/g 글과 NN/g YouTube 는 같은 채널로 센다.
- N6 의 토큰 목적 명명은 `CLAUDE.md` 가 이미 독립 2출처 확보로 적은 시멘틱 명명과 같은 방향이다. 이미 확보된 것에 같은 방향의 글을 하나 더하는 일이고 새 승격이 아니다 [추론].
- N2 는 W45 5절 이후 같은 **범위 질문**("장치가 최종 사용자 검증을 맡는가, 맡지 않는다고 적는가")의 6주째 재관측이다. 사람이 정한다.

---

## 6. 한계와 실패

- **근거 층.** 네 글 모두 방법 안내, 정의, 처방이다. 새 데이터는 0건이다. 글 B 의 2025 년 AI 디자인 도구 평가 언급에는 수치가 없다.
- **[측정] 글 E 본문 미확인.** 피드는 12-11 Tanner Kohler 의 새 글인데, 같은 주소를 받은 페이지는 2023 년 Kate Moran, Jakob Nielsen 의 옛 글이었다. 재시도하지 않았다. 피드 첫 두 문단만 읽었다. 다음 라운드에서 페이지가 새 판으로 바뀌었는지 확인할 것.
- **개정판의 옛 판을 대조하지 않았다.** 글 A, B, C 에서 무엇이 새로 들어갔는지는 AI 절 말고는 확인하지 않았다.
- **영상 2건은 요약만.** 전문과 자막이 없다.
- **G4, G5 직접 재료 0건.**
- **[측정] 인용 대조.** 이 파일의 기울임 따옴표 인용 **NN/g 원문 전수**를 스크립트로 원문 텍스트(curl HTML 을 텍스트로 바꾼 것, 글 E 와 영상 요약은 피드 XML 과 영상 페이지 텍스트)에 문자열 일치로 대조했다. 결과는 아래 줄에 적는다.
  - NN/g 원문 인용: 33개 중 33개 일치 (공백만 정규화, 굽은 아포스트로피 `’` 는 원문 그대로 옮겼다)
  - 레포 문장을 옮긴 보통 따옴표 인용(`CLAUDE.md`, `system/tone-card.md`, `templates/GENERATE.prompt.md`, W48 관측)과 사용자 말 기울임 인용: 12개 중 12개 일치 (중복 포함, 굵게 표시만 정규화)
- **이해 상충.** 글 A, B, C 에 자기 강좌 광고가 있다. 이 관측을 쓴 것은 Claude 이고 장치도 Claude 위에서 돈다. 글 B 의 진단(AI 는 맥락 없이 흔한 배치로 돌아간다)이 이 장치의 존재 이유를 지지하는 방향이라 확인 편향을 경계한다.
- 실패한 요청 없음(HTTP 기준). 피드, 색인 1쪽, 글 5건, 영상 2건, curl 9요청 전부 HTTP 200. 다만 글 E 는 200 이면서 다른 글을 돌려줬다.
