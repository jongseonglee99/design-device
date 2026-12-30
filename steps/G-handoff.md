<!-- /design-device:design 의 단계 파일. 커맨드 본문만 하네스가 펼친다 — 이 파일은 펼쳐지지 않는다.
     그래서 장치 경로는 `<장치>` 로 적는다. 커맨드 본문이 알려 준 절대 경로로 바꿔 쓴다. -->

# G. 빌드 하네스로 인계

디자인은 여기서 끝나고 빌드 하네스가 받는다.

## 먼저: 고른 직후에 어디로 갈지 정한다 (2026-12-30, D-31)

**시안을 고르면 다음 일은 기능이 아니라 옮기기다.** 한 제품이 고른 시안 HTML 에 로그인, 분석, 저장을 바로 붙여 갔다. 한 달이 안 돼 파일이 두 배로 불었고, 화면 코드를 통째로 다시 짜게 됐다.

1. **제품 코드가 어디 있는지 묻고 적는다.** 같은 레포가 아닐 수 있다. `design.config.json` 에 `"product": { "path": "<폴더나 레포>", "stack": "vite-react" }`.
2. **사용자에게 고르게 한다.** 제품 코드로 옮긴다(추천), 시연에만 쓴다, 이 HTML 을 그대로 제품으로 쓴다. 뒤의 둘이면 시안 파일 첫머리에 적는다.
   `<!-- design-device: html-demo 까닭과 날짜 -->` 또는 `<!-- design-device: html-product 까닭과 날짜 -->`. `html-product` 는 화면 코드로 보고 QA 를 한다.
3. **대상 레포의 `CLAUDE.md` 에 한 줄을 넣는다**(그 레포의 규칙대로, 사용자에게 알리고). 장치가 없는 사람과 세션도 읽는 자리는 여기뿐이다.
   `prototypes/ 의 HTML 은 디자인 기준이다. 로그인, 저장, API 같은 기능은 <제품 코드 자리> 에 붙인다.`
4. **시안을 다른 레포로 옮기면 `design.config.json` 과 `docs/design-ledger.md` 도 함께 옮긴다.** 화면만 옮긴 레포에서 훅이 모두 조용해졌다.

기능을 붙이는 세션은 이 문서를 읽지 않는다. 그래서 `hooks/proto-guard.mjs` 가 시안에 서버와 이어지는 코드를 붙이려는 순간 한 번 멈추고, 셸로 고친 것은 턴 끝의 `design-stop.mjs` 가 줍는다.

## 인계

1. **토큰을 스택 형식으로 내보낸다** (승인 `#42 B`) — A 단계가 적어 둔 `stack` 을 쓴다

   ```bash
   # 웹 계열 — 정본이 이미 그 형식이다. :root 블록을 통째로 교체한다
   node <장치>/scripts/emit-tokens.mjs prototypes/tokens.css --stack web

   # RN — theme.ts 를 생성한다
   node <장치>/scripts/emit-tokens.mjs prototypes/tokens.css \
     --stack rn --out src/shared/constants/theme.ts
   node <장치>/scripts/gate.mjs contrast-check src/shared/constants/theme.ts
   ```

   **정본은 `tokens.css` 의 `:root` 하나다.** `theme.ts` 는 생성물이고 머리말에 그렇게 적힌다 —
   거기서 고치면 다음 생성에서 지워지고, 그 사이에 정본과 갈린다(`D-1`).
   생성물도 **반드시 검사한다** — 변환이 대비를 바꾸지 않는다는 보장이 없다.

   그 밖의 스택(`flutter`·`swiftui` 등)은 생성기가 **거절한다.** 토큰을 손으로 옮기고
   그 사실을 `design.config.json` 과 화면 문서에 적는다 — 추측으로 형식을 만들지 않는다.
