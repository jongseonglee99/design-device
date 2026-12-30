# NN/g 글(articles), 2026-W53 검증 소스 수집, 12-19 이후 새 글 1건(영상 인기 목록), 수정된 항목 1건(영상, 전문 없음), 분해한 주장 0건

## L0 메타
- 출처는 Nielsen Norman Group 글이다. https://www.nngroup.com/articles/ (색인), https://www.nngroup.com/feed/rss/ (게시 피드), https://www.nngroup.com/sitemap.xml (수정일)
- **등록 소스와 같은 것이 아니다** (W44~W52 와 같다). `sources/registry.yaml` 의 `nngroup` 은 **YouTube 채널**이고, 이번 표본은 **nngroup.com 의 글**이다. registry 를 고치지 않았다.
- 수집일 2026-12-28 (월), 라운드 2026-W53, 로컬 주간 라운드
- `kind: spoken` (글 전용 스키마가 없어 구술 스키마를 쓴다)
- `verified: false`
- 표본은 **글 1건 통독 + 영상 1건 요약만**이다. 기준은 W52 가 다룬 12-18 게시분 이후 항목 전부(글, 영상, 공지)와, 12-19 이후 수정된 항목이다.
- **실험 데이터 없음.** 새 글은 인기 순 목록이고, 인기를 어떻게 셌는지(조회수, 기간)를 글이 적지 않는다.
- 방법은 다섯 단계다.
  1. RSS 피드, 색인 1쪽을 curl 로 받아(둘 다 HTTP 200) 날짜 붙은 항목을 뽑았다. 색인 1쪽이 12-25 ~ 11-27 을 덮으므로 2쪽은 받지 않았다
  2. 두 목록을 대조했다. 새 글 1건이 양쪽에 다 있다. 12-17 뒤에 올라온 영상은 0건, 공지는 0건이다
  3. **수정된 항목은 사이트맵 `lastmod` 로 찾았다** (이번에 처음 쓴 방법이다). 2,808개 주소 가운데 12-19 이후 수정은 **1건**, *Segments, Cohorts, and Funnels* 영상(12-22)이다
  4. 새 글과 그 영상 페이지를 받아(둘 다 HTTP 200) 텍스트로 바꿔 전문을 읽었다. 글의 게시일과 저자는 JSON-LD 로 확인했다
  5. 따옴표 인용을 원문과 이 레포 파일에 문자열 일치로 대조했다. 결과는 6절
- 표기. **[측정]** 은 원문 또는 이 레포에서 직접 확인한 것이다(NN/g 의 주장을 우리가 재현했다는 뜻이 아니다). **[추론]** 은 우리 규칙과의 대응과 적용 판단이다

---

## 1. [측정] 표본

| # | 제목 | 게시일 (JSON-LD) | 저자 | 근거 종류 | 공백 축 |
|---|---|---|---|---|---|
| A | *Top 10 UX Videos of 2026*, https://www.nngroup.com/articles/top-videos-2026/ | 2026-12-25 (`dateModified` 12-17, 게시보다 앞선다) | The Experts at NN/G | **인기 목록 10줄과 덤 5줄.** 줄마다 한두 문장 요약이 붙는다. 본문은 515단어(광고 한 칸 포함)다 | 요약만으로 G5 간접 2줄 |

