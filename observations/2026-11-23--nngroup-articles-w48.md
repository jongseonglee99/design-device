# NN/g 글(articles), 2026-W48 검증 소스 수집, 11-14 이후 새 글 2건과 딸린 방법 글 1건

## L0 메타
- 출처는 Nielsen Norman Group 글이다. https://www.nngroup.com/articles/ (색인), https://www.nngroup.com/feed/rss/ (게시 피드)
- **등록 소스와 같은 것이 아니다** (W44~W47 과 같다). `sources/registry.yaml` 의 `nngroup` 은 **YouTube 채널**(@NNgroup, 구술 자막, takes L8 L6 L9)이고,
  이번 표본은 **nngroup.com 의 글**이다. registry 에 글 소스 항목이 없다. **고치지 않았다**(이 라운드의 범위 밖).
- 수집일 2026-11-23 (월), 라운드 2026-W48, 로컬 자동 라운드(사람 없음)
- `kind: spoken` (글 전용 스키마가 없어 구술 스키마를 쓴다. 다만 이번 글 B 는 W44 글 A, B 이후 처음으로 **실험 데이터가 있는 글**이다)
- `verified: false`
- 표본은 **3건**이다. 새 글 2건(게시일 둘 다 **2026-11-20**)과, 글 B 가 본문에서 링크한 **방법 글 1건**(같은 날, 같은 저자)이다.
  기준은 게시일 2026-11-14 이후 항목 전부(글, 용어집, 영상)다. W47 은 11-13 글 1건까지 다뤘다.
  RSS 피드와 색인 1쪽에서 11-14 이후 항목 **4건**을 확인했고, 그중 **2건을 뺐다**(아래 1절. 둘 다 컨퍼런스 공지). 영상과 용어집은 이번 기간에 **0건**이다.
  **[측정]** 두 새 글의 피드 `pubDate` 는 둘 다 `Fri, 20 Nov 2026 18:00:00 +0000` 이다. W47 이 적은 "다음 게시는 11-20(금)으로 보인다" 가 맞았다. 다음 게시는 11-27(금)으로 보인다 **[추론]**.
- 방법은 다섯 단계다.
  1. RSS 피드와 `/articles/` 색인 1쪽을 **curl 로 직접** 받아(둘 다 HTTP 200) 날짜 붙은 항목을 기계로 뽑았다. 색인 1쪽의 최근 목록이 11-20 ~ 10-30 을 덮으므로 2쪽은 받지 않았다
  2. 두 목록을 대조했다. 새 글 2건은 양쪽에 다 있다. 색인의 11-14 이후 영상은 0건이다. 피드에만 있는 2건은 `/training/` 경로의 컨퍼런스 공지다. **빠진 글 없음**
  3. 글 원문 HTML 3건을 curl 로 받아(전부 HTTP 200) 텍스트로 바꿔 **전문 통독**했다. 글 B 의 그림은 캡션만 읽었다(대체 텍스트가 비어 있다)
  4. **게시일과 저자는 각 페이지 JSON-LD `datePublished`, `author` 로 확인**했다. 세 건 다 `datePublished` 가 2026-11-20 이고, 바이라인에 옛 날짜나 "Last reviewed" 가 없다(재게시 아님)
  5. 아래 따옴표 인용 **전수를 원문 텍스트에 문자열 일치로 대조**했다. 결과는 6절
- 표기. **[측정]** 은 원문 또는 이 레포에서 직접 확인한 것이다(NN/g 의 주장을 우리가 재현했다는 뜻이 아니다). **[추론]** 은 우리 규칙과의 대응과 적용 판단이다
- 직전 NN/g 접촉과의 겹침. `2026-11-16--nngroup-articles-w47.md` 등 W44~W47 과 **겹치는 글 없음.**
  저자. Maria Rosala 와 Rachel Banawa 는 W44 글 A(*AI in UX* 설문)의 저자다. **Megan Chan 은 처음이다**(`observations/`, `harness/`, `signals/` 에서 0건).
  글 B 는 W47 이 받지 않았던 `ux-context-design` 글을 다시 링크한다. 같은 채널 안의 연속 글이다.

---

## 1. [측정] 표본, 글 목록

| # | 제목 | 게시일 (JSON-LD) | 저자 | 근거 종류 (글에 적힌 대로) | 공백 축 |
|---|---|---|---|---|---|
| A | *Qualitative User-Research Methods: An Overview*, https://www.nngroup.com/articles/qual-research-methods/ | 2026-11-20 (`dateModified` 11-21) | Maria Rosala | **개관 글(방법 안내).** 새 데이터 없음. 비용과 난이도는 글 스스로 대략의 상대 추정이라 적었다. 현장 연구 사례 1개(보험 전문가 재설계) | **G7 직접**, G5 간접 |
| B | *Can AI Generate Good Designs from Raw User Data?*, https://www.nngroup.com/articles/raw-data-vs-synthesized-data/ | 2026-11-20 (`dateModified` 11-22) | Megan Chan, Rachel Banawa | **통제 실험.** 과제 2 × 맥락 수준 6, 조건마다 8회 생성, 시안 **96개**, 사람 1명과 LLM 1개가 블라인드 채점, 통계 검정(ANOVA, 계획 대비, Tukey) | **G7 직접**, 장치 자신 |
| B' | *How Research Context Affects AI-Generated Interfaces: Methodology*, https://www.nngroup.com/articles/context-study-methodology/ | 2026-11-20 (`dateModified` 11-20) | Megan Chan, Rachel Banawa | 글 B 의 **방법 부록**(사이드바). 색인과 피드에 **없다**(본문 링크로만 닿는다) | 글 B 와 같음 |