2. `UI_GUIDE.md` → 대상 레포 `docs/UI_GUIDE.md`
3. **화면 상세 문서 → 대상 레포 `docs/screens/S*.md`**
4. 각 step의 "읽어야 할 파일"에 위 셋의 경로를 넣는다. **그 step 이 건드리는 화면의
   문서를 넣는다** — 전체를 넣으면 읽히지 않는다
5. step의 Acceptance Criteria에 검출 커맨드를 추가한다:
   ```bash
   node <장치경로>/scripts/slop-scan.mjs src --mode <모드>
   node <장치경로>/scripts/contrast-check.mjs src/app/globals.css
   node <장치경로>/scripts/validate-screen.mjs docs/screens/
   node <장치경로>/scripts/measure-render.mjs <렌더 대상> --target .
   ```
   빌드 세션이 디자인 제약을 어기면 AC에서 걸린다

   화면을 만드는 마지막 step 에는 QA 도 넣는다(2026-12-23). 구현이 끝나면 QA 까지가 한 일이다. 절차는 `<장치>/qa/QA.md`.
   ```bash
   node <장치경로>/scripts/gate.mjs qa-walk --url <개발 서버> --target . --ledger docs/qa-ledger.json   # 폰 앱이면 qa-phone --app <가상 폰용 빌드.app 또는 .apk>
   node <장치경로>/scripts/gate.mjs qa-sheet check docs/qa/<화면>.md --ledger docs/qa-ledger.json
   ```
   화면 문서에는 **뒤로 가기 단추가 어디로 가는지**를 적는다. 첫 화면이 아니면 모두 있어야 하고, 두지 않으면 까닭을 `design.config.json` 의 `qa.noBack` 에 적는다.

   > ⚠ **`<장치경로>` 는 펼쳐진 절대 경로를 적는다.** AC 는 **빌드 세션의 셸**이 돌리고
   > 그 셸에 `CLAUDE_PLUGIN_ROOT` 는 **없다**(실측 — `ARCHITECTURE.md` §2).
   > 마크다운 본문의 `${CLAUDE_PLUGIN_ROOT}` 는 하네스가 펼쳐 주지만,
   > **그 글자를 파일에 써 넣으면 펼쳐지지 않는다.**
   >
   > 대신 적히는 것은 **기계별 절대 경로**다. 커밋된 AC 는 다른 기계·CI 에서 깨진다.
   > 지금은 사용자 1인·기기 1대라 성립하고, 소비 레포가 늘면 해결이 필요하다
   > (`docs/DECISIONS.md` 미결 「AC 의 장치 경로」).

   바깥에 주소를 알리는 화면(랜딩, 이벤트)이면 `<장치>/templates/LAUNCH-CHECK.md` 의 줄을 화면 문서나 AC 에 옮긴다. 공유 썸네일, 맞춤 404, 감사 화면처럼 디자인이 필요한데 빠뜨리기 쉬운 것들이다.

6. **인계가 끝나면 장치 레포의 사본을 지운다** (승인 `#35 C`) — 2·3번으로 옮긴 것과 토큰의 정본은
   이제 **대상 레포**다. 장치 레포가 쓰는 곳이 대상 레포가 아니라 `products/` 였다면 그 원본을 지우고,
   `products/<제품>/README.md` 에 「정본은 대상 레포 · 마지막 사본은 커밋 `<sha>`」 만 남긴다.
   **남겨 두면 갈라진다** — control_tower 에서 모션(「3밴드」 vs 「죽임」)·색(「무채색」 vs 「토스형」)이
   두 번 갈렸고, 낡은 쪽이 다음 조언의 근거가 될 뻔했다. `collect-feedback` 이 남은 사본을 보고한다

> **3번이 D-4 가 존재하는 이유다.** 아트보드(HTML)를 읽기 목록에 넣으면 모델이
> 마크업 노이즈를 읽고 *"이 화면의 오류 상태는 무엇인가"* 를 뽑아내기 어렵다.
> 마크다운 화면 문서가 그 자리에 간다. **구속력은 문서가 아니라 배선에서 나온다.**

---