**수정된 항목.** *Segments, Cohorts, and Funnels: Looking Beyond Averaged Metrics* (영상, 게시 2026-12-14, Rachel Krause, 7분, https://www.nngroup.com/videos/segments-cohorts-and-funnels/). 사이트맵 수정일은 12-22 다. 다시 받았지만 페이지에 자막과 전문이 여전히 없고(`transcript` 0건), 요약도 W52 가 적은 것과 같은 문장에서 잘려 있다. **무엇이 바뀌었는지는 미측정이다**(지난주 페이지 원본이 남아 있지 않다). 분해하지 않는다.

**[측정] W52 의 예상 하나가 틀렸다.** W52 는 "다음 게시는 12-25(금)인데 연휴라 건너뛸 수 있다" 고 적었다. 건너뛰지 않았다. 다만 온 것이 목록이라 읽을 본문은 없었다.

**[측정] 공백 축 결과.**
- **G4 데이터 시각화 0건.** `chart`, `visualiz`, `dashboard` 모두 0건이다.
- **G5 워크툴 직접 0건, 요약 두 줄이 간접**(탭, 전문가 사용자의 복잡함).
- **G7 사용성 연구 0건.** 움직임 어휘(`animat`, `motion`)도 0건이다.
- **새 데이터가 있는 글은 0건이다.** W52 가 적은 4주에 이번 주를 더하면 5주째다.

---

## 2. 분해, 주장별

**0건이다.** 글 A 는 목록이라 자기 주장이 없다. 줄마다 붙은 요약은 영상의 결론을 한 문장으로 줄인 것이고, 근거와 조건이 없다. W52 가 글 목록(*Top 10 UX Articles of 2026*)을 다룬 기준 그대로, 요약을 주장으로 세지 않는다.

`harness/round-prompt.md` 는 "관측을 요약하지 마라" 고 한다. 분해할 본문이 없는 주에 분해한 척하는 것이 그 규칙을 더 크게 어긴다고 보아 번호 붙은 주장(W53-N)을 만들지 않았다 **[추론]**. 아래 3절은 **메모**다. 우리 규칙과 닿는 요약 문장을 적어, 나중에 영상 자막을 받는 라운드가 무엇부터 볼지 고르게 한다.

---

## 3. 메모, 요약 문장과 우리 규칙

원문은 전부 글 A 의 요약 줄이다. 관계는 전부 **[추론]** 이고, 승격이나 규칙 변경의 근거로 쓰지 않는다.

### 3-1. 부딪힐 수 있는 것 (먼저 적는다)

**M1. 화면 하나를 정하지 않고 사용자마다 달라지는 틀을 정한다** (*Outcome-Oriented Design: The Era of AI Design*, 목록 첫 줄)
- 원문. *"Instead of designing single interfaces, designers now define adaptive frameworks that respond to individual user goals rather than optimizing for average user needs."*
- 덤 목록의 *GenUI: AI-Generated Interfaces* 도 같은 쪽이다. *"Generative UI uses real-time AI to create personalized interfaces, shifting UX from static design to dynamic, user-specific experiences."*
- 우리 쪽. `CLAUDE.md` 1순위는 와이어프레임을 "빌드 시작 전에 전부 확정한다" 이다. 화면 문서, 아트보드, 렌더 검사가 모두 **정해진 화면**이 있다고 전제한다. 실시간으로 만들어지는 화면은 턴 끝 검사가 잴 수 없다.
- 충돌을 약하게 하는 조건. 지금 대상 레포에 실시간으로 화면을 만드는 제품이 있다는 기록은 찾지 않았다(미측정). 요약에는 어떤 제품에서 이 말이 성립하는지가 없다. 토큰, 부품, 금지를 먼저 정하는 우리 방식은 이 요약의 틀(frameworks)과 겹치기도 한다.

**M2. 긴 글은 아직 필요하다** (*We Still Need Long-Form Copy*)
- 원문. *"Because some things are complex, require trust, and need SEO and AEO benefits."*
- 우리 쪽. `templates/AVOID.md` 3번은 사용자의 말 *"AI티가 나는 과한 정보 줄글은 빠져야 함."* 을 모든 시안에 공통으로 건다. 예외를 적지 않았다.
- 충돌을 약하게 하는 조건. 사용자가 싫다고 한 것은 이미 분명한 것을 덧붙여 설명하는 글이고, 이 요약이 지키자는 것은 복잡하고 믿음이 필요한 내용의 글이다. 같은 글이 아닐 수 있다. 그래도 **소개 페이지에서 가격, 계약, 건강처럼 믿음이 필요한 내용을 줄글로 써도 되는지**는 우리 규칙에 답이 없다.

**M3. 분석을 AI 에 맡기지 않는다** (*Don’t Outsource Analysis to AI*)
- 원문. *"Learn 4 reasons why relying on AI for qualitative analysis can backfire and why critical thinking still matters."*
- 우리 쪽. 이 관측을 포함해 주간 라운드의 분해와 승격 판정은 AI 가 한다. 사람은 규칙 변경을 승인하고 시안을 고른다. 우리 기록이 이 요약을 거든다. `harness/round-prompt.md` 는 "사용자 판정 5건이 모델 추출 1,033항보다 레포를 많이 바꿨다" 고 적는다.
- 충돌을 약하게 하는 조건. 네 가지 이유가 무엇인지 요약에 없다. 그리고 취향 원장은 장치가 스스로 고른 것을 이미 뺀다(`scripts/collect-feedback.mjs` 의 위임 표시).

### 3-2. 같은 방향인 것

확인 편향을 경계한다. 아래 셋은 한 줄 요약이 우리 규칙과 비슷하게 읽힌다는 뜻일 뿐이고 근거를 더하지 않는다.

| 원문 | 우리 쪽 |
|---|---|
| *"Complexity isn’t a design failure — complication is."* (*Complex vs. Complicated*, W46 이 이미 요약만 적었다) | `system/invariants.md` II-1 "밀도를 줄이기 전에 어느 부하인지 정한다". 업무 화면의 복잡함을 실패로 보지 않는다 |
| *"how navigation tabs differ from in-page tabs in UI design"* (*Tabs Used Right*, W45 가 이미 적었다) | `templates/VOCAB.md` 탭 줄 "앱의 큰 구역을 오가면 탭 바. 같은 자리에서 내용 묶음을 바꾸면 탭." |
| *"Neuroinclusive design helps all users by focusing on simplicity, clarity, control, support, and co-creation."* 가운데 조작권(control) | `system/tone-card.md` 10번, 직접 고치는 영역이 화면의 주인공이다. 단 단순함(simplicity)은 바로 위 줄의 II-1 과 부딪힐 수도 있다 |

### 3-3. 우리 규칙에 없는 것

| 요약 | 비어 있는 것 [측정, `system/` `templates/` `steps/` `qa/checklist.json` 검색] |
|---|---|
| *"Neurodivergent users face executive-function, communication, and sensory challenges."* | 신경다양성, 난독, ADHD 관련 규칙 0건. 접근성은 대비, 색만으로 전달하지 않기, 움직임 줄이기까지다 |
| *"Use the 5 key visual design principles — scale, hierarchy, balance, contrast, and Gestalt principles — to objectively critique and improve designs."* (덤 목록, 2025 영상) | 게슈탈트라는 말 0건. 우리 위계 채널 여섯은 크기, 서체와 무게, 색, 여백, 표면, 모션이고 균형(balance)을 재는 칸이 없다 |
| M1 의 사용자마다 달라지는 화면 | 개인화된 화면을 문서로 적거나 검사하는 칸 0건 |
| M2 의 긴 글 | 긴 글이 필요한 때를 가르는 줄 0건 |

나머지 줄(*Analyzing Good Designs: Ritual.com*, *5 Design Principles in Context: Stripe*, 협업과 면접과 여정 영상)은 요약에 우리 규칙과 견줄 진술이 없다.

### 3-4. 인기 목록 자체가 말하는 것

- **[측정] 영상 인기 10줄 가운데 AI 를 제목이나 요약에 단 것은 2줄이다**(*Outcome-Oriented Design*, *Don’t Outsource Analysis to AI*). W52 가 센 글 인기 10줄은 10줄 모두였다.
- **[추론]** W52 까지 적은 "AI 쪽 쏠림" 은 **글에 한정된 말**일 수 있다. 영상 쪽 인기는 실제 사이트 뜯어보기 둘(Ritual, Stripe), 탭, 복잡함, 긴 글처럼 화면을 다룬다. 우리 공백(G5)에 닿는 재료가 글이 아니라 영상에 있다는 W47 의 메모와 같은 쪽이다.
- 경계할 점. 인기를 센 방법이 없고, 목록은 NN/g 가 강좌를 파는 자리이기도 하다. 인기는 옳음의 근거가 아니다.
- 자막을 받는 라운드의 후보 순서 **[추론]**: *Complex vs. Complicated*, *Tabs Used Right*, *We Still Need Long-Form Copy*. 앞 둘은 G5, 셋째는 M2 를 가를 재료다. 이번에는 받지 않았다(기간 밖이고 글 페이지에 전문이 없는 유형이다).

### 3-5. 기존 신호에 대한 영향

- **`local-vs-global-optimization` 에 닿는 진술은 0건이다** [측정, 글 A 전문 기준]. 낱말로 가장 가까운 것은 M1 의 "rather than optimizing for average user needs" 다. 그러나 이것은 평균 사용자 대신 개인에게 맞추자는 말이고, 부분을 따로 최적화한 합이 전체 최적이 아니라는 명제가 아니다. 오히려 개인마다 따로 맞춘 화면은 그 명제가 경고하는 쪽에 가깝다 **[추론]**. 어느 쪽이든 요약이라 재관측으로 세지 않는다. 신호 파일의 다음 선(2027-02-08 무렵)은 바뀌지 않는다.
- `hangul-typesetting` 에 닿는 진술도 0건이다.

---

## L8 판정

- **신선함 [측정].** 새 주장 0건, 새 데이터 0건이다. 이번 주 NN/g 는 디자인 재료를 주지 않았다.
- **포화 [추론].** 연말 목록 글이 3주 이어졌다(12-11 안내서, 12-18 글, 12-25 영상).
- **이식 최소단위 [추론].** 규칙에 옮길 것은 없다. 수집 방법에는 하나 있다. **사이트맵 `lastmod` 로 수정된 항목을 찾는 것**이다. 피드와 색인은 새로 게시된 것만 보여 주고 고친 글은 보여 주지 않는다.
- **트레이드오프 쌍.** 요약 문장이 스스로 드러낸 것만 적는다.
  1. M2, 긴 글을 남긴다. 얻은 것은 복잡한 내용의 설명과 믿음과 검색 노출이다. 포기한 것은 짧아진 주의다(요약의 앞 문장이 *"With attention spans dwindling"* 이라 적는다).
  2. M1, 개인에게 맞는 틀을 정한다. 얻은 것은 사용자마다 맞는 화면이다. 포기한 것은 만들기 전에 화면을 눈으로 확인하고 고르는 일이다(둘째 절반은 우리 추론이고 요약에는 없다).

## L9 적용 가능 모드
- 분해한 주장이 없어 적용할 규칙도 없다. 메모가 닿는 곳만 적는다.
- M1 은 `consumer`, `tool` 의 화면. M2 는 `marketing` 에 무게가 있고 `consumer` 의 믿음이 필요한 화면에도 닿는다. M3 은 산출물이 아니라 장치 자신의 이야기라 모드가 없다. `graphic` 에 닿는 것은 없다.

---

## 4. 기계로 환원 가능한 것, 검출기 후보

없다. 요약만으로 검출기를 만들지 않는다.

---

## 5. 승격 지위

- **승격 대상이 아니다.** 주장 0건이고 `verified: false` 다. 메모 M1~M3 은 관측 근거로 인용하지 않는다. 인용하려면 영상 자막을 받아 따로 관측한다.
- 채널 판정은 W44~W52 와 같다. NN/g 글과 NN/g YouTube 는 같은 채널로 센다 **[추론, 사람 확인 대기]**.

---

## 6. 한계와 실패

- **목록에 링크된 영상 15개는 받지 않았다.** 요약 줄만 읽었다. 게시일도 확인하지 않았다.
- **수정된 영상이 어떻게 바뀌었는지 모른다.** 사이트맵 날짜만 안다. 12-22 보다 앞선 사이트맵이 없어, W52 까지 수정된 글을 놓쳤는지도 이번에 되짚지 않았다.
- 사이트맵의 `lastmod` 는 사이트가 스스로 적는 값이다. 글 A 한 건에서는 JSON-LD `dateModified` 와 날짜가 같았다(12-17).
- **[측정] 인용 대조.** 결과는 아래와 같다.
  - NN/g 원문 인용: 11개 중 11개 일치. 영상 제목 표기 12개도 12개 일치 (공백만 정규화, 굽은 아포스트로피는 원문 그대로 옮겼다)
  - 이 레포 문장과 사용자 말 인용: 8개 중 8개 일치 (굵게와 기울임 표시만 정규화)
- **이해 상충.** 글 A 는 NN/g 가 자기 영상을 알리는 글이고 중간에 AI 강좌 광고가 있다. M3 은 AI 에 분석을 맡기는 일을 말하는데 이 관측을 쓴 것도 AI 다.
- 실패한 요청 없음. 피드, 색인 1쪽, robots.txt, 사이트맵, 글 1건, 영상 1건, curl 6요청 전부 HTTP 200.