뺀 것은 둘이다.

1. *UX Conference March Announced (Mar 1 - Mar 4)* (피드 `pubDate` 11-20 03:44 UTC, `/training/nov-asia-au/`). 교육 행사 공지다. 디자인 진술이 없다.
2. *UX Conference February Announced (Feb 22 - Feb 26)* (피드 11-20 03:16 UTC, `/training/february/`). 같은 이유.

**[측정] 공백 축 결과.**
- **G7 사용성 연구 직접 2건.** 글 A 는 정성 연구 방법 넷의 고르는 법이고, 글 B 는 연구 산출물이 AI 생성 화면의 질을 바꾸는가를 잰 실험이다.
- **G5 워크툴 간접 1건.** 글 A 의 현장 연구 절이 복잡한 전문가 업무와 그 우회 방법(옆에 띄운 스프레드시트, 반복 저장)을 다룬다.
- **G4 데이터 시각화 0건.** 세 글에서 `chart|visualiz` 는 1건이고 그것은 *Flowchart* 그림 설명이다. `dashboard` 0건.
- 움직임 어휘(`animat|motion|keyboard|shortcut|gesture`)는 세 글 모두 **0건**이다.
- W44~W47 에 이어 AI 쪽 글이 이번에도 1건(B)이다. **데이터 있는 글은 5주 동안 W44 글 A, B 와 이번 글 B, 셋이다.**

---

## 2. 분해, 주장별

### W48-N1. [글 B] 연구를 정리한 결과와 권고를 주면, 원 댓글만 줄 때보다 AI 시안이 채점표를 더 많이 채운다
- **[측정] 주장.** 항공편 재예약 양식과 다단계 결제 흐름 두 과제에서, 정리된 결과와 권고를 받은 시안이 원 사용자 댓글만 받은 시안보다 채점표 항목을 더 많이 충족했다.
- 원문. *"Across both design tasks, designs generated from synthesized findings and recommendations met 77.9% of scorecard criteria on average, compared with 69.5% for designs generated from raw user comments: a difference of 8.4 percentage points (p < 0.001)."*
  *"The improvement was larger for the flight-rebooking task (11.4 percentage points compared to 5.5 percentage points for the checkout flow), but both tasks benefited."*
  *"A few raw comments complained about loyalty miles, yet none of the designs generated from raw comments included information on whether the cancellation would affect passengers’ miles. In contrast, every design generated from synthesized research included that information."*
- 근거 종류는 통제 실험이다. 표본은 시안 96개(과제마다 맥락 수준 6 × 8회), 댓글은 과제당 약 100개, 채점표 항목은 27개와 33개다(B'). 모드는 tool, consumer(양식과 결제 흐름).
- **[측정] 본문이 보고하지 않은 것.** B' 의 연구 질문은 여섯 가지 비교(연구 맥락 없음 대 있음, 형식 차이, 명시 대 암묵 지식 등)인데, 본문은 **원 댓글 대 정리 결과** 하나만 수치로 보고한다. 맥락 없음(Level 0)의 점수, 형식(PDF, PNG, Markdown) 차이, 명시 대 암묵 분석의 결과는 두 글 어디에도 없다.
- **관계 [추론]**
  - **지지(배선).** 우리 인계가 바로 해석을 거친 맥락을 생성 쪽에 주는 일이다. `UI_GUIDE.md` 와 화면 상세 문서는 원 관측이 아니라 판단을 마친 결정이다. 1순위가 빌드 **전에** 이 문서를 확정하라는 것과 같은 방향이다.
  - **충돌은 N2, N4 에 따로 적는다.** 이 결과가 곧바로 우리 `#50` 과 톤 카드에 부딪힌다.

### W48-N2. [글 B] 원 데이터는 문제만 말하고, 무엇을 만들지는 사람의 판단이 정한다
- **[측정] 주장.** 원 데이터는 사용자가 무엇에 불만인지는 말하지만 무엇을 만들지는 거의 말하지 않는다. 사용자가 해법을 제안해도 믿을 만한 안내가 아니다. 결과와 권고는 해석의 층을 더한다.
- 원문. *"Raw user data describes problems, such as what frustrated users and what they wished worked differently, but it rarely says what to build in response."*
  *"Users are good at describing their problems, but they’re poor at predicting what they would actually use, and what they say doesn’t always match what they do."*
  *"Through findings and recommendations, researchers apply their judgment to turn raw data into design decisions."*
  *"Without them, you leave those decisions to the AI."*
- 근거 종류는 실험 결과에 대한 저자의 해석이다. 글 스스로 결과와 권고 중 어느 쪽이 효과를 냈는지 모른다고 적었다. *"we don’t know at this point whether the improvements were caused by the findings or by the recommendations."*
- **관계 [추론], 충돌. 이번 주 가장 큰 충돌이다. 생성자에게 무엇을 주는가가 다르다.**
  1. **[측정]** `system/tone-card.md` 머리말에 "생성자(장치 규칙을 모르는 서브에이전트)에게 이것만 준다" 와 "문장은 가능한 한 사용자의 말 그대로다" 가 있다(굵게 표시만 뺐다). 톤 카드는 판정자의 말을 **원문 그대로** 모은 것이다.
     글 B 의 기준으로 보면 톤 카드는 원 댓글(Level 1)과 정리 결과(Level 3) **사이**에 있다. 고른 말이고 항목마다 머리 문장(적당히, 포인트는 있어야 한다)과 짧은 처방이 붙어 있지만, 본문의 무게는 따옴표 인용이다.
  2. 둘째 원문(사용자는 문제는 잘 말하지만 무엇을 쓸지는 잘 예측하지 못한다)은 톤 카드의 여러 줄이 **처방의 형태를 한 사용자 말**이라는 점에 걸린다. 예를 들어 9번의 메뉴 줄 "흔한 앱의 이름으로 짓고, 이름 밑 부제는 달지 않는다." 는 판정자의 불만에서 나온 해법이다.
     **충돌을 약하게 하는 조건.** 우리 판정자의 말은 설문이 아니라 **시안을 고른 직후**의 말이다. 고른 것은 행동이고 말은 그 이유다. 글 B 의 원 댓글(트윗, 앱 리뷰)보다 행동에 붙어 있다.
  3. **[측정] 반대 방향의 데이터도 우리에게 있다.** 섀도 런 6전 6패는 장치 규칙(해석을 거친 맥락)을 생성에 준 쪽이 진 기록이다. `templates/GENERATE.prompt.md` 머리 주석에 "그 규칙을 생성에 준 쪽이 매번 「틀리지 않지만 평평한」 시안을 냈다." 가 있다. 그래서 충돌의 모양은 단순하지 않다. 3-1절 표와 N4 에서 가른다.

### W48-N3. [글 B'] 계획 모델이 사양을 쓰고, 구현 모델은 사양만 본다
- **[측정] 주장.** 시안마다 두 단계로 만들었다. 계획 모델이 과제와 연구를 읽고 상세 사양을 쓰고, 구현 모델은 연구 파일을 보지 않고 사양만으로 시제품을 만든다. 모든 조건에 같은 과제와 같은 디자인 시스템 파일(`design.md`)을 줬다.
- 원문. *"Every prompt had the same task and the same design-system file (design.md)."*
  *"First, a planning model (Claude Fable 5, high-effort) read the task and the research and wrote a detailed design spec. Then a builder model built the prototype from that spec alone."*
  *"The research reached each design only through the planning model’s spec; the builder model never saw the research files."*
  *"Tools that generate an interface in a single step may use the same research differently."*
- 근거 종류는 실험 절차와 저자가 적은 한계다.
- **관계 [추론]**
  - **지지(거울), 1순위.** 이 실험의 구조가 우리 1순위의 구조다. 사양(우리의 `UI_GUIDE.md` 와 화면 상세 문서)이 빌드 전에 확정되고, 빌드 세션은 그것을 읽는다. 연구가 빌드에 닿는 유일한 길이 사양이라는 셋째 원문은 `steps/G-handoff.md` 끝의 "구속력은 문서가 아니라 배선에서 나온다." 와 같은 생각이다.
  - **지지(거울), `#41 A`.** 실험이 디자인 시스템을 `design.md` 한 파일로 고정했다. 우리는 루트 `DESIGN.md` 를 규약 목록에 넣고 머리말을 토큰 정본으로 읽기로 했다(`CLAUDE.md` `#41 A` 항목).
  - **차이.** 우리 생성은 **한 단계**다. `templates/GENERATE.prompt.md` 의 서브에이전트가 요구사항과 화면 문서를 읽고 곧바로 HTML 을 만든다. 넷째 원문이 말하는 그 경우라 실험 결과를 그대로 옮기면 안 된다.

### W48-N4. [글 B'] 채점표는 블라인드로 쓰고, 사람과 LLM 이 따로 채점한 뒤 불일치를 원본으로 되돌아가 가린다
- **[측정] 주장.** 채점표는 연구에 관여하지 않은 관리자들이, 어느 맥락에서 나온지 모르는 표본 시안 5~10개를 보며 썼다. 사람 채점자는 브라우저에서 사용자처럼 눌러 보며 채점하고, LLM 심판은 새 세션에서 코드를 읽고 항목마다 증거를 적었다. 둘은 서로의 점수를 보지 않았다. 보정 뒤 약 96% 일치.
- 원문. *"To limit bias, senior managers at NN/G who weren’t involved in the study wrote them."*
  *"The two graders worked separately, and the LLM judge never saw the human grader’s scores."*
  *"The human grader, who clicked through each design, caught some mistakes by the LLM judge. The LLM judge, which quoted evidence for every score, caught details the human grader overlooked."*
  *"The criteria may favor features those sample designs happened to include."*
  *"Her expectations could have influenced the scores."*
- 근거 종류는 실험 절차다. 모드는 전 모드(평가 방법).
- **관계 [추론]**
  - **충돌, 무엇을 디자인 품질이라 부르는가.** **[측정]** B' 는 종속 변수를 *"design quality, measured as the percentage of applicable scorecard criteria each design met."* 로 정했다. 채점표 예시는 *"every checkout step shows the items being bought."* 이다. 기능과 정보가 있는가를 묻는 항목이다.
    우리 `evals/README.md` 는 반대로 적었다. "이 셋을 기계 점수로 섞지 않는다. 섞으면 점수가 올라가는 쪽으로 기준이 끌려간다." 그 셋의 첫째가 좋아 보이는가다.
    **그리고 우리 실측이 이 구분이 왜 필요한지 보였다.** `CLAUDE.md` 섀도 런 항목에 "기본은 장치 압도(깨짐 0 vs 8)인데 취향은 대조 3/3" 이 있다. 해석된 규칙을 많이 든 쪽이 체크리스트형 기준에서는 이겼고 판정자의 선택에서는 졌다. 글 B 가 잰 것은 **우리 장치가 이미 이긴 쪽의 축**이다. 그래서 N1 의 결과는 `#50`(생성에서 규칙을 뺀다)을 반박하지 않는다. 다만 `#50` 이 버린 것이 무엇인지(체크리스트 충족률)를 수치로 보여 준다.
  - **공백, 우리 교차 채점은 독립이 아니다.** **[측정]** `evals/RESULTS.md` 에 "codex 채점은 `design-review.mjs` 가 **우리 기계 측정을 입력에 붙인다** — 독립 판정이 아니다." 가 있다. 글 B' 의 LLM 심판은 새 세션이고 사람 점수를 보지 않았다. 둘째 원문의 조건을 우리는 만족하지 않는다.
  - **지지, 사람과 기계의 분업.** 셋째 원문(사람은 눌러 봐서 잡고, 기계는 증거를 인용해서 잡는다)은 우리 D 단계의 기본 점검(스크린숏을 직접 본다)과 기계 게이트의 분업과 같은 모양이다.
  - **거울, 넷째와 다섯째 원문.** 우리 판정자도 1명이고 시안을 만든 레포의 주인이다. 섀도 런 한계에 레포당 1회, 판정자 1명이 이미 적혀 있다.

### W48-N5. [글 B] 연구 산출물은 이제 청중이 둘이다, 동료와 AI 도구
- 원문. *"Research artifacts now have two audiences: your teammates and the AI tools used in the design process."*
  *"UX-context design is the practice of selecting, organizing, and maintaining the UX knowledge that guides AI-generated design."*
  *"This study offers evidence that the content of this context can affect design quality."*
  *"Does the format of the file (e.g., Markdown, PNG, PDF) in which the context is provided make a difference?"*
- 근거 종류는 저자의 처방과 열린 질문이다.
- **관계 [추론]**
  - **지지(거울). 이 장치 전체가 UX 맥락 설계다.** 고르고(톤 카드, 신호 승격), 정리하고(`system/`, 화면 틀), 유지한다(주간 라운드, 반감기). W47-N4 가 화면 문서와 UI_GUIDE 를 UX 맥락 칸에 놓았는데, 이번 글은 그 칸의 내용이 결과를 바꾼다는 **첫 데이터**다(같은 채널).
  - **형식.** 넷째 원문은 글이 답하지 않은 질문이다. **[측정]** B' 한계에 PDF 와 PNG 는 모델이 파일을 열었는지만 확인했다는 줄이 있다(*"For the findings deck (PDF) and the persona (PNG), we could confirm only that the model opened the file."*). 우리 산출물이 Markdown 과 HTML 인 것과 맞지만, 형식 비교의 결과는 아직 없다. 근거로 세지 않는다.

### W48-N6. [글 B'] 정리한 사람이 한 명이면, 다른 사람은 같은 데이터를 다르게 정리했을 수 있다
- 원문. *"One researcher wrote all the findings. A different researcher might have synthesized the same data differently."*
  *"We tested one planning model, Claude Fable 5. This is the model that read the research and made the design decisions. Other models may use the same research differently."*
  *"Models change quickly. These results reflect the state of Claude Fable 5 in October 2026."*
- 근거 종류는 저자가 적은 한계다.
- **관계 [추론], 충돌(약).** 정리는 데이터를 거르는 일이다. 우리 톤 카드와 층 B 원장을 정리하는 쪽은 **장치(Claude)** 다. 회수가 위임과 장치 자신의 판단을 따로 표시해 걸러 내는 이유가 이것이다(`CLAUDE.md` 0.4.3 항목). 글 B 는 정리가 결과를 낫게 한다고 했지만 첫째 원문은 **누가 정리하느냐**가 변수라고 한다. 우리 정리자는 생성자와 같은 모델 계열이다.
  - 이해 상충. 실험의 계획 모델과 구현 모델이 Claude 계열이고, 이 관측을 쓴 것도 Claude 다. 셋째 원문대로 결과는 특정 시점 모델의 상태다.

### W48-N7. [글 A] 질문이 방법을 고른다, 평가 질문은 사용성 테스트, 생성 질문은 인터뷰, 현장, 일지
- **[측정] 주장.** 디자인의 문제와 원인을 찾는 것은 평가 질문이고 정성 사용성 테스트가 맞다. 필요와 행동을 이해하는 것은 생성 질문이고 인터뷰, 현장 연구, 일지 연구 중에서 고른다. 보는 것이 필요한가, 환경이 중요한가, 며칠에 걸쳐 펼쳐지는가로 가른다.
- 원문. *"To pick the right method, lead with your research question. What do you need to know?"*
  *"Do you need to see what people do, or is hearing about it enough? Interviews are efficient but rely on people’s memories. If accuracy about real behavior matters, observe."*
  *"Interviews have an important limitation: they collect reported behavior, not observed behavior."*
- 근거 종류는 방법 안내다. 비용과 난이도 표는 글 스스로 *"These estimates are rough and relative."* 라 적었다. 모드는 전 모드.
- **관계 [추론]**
  - **공백.** 우리 장치에는 질문에서 방법을 고르는 단계가 없다. 우리가 가진 사람의 근거는 한 종류뿐이다. 판정자가 시안을 고르고 이유를 한 줄 쓰는 것(층 B)이다. 글 A 의 분류로 보면 이것은 평가도 생성도 아니다. 과제를 주고 관찰하지 않으니 사용성 테스트가 아니고, 필요를 묻지 않으니 인터뷰도 아니다. **선호 판정**이다.
  - **충돌(약), 말과 행동.** 셋째 원문과 N2 의 둘째 원문이 같은 방향이다(같은 채널). **[측정]** 우리 회수는 이유가 빈 판정을 버린다. `CLAUDE.md` `#45 A` 항목에 "「왜」가 빈 판정은 회수하지 않는다." 가 있다. 고른 것(행동)이 있어도 말(이유)이 없으면 버리는 규칙이다. 글의 기준으로는 무게가 거꾸로다 **[추론]**. 다만 우리가 이유를 요구한 것은 위치 효과와 취향을 가르려는 것이었다(5회차 flip 기록).

### W48-N8. [글 A] 정성 사용성 테스트는 큰 한 번보다 작은 여러 번, 고치고 다시 시험한다
- 원문. *"You don’t need many participants. For a typical qual study with a single user group, testing with 5 users uncovers many of the common usability problems in a design."*
  *"Qual usability testing works at any stage, from paper prototypes to live products."*
  *"A new round, on the other hand, shows whether your fixes worked and uncovers problems that the earlier ones hid. That’s why we recommend 4–6 users per round."*
  *"A simple usability study can take as little as 3 days of your time: one to plan, one to test, and one to analyze."*
- 근거 종류는 NN/g 의 오래된 권고를 다시 적은 것이다. 이 글 안에 새 데이터는 없다. 모드는 전 모드.
- **관계 [추론], 충돌. 1순위와 부딪힌다.**
  1. **[측정]** `CLAUDE.md` 1순위는 `UI_GUIDE.md` 와 실제 와이어프레임을 "빌드 시작 전에 전부 확정한다" 이다. 글 A 는 시험, 수정, 재시험의 순환이 **종이 시제품부터 출시 제품까지** 어느 단계에서나 돈다고 한다. 확정 전에 사람에게 과제를 주고 관찰하는 단계가 우리에게 없다(W45-N2, W46-N11, W47-N2 와 같은 빈자리).
  2. **이번 주에 더해진 것은 비용이다.** 넷째 원문은 사흘이다. 우리 아트보드(`prototypes/*.html`)는 브라우저에서 바로 눌러 볼 수 있으므로 시험 재료는 이미 있다. 없는 것은 시험 단계와 참여자다.
  3. **충돌을 약하게 하는 조건.** control_tower 는 판정자가 곧 쓰는 사람이다. 사용자 집단이 1명이면 5명을 모을 수 없다. 나머지 대상 레포(dogu, Seemilar)는 쓰는 사람이 판정자와 다르다.

### W48-N9. [글 A] 현장 연구는 묻지 않으면 모르는 것을 보여 준다, 옆에 띄운 스프레드시트, 반복 저장
- 원문. *"When you watch people in their own environment, you see the sticky notes on their monitors, the spreadsheet they keep open next to your app, the coworker they turn to for help, and the constant interruptions that pull them away from their tasks."*
  *"Observing them at work revealed extra steps they hadn’t mentioned, such as checking a second application for missing information and repeatedly clicking Save even though the software saved automatically."*
  *"Contextual inquiry is best suited for complex systems, in-depth processes, and expert users. It’s overkill for simple interfaces, like a newsletter-signup form."*
- 근거 종류는 방법 안내와 재설계 사례 1개(출처 표시 없음)다. 모드는 tool.
- **관계 [추론]**
  - **G5 간접, 공백(재관측).** W47-N7 이 적은 공백(화면 **밖**으로 우회하는 경로를 적을 자리가 없다)의 같은 채널 재관측이다. 이번 것은 가상 예시가 아니라 실제 재설계 사례라 W47 보다 조금 구체적이다. 우리 화면 문서의 진입 경로, 조작 표와 `system/criteria.md` R10(1인칭 시뮬레이션)은 전부 화면 안에서 출발한다.
  - **충돌(약), R10.** R10 은 설계자가 사용자가 되어 상상한다. 둘째 원문의 사례는 사용자 **본인도** 인터뷰에서 말하지 못한 단계다. 상상은 말보다 한 단계 더 멀다.
  - **셋째 원문**은 우리 대상 셋(워크툴)이 바로 현장 연구가 맞는 쪽이라는 뜻이다.

### W48-N10. [글 A] 정성은 가볍다는 뜻이 아니다, 기억에 남는 인용이 아니라 체계적으로 분석한다
- 원문. *"Be warned: Qualitative doesn’t mean casual."*
  *"Analyze your data systematically (for example, with thematic analysis or affinity diagramming) rather than relying on the most memorable quotes."*
  *"Pick the wrong method or run the right one carelessly, and you’ll end up with misleading findings and a false sense of confidence."*
- 근거 종류는 처방이다.
- **관계 [추론]**
  - **충돌(약), 톤 카드.** 톤 카드는 판정자의 말 중 고른 인용으로 이루어진다. 고르는 기준이 적혀 있지 않다. 둘째 원문의 반대편에 가깝다.
  - **지지, 층 B 원장.** 반대로 층 B 원장(`system/taste-layer-b.md`, 48건 이상)은 판정을 전수 기록하고 반복 주제를 센다. 10-30 회수에서 반복된 말 다섯을 외부와 대조한 것이 이 처방의 모양이다. 톤 카드가 원장에서 체계적으로 뽑혔는지는 이 관측이 확인하지 않았다.

---

## L8 판정

- **신선함 [측정].** 글 B 는 **AI 생성 화면에 무엇을 맥락으로 주는가를 통제 실험으로 잰** 첫 외부 데이터다(우리가 본 범위에서). 생성과 채점을 분리하고, 채점표를 블라인드로 쓰고, 사람과 LLM 이 따로 채점해 불일치를 원본으로 가렸다. 우리 `evals/` 하네스가 하려는 일의 더 엄격한 판본이다.
- **포화 [추론].** 글 A 의 5명, 반복 라운드, 질문이 방법을 고른다는 NN/g 의 오래된 권고다. 새 주장이 아니다. 우리 쪽 안티패턴 후보는 없다.
- **이식 최소단위 [추론].**
  1. 생성자에게 주는 판정자 말에 **해석 한 줄과 권고 한 줄**을 붙인다(원 말은 지우지 않는다). 글 B 의 Level 1 과 Level 3 사이를 Level 4(결과 파일과 원 댓글을 함께) 쪽으로 옮기는 것이다.
  2. 교차 채점에서 **우리 기계 측정을 입력에서 뺀** 판본을 하나 더 돌린다. 글 B' 의 심판 독립 조건이다.
  3. 화면 문서에 그 화면 밖에서 사용자가 쓰는 것(엑셀, 메신저) 칸. W47 4절 후보와 같다.
- **트레이드오프 쌍.**
  1. 글 B, 정리된 결과와 권고를 맥락으로 준다. 얻은 것은 채점표 충족률 8.4%p(과제별 11.4, 5.5)다. 포기한 것은 원 데이터에 있던 것 중 정리자가 버린 것이고, 정리자가 바뀌면 결과가 바뀔 수 있다는 점이다(N6).
  2. 글 B', 계획 모델과 구현 모델을 나눈다. 얻은 것은 비용(비싼 모델은 결정만, 싼 모델은 코드)과, 연구가 사양 한 길로만 흐른다는 통제다. 포기한 것은 한 단계 생성 도구로의 일반화다(N3 넷째 원문).
  3. 글 B', 채점표를 연구에 관여하지 않은 사람이 표본 시안을 보며 쓴다. 얻은 것은 연구 가설로부터의 독립이다. 포기한 것은 표본 시안에 우연히 있던 기능 쪽으로 기준이 기우는 것이다(N4 넷째 원문).
  4. 글 B, 디자인 품질을 채점표 충족률로 정의한다. 얻은 것은 통계 검정이 되는 수다. 포기한 것은 좋아 보이는가, 이 제품에 맞는가다. **우리 섀도 런의 승패는 포기한 쪽에서 갈렸다**(N4).
  5. 글 A, 큰 한 번 대신 작은 여러 라운드(라운드당 4~6명). 얻은 것은 고친 것이 통했는지와 앞 라운드가 가린 문제다. 포기한 것은 한 라운드 안의 폭과 정량 지표(약 40명 필요)다.
  6. 글 A, 인터뷰. 얻은 것은 싸고 빠른 수집이다. 포기한 것은 관찰된 행동이다(보고된 행동만 남는다).
  7. 글 A, 맥락 질의. 얻은 것은 사용자 본인도 말하지 못한 우회와 단계다. 포기한 것은 비용과 분석 부담이고, 단순한 화면에는 과하다.

## L9 적용 가능 모드
- 글 B 와 B' 는 `tool`, `consumer` (실험 과제가 양식과 결제 흐름이다). 맥락 설계라는 원리는 전 모드의 작업 공정이다.
- 글 A 는 전 모드. 현장 연구와 맥락 질의는 `tool` 쪽(복잡한 전문가 업무)에 무게가 있다.

---

## 3. 관계, 충돌과 지지와 공백

### 3-1. 충돌, 우리가 틀렸을 수 있다 (먼저 적는다)

| 주장 | 우리 쪽 | 무엇이 부딪히나 |
|---|---|---|
| **N1, N2** 원 사용자 말보다 정리된 결과와 권고가 AI 시안을 낫게 한다 (실험, 8.4%p, p < 0.001) | `system/tone-card.md` "생성자(장치 규칙을 모르는 서브에이전트)에게 이것만 준다", "사용자의 말 그대로" | 생성자에게 주는 유일한 사람 근거가 **원 말에 가깝다.** 다만 글 B 의 기준(채점표)은 우리가 이미 이긴 축이고, 우리가 진 축(취향)은 재지 않았다. 그래서 반박이 아니라 **재 보지 않은 질문**이다. 톤 카드에 해석과 권고를 붙이면 취향 판정에서 나아지는가 |
| **N4** 채점 심판은 다른 채점자의 결과를 보지 않는다 | `evals/RESULTS.md` codex 채점이 우리 기계 측정을 입력에 붙인다 | 교차 채점이 독립이 아니다. 이미 레포가 적어 둔 한계를 외부 기준이 재확인했다 |
| **N8** 시험, 수정, 재시험은 종이 시제품부터 어느 단계에서나, 라운드당 4~6명, 사흘 | `CLAUDE.md` 1순위 "빌드 시작 전에 전부 확정한다" | 확정 전에 사람에게 과제를 주고 관찰하는 단계가 없다. 5주째 같은 채널에서 같은 빈자리가 나온다. control_tower(판정자가 곧 사용자)에서만 약해진다 |
| **N7** 인터뷰는 보고된 행동이지 관찰된 행동이 아니다 (약) | `#45 A` 이유가 빈 판정은 회수하지 않는다 | 말이 없는 행동을 버린다. 무게가 거꾸로다. 위치 효과를 가르려는 목적이 있었다 |
| **N9** 사용자 본인도 말하지 못한 단계는 관찰로만 보인다 (약) | `system/criteria.md` R10 1인칭 시뮬레이션 | 설계자의 상상은 사용자의 말보다 더 멀다 |
| **N10** 기억에 남는 인용이 아니라 체계적 분석 (약) | 톤 카드의 인용 선택 기준이 적혀 있지 않다 | 층 B 원장이 체계적 쪽이지만, 톤 카드가 거기서 어떻게 뽑혔는지는 확인하지 않았다 |
| **N6** 정리자가 바뀌면 결과가 바뀐다 (약) | 톤 카드와 층 B 를 정리하는 것이 장치(Claude)다 | 정리자가 생성자와 같은 모델 계열이다 |

### 3-2. 지지

| 주장 | 우리 규칙 |
|---|---|
| N1 해석을 거친 맥락이 생성을 낫게 한다 | 1순위 (빌드 전에 `UI_GUIDE.md` 와 화면 문서를 확정), G-handoff 배선 |
| N3 연구는 사양 한 길로만 빌드에 닿는다, 디자인 시스템은 `design.md` 한 파일 | `steps/G-handoff.md` "구속력은 문서가 아니라 배선에서 나온다.", `#41 A` 루트 `DESIGN.md` |
| N4 사람은 눌러 보고, 기계는 증거를 인용한다 | D 단계 기본 점검(스크린숏을 직접 본다)과 기계 게이트의 분업 |
| N5 연구 산출물의 둘째 청중은 AI 도구, UX 맥락 설계 | 장치 전체 (고르고, 정리하고, 유지한다) |
| N10 체계적 분석 | 층 B 원장 전수 기록, 10-30 반복 주제 대조 |

### 3-3. 공백, 우리 규칙에 없다

| 주장 | 비어 있는 것 |
|---|---|
| N7 | 질문에서 방법을 고르는 단계. 우리 사람 근거는 선호 판정 한 종류뿐이다 |
| N8 | 확정 전 사용성 테스트 (W45-N2, W46-N11, W47-N2 와 같은 자리) |
| N9 | 화면 밖 우회 경로 칸 (W47-N7 재관측, 같은 채널) |
| N4 | 기계 측정을 입력에서 뺀 독립 교차 채점 |

### 3-4. 같은 채널 안의 흐름, W47 글 A 와 W48 글 B

- W47-N4 는 요구 사항 옆에 사람과 에이전트가 함께 읽는 연구 절을 두라고 했고, W48 글 B 는 그 맥락의 **내용**이 결과를 바꾼다는 실험이다. 같은 `ux-context-design` 글을 둘 다 링크한다 **[측정]**.
- **[추론]** 두 글을 합친 NN/g 의 모양은 이렇다. 사람이 해석한 결정을 문서로 만들어 AI 에 준다(B). 출시 뒤에는 그 결정이 통했는지 잰다(W47). 우리는 앞쪽을 갖고 있고 뒤쪽이 없다. W47 3-1 의 충돌은 이번 주에도 그대로다.

### 3-5. 기존 신호에 대한 영향

- `local-vs-global-optimization` 에 닿는 진술은 없다. `hangul-typesetting` 도 없다.
- W47 3-5 의 감쇠 상황(W49)은 이 관측으로 바뀌지 않는다.

---

## 4. 기계로 환원 가능한 것, 검출기 후보 (만들지 않았다)

1. **N4. 교차 채점의 독립 판본.** `design-review.mjs` 에 기계 측정을 붙이지 않는 실행을 하나 더 두고 둘의 점수 차를 적는다. 글 B' 처럼 불일치는 원본으로 되돌아가 가린다.
2. **N1, N2. 톤 카드 대조 실험.** 같은 브리프로 톤 카드 원문판과 해석, 권고를 붙인 판을 생성자에게 주고 블라인드 판정을 받는다. `evals/shadow.mjs` 의 구조 그대로다. 판정은 사람이 해야 하므로 기계 환원은 실행까지만이다.
3. **N9. 화면 문서 화면 밖 칸.** `validate-screen` 에 해당 없음(이유)을 허용하는 칸으로. W47 4절 4번이 환원 불가로 적은 것은 관찰 자체이고, 칸을 두는 것은 환원이 된다.
4. 환원 불가로 표시. N7, N8(사람 참여자가 필요하다), N10(분석의 질).

---

## 5. 승격 지위

- 이 관측의 주장은 **어느 것도 단독으로 승격되지 않는다.** 글 소스도 구술처럼 `verified: false` 이고, `promotion.spoken_track` 은 **서로 다른 채널 3출처와 기계 환원 가능**을 요구한다. 이번 3건은 **NN/g 한 채널**이다.
- **채널 판정 [추론, 사람 확인 대기].** W44~W47 과 같이 NN/g 글과 NN/g YouTube 는 같은 채널로 센다.
- **글 B 는 데이터가 있는 글이지만 승격 지위는 같다.** 실험 1건, 모델 1개(계획 모델), 정리자 1명, 과제 2개이고 글 스스로 한계 13줄을 적었다. 결과와 권고 중 무엇이 효과를 냈는지 모른다고 했다.
- 승격 재료로 가장 가까운 것은 없다. **N1, N2 는 승격 재료가 아니라 실험 질문이다**(4절 2번). 우리 장치에서 돌릴 수 있고, 돌리기 전까지는 톤 카드를 바꿀 근거가 아니다 [추론].
- N8 은 W45 5절 이후 같은 **범위 질문**("장치가 최종 사용자 검증을 맡는가, 맡지 않는다고 적는가")의 5주째 재관측이다. 사람이 정한다.

---

## 6. 한계와 실패

- **근거 층.** 글 B 는 통제 실험이고 나머지 둘은 방법 안내와 부록이다. 글 B 의 본문은 여섯 비교 중 하나만 수치로 보고했다. 맥락 없음(Level 0), 형식 차이, 명시 대 암묵 결과는 없다.
- **G4, G5 직접 재료 0건.** G5 는 글 A 의 현장 연구 절로 간접만 닿는다. 이번 주에는 영상도 0건이라 W47 의 영상 후보 목록(탭 영상 둘, *Complex vs. Complicated*)에 더해진 것이 없다.
- **1차 출처를 읽지 않았다.** 글 B 가 인용한 AR-miner 논문(앱 리뷰 중 약 3분의 1만 쓸모 있다는 근거), 글 A 가 짝으로 든 정량 방법 개관, `ux-context-design` 글은 받지 않았다(기간 밖 또는 범위 밖).
- **[측정] 인용 대조.** 이 파일의 기울임 따옴표 인용 **NN/g 원문 전수**를 스크립트로 원문 텍스트(curl HTML 을 텍스트로 바꾼 것)에 문자열 일치로 대조했다. 결과는 아래 줄에 적는다.
  - NN/g 원문 인용: 41개 중 41개 일치 (공백만 정규화, 굽은 아포스트로피 `’` 는 원문 그대로 옮겼다)
  - 레포 문장을 옮긴 보통 따옴표 인용(`CLAUDE.md`, `system/tone-card.md`, `templates/GENERATE.prompt.md`, `steps/G-handoff.md`, `evals/README.md`, `evals/RESULTS.md`, W47 관측): 16개 중 16개 일치 (중복 포함, 굵게 표시만 정규화. 15개는 스크립트, 굵게와 코드 표시가 섞인 1개는 grep 으로 확인)
  - 쓰는 중 첫 대조에서 레포 쪽 2개가 어긋났다(내 바꿔 쓴 말에 따옴표를 붙인 1개, 원문을 줄여 옮긴 1개). 앞의 것은 따옴표를 뺐고 뒤의 것은 원문 전체로 바꿨다. NN/g 쪽은 0개다. 번역 표현(UX 맥락 설계, 선호 판정 같은 것)에는 따옴표를 쓰지 않았다
- **이해 상충.** 글 B 와 B' 에 자기 강좌 광고(*Context Engineering*)가 있다. 실험의 계획 모델과 구현 모델이 Claude 계열이고, 이 장치도 Claude 위에서 돌며 이 관측을 쓴 것도 Claude 다. 글 B 의 결론이 이 장치의 존재 이유(UX 맥락)를 지지하는 방향이라 확인 편향을 경계한다.
- 실패한 요청 없음. 피드, 색인 1쪽, 글 3건, curl 5요청 전부 HTTP 200.
