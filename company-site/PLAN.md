# 2026-12-18 — 승인한 다섯 가지 수정 반영·공개 배포 완료

**다음 재개는 이 기록부터 읽는다.** 사용자가 샘플(`sample-20261218-five-changes` 브랜치)을 보고 "반영해줘"라고 명시적으로 승인했다.

- **반영 내용**: (1) 메인 메뉴 내화보드 → 내화채움보드(SFB-100F), (2) 메인 단열밴드 괄호 (SFBI-110, SFBI-120), (3) 내화채움구조 자재 카드 5개 ＋ 제거·카드 전체 클릭으로 상세 열림(호버 시 제목 밑줄, 하단 안내 "자재를 누르면"으로 변경), (4) 내화실리콘실란트 상세 맨 위 설명을 "공기 중 습기로 경화하며, 보드의 이음매와 관통재 접합부 등 시방에서 지정한 부위를 밀실하게 마감하는 실리콘계 실링제입니다."로 교체, (5) 자재 카드·상세 단열밴드 코드 SFBI-110 · SFBI-120.
- **커밋·배포**: 소스 `361b21ebff7788a3ebfac9b621cbcae20520cceb`, 배포 `ce4428e04ef73c9284fab7fbee8a05d908a80e67`. 공개 주소에서 내화채움보드·SFBI-110, SFBI-120·＋ 제거·실란트 설명·release.json 소스 커밋 확인.
- **확인 완료**: 본사·공장 주소 표기(효행구)는 2026-12-18 사용자가 맞다고 확인했다. 남은 미확인 사항은 최신 ISO 인증서 수령뿐이다(기존 ISO 9001·14001은 2023-06-26 만료로 자료실에서 제외 상태).

---

# 2026-12-03 — 승인한 자료실 개선안 커밋·공개 배포 완료

**다음 재개는 이 기록부터 읽는다.** 사용자가 “좋아 지금 작업한 자료실 커밋하고 배포해줘”라고 명시적으로 승인했다. 아래 마지막 자료실 샘플을 실제 홈페이지에 적용하고 `main`과 `gh-pages`에 커밋·push, 공개 주소까지 검수했다. 아래 기록의 ‘샘플 단계·공개 미반영’은 당시 상태다. **기존 첫 화면은 그대로 유지한다.**

- **공개 링크**: [홈페이지](https://jay-source-2026.github.io/Jay-s-Repository/company-site/), [개선 자료실](https://jay-source-2026.github.io/Jay-s-Repository/company-site/archive.html?v=20261203e1#firestop/recognition).
- **커밋·배포**: 소스 `2ed0251a33ba36267ee52318502b5dc4e905cb0e`, 배포 `6fbbd2c902b61bab51c5fdb42811f87ae5c2c318`. [GitHub Actions 47034359954](https://github.com/JAY-source-2026/Jay-s-Repository/actions/runs/47034359954)의 build·deploy·report-build-status 모두 성공. 후속 기록 커밋은 실행 파일을 바꾸지 않는다.
- **반영 내용**: 분야 4개 메뉴, 굵은 남색 ‘품질인정제도란?’, PC 제목·검색창 같은 줄 배치, 자료 유형·분류 정돈, 자료명과 인정번호 두 줄 표시, 목록 오른쪽 ‘PDF 열기’/‘파일 열기’, 상세 상하단 목록 복귀. 자료 내용·인정번호·PDF는 그대로다.
- **실행 파일**: `archive.html`, 새 `assets/css/archive-layout.css`, `assets/js/pages.js`의 자료실 부분만 변경. CSS·자료실 JS 캐시 `20261203e1`. 샘플의 별도 CSS 경로·noindex 설정 없이 실제 배포 경로로 반영했다. 회사소개·고객지원의 스크립트 기능은 변경하지 않았다.
- **보존 확인**: 최신 원격 소스 `51454bb5bf46dda2cfbbb3ff826f81d53ef51016`에서 작업했다. 승인 샘플 CSS·JS와 동일. 배포 변경은 위 3개 실행 파일과 `release.json`뿐이고 기존 공개 파일 366개는 동일하다. 첫 화면·제품 메뉴·사진·셔터 영상·3D 코드와 자료 JSON·PDF 보존. 공개 첫 화면 SHA-256 `1f8dbf392201ea2e1862fcc1f25ba68c89f086efc1725b0904f67efd74053382` 유지.
- **검수**: 로컬 및 실제 공개 주소에서 1366·1440·1024·390·320폭 가로 넘침 없음. PC·모바일 각각 검색·빈 결과·초기화·분류·페이지 이동·상세·확대/Escape·동일 목록 및 포커스 복귀·PDF 응답·자료 유형 키보드 이동 통과. JS·내부 HTTP 오류 없음. 변경 파일 및 첫 화면·자료 JSON·signature JS/CSS 등 공개 파일 8개는 HTTP 200·패키지 바이트 동일. 실제 기기와 기존 3D 렌더링은 이번에 재검증하지 않았다.
- **검수 기록**: `concepts/archive-publication-review/`의 `local/checks.json`, `live/checks.json`, `preservation-checks.json`, `package-checks.json`, `live-files.json`, `browser-review.mjs`, `package-review.py`. 공개 PC·모바일 캡처는 `live/archive-polished-1366.jpg`, `live/archive-polished-390.jpg`.
- **작업공간·미리보기**: 기존 작업 폴더의 `main`도 최신 원격 이력으로 fast-forward하여 공개 기준과 맞췄다. 기존 첫 화면을 포함한 이전 공개 변경을 되돌리지 않았다. 기존 8000 서버는 계속 `company-site`를 서비스한다. 자료실 편집 미리보기는 https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/archive.html?v=20261203e1#firestop/recognition (private, 소유자 GitHub 로그인 필요). 기존 `concepts/navigation-archive-sample/` 비교 시안은 이력으로 보존한다.
- **백업·다음 작업**: 기존 미커밋 `AGENTS.md`·`PLAN.md`와 갱신 대상 파일은 `.local-backups/doenc-archive-20261203-before/`에 보존하고, 로컬 최신 기록과 원격의 11월 20일 기록을 함께 합쳤다. 기존 원본 자료·미추적 샘플은 보존한다. 별도 작업본 `/tmp/doenc-archive-release-20261203`, 배포 작업본 `/tmp/doenc-archive-pages-20261203`, 패키지 `/tmp/doenc-archive-package-20261203`는 보조 검수 위치이며 최신 근거는 Git 원격과 이 기록이다. 첫 화면 변경 금지, 본사·공장 주소와 최신 ISO 인증서 미확인 사항 유지.

---

# 2026-12-03 — 경쟁업체 자료실 비교 후 마지막 정돈 샘플

**다음 재개는 이 기록부터 읽는다.** 사용자가 https://www.eyecapkorea.com/ko/support/resources 와 마지막으로 비교해 더 세련되게 바꿀 부분을 바꾸자고 요청했다. 실제 공개 자료실의 PC·모바일 화면을 열어 비교한 뒤 **현재 자료실 샘플만** 다듬었다. 기존 첫 화면은 유지한다. 원본 반영·커밋·공개 배포는 하지 않았다.

- **공개 홈페이지**: https://jay-source-2026.github.io/Jay-s-Repository/company-site/ . 공개 기준 소스 `51cb2b5758d744b7077c87e7010f158fa2dbd06f` / 배포 `cf20ec67cc24f679357dfe96260d9fe3386410bf`. 이번 작업은 이 고정 기준의 샘플에만 적용했다. 원래 로컬 홈페이지는 공개본보다 이전이므로 그대로 배포하지 않는다.
- **최신 샘플**: https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/concepts/navigation-archive-sample/?page=archive&version=sample&v=20261203d1 . 상단 ‘이전 샘플 / 다듬은 샘플’로 이번 수정 직전 상태와 비교한다. 기존 첫 화면 링크는 공개 기준 원본 그대로다. private 포트이며 작업공간 소유자 GitHub 로그인 필요. 마지막 인증 외부 응답 HTTP 200.
- **비교 판단**: 참고 사이트는 큰 안내 제목·검색창·문서 유형 필터·간결한 행 목록과 명확한 다운로드 동작을 사용한다. 우리 자료실에서는 간결한 목록과 명확한 원문 동작을 참고했다. 기존 분야 4개, 자료 유형·세부 분류, 문서 상세·확대·검색·페이지 기능 및 진한 남색 계열을 유지했다. 참고 사이트의 문서·로고·카피·코드를 가져오지 않았다. 참고 캡처와 URL/시각은 `review/eyecap-*`에 저장했다.
- **변경**: 넓은 PC에서 분야 제목과 검색창을 같은 줄에 놓아 목록을 약 46px 위로 올렸다(1366폭 첫 행 y=462). 좁은 화면은 제목→검색→자료 유형→세부 분류 순서다. 목록 제목 PC 16px·모바일 15px, 인정번호는 아래 보조 줄 유지. 표 머리글의 회색 바탕을 흰색과 가는 선으로 정리했다. 등록일 다음 맨 오른쪽에 **‘PDF 열기’/‘파일 열기’**를 배치하고 반복된 작은 테두리 버튼을 간결한 링크로 바꿨다(누름 영역 최소 44px). 파일은 실제 원문 새 창 열기이며 내려받기라고 오표기하지 않는다. 호버 밑줄이 인정번호까지 번지던 CSS도 정리했다. **‘품질인정제도란?’의 큰 글자·굵기 700·진한 남색은 유지**했다.
- **변경 파일·비교 기준**: `concepts/navigation-archive-sample/archive-main.html`, `archive-sample.css`, `prepare.py`, `review-shell.js`, `index.html`. 스타일·자료실 JS 캐시 `20261203d1`. 수정 직전 HTML/CSS/JS 등은 `review/before-final/`에 저장했다. `prepare.py`가 `snapshot/archive-before-final.html`을 별도 CSS/JS 기준으로 만들어 현재 샘플과 독립적으로 비교한다. 과거 `archive-before-polish.html`도 보존한다. 자산 심볼릭 링크 의존성은 아래 기록과 같다.
- **최신 대화용 비교**: `/workspaces/Jay-s-Repository/company-site/concepts/navigation-archive-sample/review/archive-final-comparison.html` (약 316KB). 실제 PC 1366×768·모바일 390×1100의 직전/수정 후 화면이며 요청한 품질인정제도 메뉴도 포함한다. `archive-final.template.html`과 `python3 company-site/concepts/navigation-archive-sample/build-polish-comparison.py archive-final`로 생성한다. 아래의 `archive-polish-comparison.html`, `comparison.html`은 과거 이력이다.
- **검수**: `review/final-checks.json`, `final-preservation-checks.json`, `final-comparison-checks.json`. 1366·1440·1024·390·320폭 가로 넘침 없음, PC/모바일 자료실 검색·빈 결과·초기화·분류·페이지 이동·상세·확대/Escape·목록/포커스 복귀·PDF 응답·자료 유형 키보드 이동 통과. 내부 HTTP·JS 오류 없음. 실제 렌더를 확인했고 기계 디자인 검사 탐지 없음. 비교 화면 전후·PC/모바일 전환 및 1100·390·320폭 확인. 원본 홈페이지 주요 6개 파일, 샘플 첫 화면·signature.js, 자료 JSON 해시 보존 확인. 첫 화면 3D와 실제 기기는 이번에 재검증하지 않았다.
- **미리보기·다음 단계**: 기존 8000 서버를 계속 사용. 재개 시 포트 확인 후 비어 있을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`. 사용자의 후속 피드백에서 이어가며 샘플 제작 지시를 공개 반영 승인으로 해석하지 않는다. 첫 화면 변경 금지, 기존 원본·미커밋 작업 보존. 본사·공장 주소와 최신 ISO 인증서는 기존 미확인 사항으로 남는다.

---

# 2026-12-03 — 기존 첫 화면 유지 확정, 자료실 샘플만 소폭 다듬기

**추가 반영 — 자료실 메뉴 문구·강조:** 사용자 요청으로 최신 자료실 샘플의 ‘품질인정제도’를 **‘품질인정제도란?’**으로 변경했다. 다른 메뉴와 같은 크기(PC 16px / 모바일 14px), 굵기 700, 진한 남색 `#17324b`로 조정했다. 링크는 기존 `regulation.html` 그대로. `archive-main.html`, `archive-sample.css`, `prepare.py`와 파생 샘플에 적용했으며 CSS 캐시는 `20261203c2`. PC 1366·모바일 390/320에서 문구·가로 넘침·렌더 오류 확인 완료(`review/regulation-label-render.json`, `regulation-label-*.png`). 이 변경은 현재 동작 샘플에서 확인한다. 아래 `archive-polish-comparison.html` 캡처는 이 메뉴 문구 변경 전 이력이다. 첫 화면·작업 원본·공개 홈페이지는 계속 미변경이다.

**다음 재개는 이 기록부터 읽는다.** 최신 사용자 지시: “첫 화면 샘플은 새로만든게 너무 안좋다 그냥 내가 만들어놓은거 그대로 가자 변경하지마. 그리고 자료실은 방향성 괜찮으니 조금만 더 세련되게 다듬어줘”. **첫 화면 변경은 진행하지 않는다.** 아래의 두 첫 화면 시안은 승인된 디자인이 아니다. 자료실의 기존 샘플 구조를 유지한 작은 수정만 했으며, 원본 반영·커밋·공개 배포는 하지 않았다.

- **공개 홈페이지**: https://jay-source-2026.github.io/Jay-s-Repository/company-site/ . 공개 기준 소스 `51cb2b5758d744b7077c87e7010f158fa2dbd06f` / 배포 `cf20ec67cc24f679357dfe96260d9fe3386410bf`를 유지한다. 오래된 원래 로컬 홈페이지를 그대로 배포하지 않는다.
- **최신 자료실 샘플**: https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/concepts/navigation-archive-sample/?page=archive&version=sample . 이제 기본 진입도 자료실이다. 상단 **이전 샘플 / 다듬은 샘플**로 이번 수정 전후를 비교하고, ‘기존 첫 화면’ 링크는 수정 없는 공개 기준 첫 화면으로 연결한다. 포트는 private, 작업공간 소유자의 GitHub 로그인 필요. 인증 외부 요청 HTTP 200 확인.
- **첫 화면 보존**: 실제 작업 원본은 계속 미변경. 샘플 안에만 적용했던 `home-sample.css` 참조와 `signature.js` 키보드 변경도 제거했다. 샘플 `snapshot/index.html` 및 `assets/js/signature.js`는 공개 기준 파일과 바이트 해시가 같다. 거절된 CSS·이전 비교 이미지는 이력으로만 남아 있고 활성 미리보기에서 사용하지 않는다.
- **자료실 수정**: 왼쪽 분야 메뉴·자료 유형 탭·검색·분류·문서 목록 구조는 유지했다. 제목/목록 글자 굵기와 인정번호 자간, 분류 여백을 조정하고 중복 구분선을 줄였다. 검색창과 검색 버튼을 연결하고, PDF 버튼을 옅은 배경과 가는 테두리로 정리했다. 행 호버·키보드 포커스 시 해당 행이 보이며 자료명만 밑줄을 표시한다. 상세 제목의 굵기·자간과 모바일 간격도 소폭 조정했다. 문서 내용·인정번호·자료 건수·PDF는 그대로다.
- **파일 및 수정 전 기록**: `concepts/navigation-archive-sample/archive-sample.css`, `prepare.py`, `review-shell.js/css`, `index.html`. 수정 전 CSS·prepare·미리보기 파일은 `review/before-polish/`. `prepare.py`는 공개 원본 첫 화면과 개선 자료실·이전 자료실 샘플을 재생성한다. 변경 없는 자산은 이전 `menu-quiet-sample/snapshot/assets/`를 상대 심볼릭 링크로 참조하므로 함께 보존한다.
- **대화용 비교**: `/workspaces/Jay-s-Repository/company-site/concepts/navigation-archive-sample/review/archive-polish-comparison.html` (약 310KB). 실제 브라우저 PC 1366×768·모바일 390×1100 캡처로 이번 자료실 수정 전후만 표시한다. 템플릿 `archive-polish.template.html`, 생성 `build-polish-comparison.py`. 이전 `comparison.html`은 거절된 첫 화면도 들어 있는 과거 이력이므로 최신 결과로 보여 주지 않는다.
- **검수**: `review/polish-checks.json`, `preservation-checks.json`, `polish-comparison-checks.json`. 자료실 1366·1440·1024·390·320폭 가로 넘침 없음. PC/모바일 검색·빈 결과·초기화·분류·페이지 이동·문서 상세·확대/Escape·목록 및 포커스 복귀·PDF 응답·자료 유형 키보드 이동 통과. JS/내부 HTTP 오류 없음. 비교 화면 1100·390·320폭 및 PC/모바일·수정 전후 전환 통과. 기계 디자인 검사 탐지 없음. 작업 원본 주요 6개 파일과 자료 데이터 해시 동일. 첫 화면 기능·3D는 변경하지 않았으며 이번에 다시 검수하지 않았다.
- **미리보기 서버**: 기존 포트 8000 서버를 사용했다. 재개 시 확인 후 비어 있을 때만 저장소 루트에서 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site` 실행. 다른 서비스 종료·중복 실행 금지.
- **다음 작업**: 이 자료실 샘플의 피드백에 따라 이어간다. 사용자가 만든 첫 화면은 그대로 유지한다. 현재는 로컬 저장만 완료했으며 실제 자료실 반영·공개 배포 승인으로 해석하지 않는다. 본사·공장 주소 확인과 최신 ISO 인증서 수령은 기존 미확인 사항이다.

---

# 2026-12-03 — 첫 화면 메뉴 재구성·자료실 인터페이스 새 샘플, 원본 미반영

**다음 재개는 이 기록부터 읽는다.** 사용자가 이전 메뉴 정돈안은 “메뉴 구성과 버튼들이 너무 밋밋”하다고 했고, 다른 방향의 첫 화면과 “AI티” 나는 자료실 메뉴·인터페이스를 점검해 샘플을 요청했다. 아래 이전 정돈안을 확정안으로 취급하지 않는다. **이번에도 샘플 제작만 진행했고 실제 반영·커밋·배포 승인은 받지 않았다.**

- **공개 홈페이지**: https://jay-source-2026.github.io/Jay-s-Repository/company-site/ . 기준 소스는 아래와 같은 공개 `51cb2b5758d744b7077c87e7010f158fa2dbd06f` / 배포 `cf20ec67cc24f679357dfe96260d9fe3386410bf`. 이번에 공개 `archive.html`이 기준 사본과 일치함을 확인했다. 오래된 원래 로컬 홈페이지 파일을 그대로 배포하지 않는다.
- **새 샘플**: https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/concepts/navigation-archive-sample/ . 자료실 바로 보기: 같은 주소에 `?page=archive`. 상단의 **첫 화면 / 자료실**, **기존 공개본 / 새 샘플**로 전환한다. 이전 `menu-quiet-sample/`과 공개 홈페이지를 보존했다. 포트는 private이므로 작업공간 소유자의 GitHub 로그인 필요. 마지막 인증 외부 확인 HTTP 200.
- **첫 화면**: 기존 좌우 배치·슬로건·제품 사진을 유지하고 ‘내화채움구조 / 셔터’를 전환하는 큰 버튼으로 재구성. 선택한 분야의 제품만 아래에 표시하며 제품명/모델명은 두 줄, 눌림·호버·선택 상태를 배경과 테두리로 구분한다. 시뮬레이션 버튼은 파랑, 회사소개는 테두리가 있는 보조 버튼. 반복 발광 없음. 셔터 3분류·9개 사진은 유지. 기존 키보드 ArrowDown 동작이 새 탭 구성에서도 보이도록 해당 분야를 먼저 활성화한 뒤 제품으로 포커스를 옮긴다.
- **자료실 점검·개선**: 분야명 반복, 숨은 분야 이동, 길게 붙은 자료명·인정번호, 클릭할 수 없는 ‘파일’ 표시를 개선. PC는 왼쪽에 분야 4개와 품질인정제도 링크, 모바일은 상단 분야 메뉴. 자료 유형은 ‘인정서 / 홍보자료 / 기타자료’로 짧게 표시. 제목과 인정번호를 두 줄로 나누고 목록에서 PDF를 직접 연다. 파일이 없는 항목은 ‘준비 중’. 문서 상세에서는 상단·하단 모두 목록으로 돌아갈 수 있다. 등록일은 PC 목록과 상세에서 유지하며 모바일 목록은 제목·번호·PDF를 우선 표시한다.
- **자료 보존**: `archive.json` 및 문서 원본·미리보기는 변경하지 않았다. 인정서 60/1/6건 등 기존 목록·분류·정렬·검색·원문 확대·목록 복귀 상태는 유지한다. 기술 조건·제품명·인정번호를 새로 작성하지 않았다. 제목에서 앞의 인정번호를 떼어 아래에 별도 표시하는 UI 변경이다.
- **파일**: `concepts/navigation-archive-sample/`의 `home-sample.css`, `archive-main.html`, `archive-sample.css`, `review-shell.css/js`, `prepare.py`. `snapshot/`은 파생 사본으로 Git 제외. 용량 때문에 변경 없는 사진·PDF·CSS·폰트·데이터 디렉터리는 이전 `menu-quiet-sample/snapshot/assets/`를 상대 심볼릭 링크로 참조하고 HTML·JS는 독립 사본이다. 기존 샘플 폴더를 지우면 자산 링크가 끊기므로 함께 보존한다. `prepare.py`로 재생성 가능. 용량 부족 때 삭제한 것은 이번 작업의 미완성 `navigation-archive-sample/snapshot/` 복사본뿐이다.
- **대화용 비교 화면**: `/workspaces/Jay-s-Repository/company-site/concepts/navigation-archive-sample/review/comparison.html`. 실제 새 샘플과 공개 기준 사본을 같은 PC 1366×768·모바일 390×1100에서 촬영했다. 자료실이 먼저 보이며 첫 화면·자료실 / PC·모바일 / 새 샘플·기존 공개본 전환 가능. 약 682KB. Visualize 스킬로 표시한다.
- **검수**: `review/checks.json`. PC 1366·1440·1024, 모바일 390·320에서 가로 넘침 없음. 첫 화면 제품 5개·셔터 9개 선택, 키보드 분야 전환 확인. PC/모바일 자료실 분류·페이지 2·문서 열기·확대/Escape·동일 목록 및 포커스 복귀·인정번호 검색·검색 결과 없음·초기화·PDF 응답과 헤더·셔터 6/4/2건·매뉴얼 2건·파일 미등록 상태·자료 유형 키보드 이동 통과. 샘플 내부 HTTP 오류·JS 오류 없음. WebGL을 끈 브라우저로 UI를 확인했으므로 기존 3D 렌더링과 실제 기기는 재검증하지 않았다. 변경 파일의 Impeccable 기계 검사에서 탐지 항목 없음(디자인 판정과 별개).
- **저장·다음 작업**: 로컬 저장만 했으며 원본 메인 주요 파일 해시와 자료실 데이터 해시는 기존과 같다. 사용자에게 새 두 샘플을 보여 주고 피드백에 따라 조정한다. 공개 적용 요청이 오면 최신 공개 소스와 로컬 기록의 차이를 먼저 정리한다. 본사·공장 주소와 최신 ISO 인증서는 기존 미확인 사항으로 남는다.

---

# 2026-12-03 — 메뉴 정돈안 동작 샘플 제작, 원본·공개 홈페이지 미반영

**다음 재개는 이 기록부터 읽는다.** 사용자가 “메뉴정돈 진행해서 샘플로 먼저 보여줘”라고 요청했다. 메뉴 정돈안의 **샘플 제작**을 선택했으며 실제 홈페이지 반영·커밋·배포는 승인하지 않았다. 아래 12월 2일의 ‘아직 선택하지 않았다’는 당시 기록이다.

- **공개 홈페이지**: https://jay-source-2026.github.io/Jay-s-Repository/company-site/ . 실제 공개본은 이전 로컬 기록보다 최신이었다. `release.json`의 소스는 `51cb2b5758d744b7077c87e7010f158fa2dbd06f`, 공개 브랜치 기준 `cf20ec67cc24f679357dfe96260d9fe3386410bf`. 공개 메인의 셔터 3개 분류·제품 표기(단열밴드 SFBI-120)·시뮬레이션 버튼을 샘플 기준으로 유지했다. 공개 index의 SHA-256과 샘플 기준 index가 일치함을 확인했다. **기존 작업공간 index는 이 공개본보다 이전이므로 그대로 배포하면 안 된다.**
- **새 샘플 주소**: https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/concepts/menu-quiet-sample/ . 상단 ‘기존 화면 / 메뉴 정돈안’으로 같은 페이지의 스타일을 전환한다. 제품·셔터 메뉴를 실제로 눌러볼 수 있다. 기존 `/` 미리보기 주소는 바뀌지 않은 옛 편집본이므로 수정 샘플로 안내하지 않는다.
- **샘플 변경 범위**: 첫 화면의 기존 좌우 배치·슬로건·제품 사진을 유지. 영어 장식 문구와 제품 뒤 장식 빛을 숨기고, 반복 메뉴 상자를 구분선으로 정리. 제품명/모델명을 두 줄로 구분하고 글자·행간 조정. 셔터 3개 분류와 하위 메뉴는 그대로 접고 펼침. 시뮬레이션 버튼의 반복 발광을 없애고 차분한 색으로 정리. 다른 섹션과 제품·영상·3D 코드는 공개본 그대로다.
- **작업 파일**: `concepts/menu-quiet-sample/`의 `index.html`, `review-shell.css/js`, `menu-quiet.css`. `snapshot/`은 공개 브랜치의 HTML·배포 자산 361개를 추출한 독립 사본이며 이 샘플 폴더의 `.gitignore`로 제외한다. `prepare.py`로 재생성할 수 있고 `source.json`에 고정 커밋과 원본 파일 해시를 저장했다. 재생성은 `python3 company-site/concepts/menu-quiet-sample/prepare.py`.
- **대화에서 바로 보여 줄 화면**: `/workspaces/Jay-s-Repository/company-site/concepts/menu-quiet-sample/review/comparison.html`. 메뉴 정돈 샘플이 먼저 보이고 ‘기존 공개본’과 PC/모바일로 전환한다. 새 샘플의 실제 브라우저 캡처이며 12월 2일의 이전 시안을 재사용한 이미지가 아니다. Visualize 스킬에 따라 대화에 표시한다.
- **검수**: `review/checks.json`, `quiet-1366/1440/1024/390/320.png`와 비교 캡처. 5개 폭에서 가로 넘침·누락 이미지·JS 오류·샘플 내부 HTTP 오류 없음. PC/모바일 각각 제품 5개와 셔터 사진 9개 선택, 셔터 분류 Enter 조작, 기존/정돈 스타일 전환, 시뮬레이션 링크 확인. 메뉴 검수용 브라우저에서는 WebGL을 껐으므로 3D 렌더링·실제 기기는 재검증하지 않았다. 샘플의 3D 기능 코드를 끈 것은 아니다. Impeccable 변경 파일 검사 결과 없음.
- **접속 상태**: 포트 8000 서버는 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`. 해당 포트는 **private**이므로 작업공간 소유 GitHub 계정으로 로그인한 브라우저에서 열어야 한다. 마지막 검수에서 인증한 외부 샘플 요청 HTTP 200 확인. 서버 재시작 직후 일시적으로 외부 404가 발생했다가 정상화되었으므로 내부 응답만으로 외부 접속을 단정하지 않는다. 포트를 공개로 바꾸지 않았다.
- **보존·저장 상태**: 원래 `company-site/index.html`·`signature.css`·`home.css`·`signature.js`는 12월 2일 저장 해시와 일치. 새 샘플과 재개 기록은 로컬 저장 상태이며 커밋·push·공개 배포하지 않았다. 다른 기존 미커밋 파일과 원본 자료를 보존했다.
- **다음 순서**: 샘플에 대한 사용자 의견을 받아 그 부분만 조정. 실제 반영 요청이 오면 최신 공개 소스와 로컬 변경을 먼저 대조한 뒤 적용한다. 본사·공장 주소 표기 확인과 최신 ISO 인증서 수령은 기존 미확인 사항이다.

---

# 2026-12-02 — 기존 홈페이지 디자인 개선 비교 시안 저장, 원본 미반영·작업 중단

**다음 재개는 이 기록부터 읽는다.** 사용자는 오늘 작업을 여기서 마치고, 내일 또는 이후 “홈페이지 작업 시작하자”라고 하면 오늘 진행한 내용과 비교 시안을 먼저 보여 달라고 요청했다. 아직 수정안을 선택하거나 실제 홈페이지 반영을 승인하지 않았다.

- **공개 홈페이지**: https://jay-source-2026.github.io/Jay-s-Repository/company-site/ — 마지막 공개 배포 기록은 아래 2026-11-19 d1·e1·e2다. 오늘 홈페이지 실행 파일 변경·커밋·push·공개 배포는 하지 않았다. 아래의 기존 제품 메뉴·사진·방화셔터 영상/인정서·3D 시공 소개를 유지한다. 오늘 공개 서버의 배포 상태를 새로 검증한 것은 아니다.
- **확정된 작업 방향**: 사용자는 “내가 만들어놓은 홈페이지 기반에서 디자인을 조금씩 수정”하고, “디자인들을 AI티가 안나게” 바꾸고 싶다고 했다. 전체 초기화·재제작은 금지다. 또한 **“바로 수정하지말고 수정 예시를 보여줘”**라고 명시했다. 재개 시에도 먼저 시안을 보여 주고 의견을 받은 뒤 정해진 부분만 반영한다.
- **오늘 한 일**: 공식 Impeccable 스킬을 `/home/codespace/.codex/skills/impeccable/`에 설치했고, 기존 사이트 보존 원칙을 `company-site/PRODUCT.md`에 기록했다. Impeccable의 init은 제품/작업 기준을 등록하는 설정이며 사이트를 초기화하는 작업이 아니다. 별도 디자인 시스템 문서나 새 사이트를 만들지 않았다.
- **비교 시안**: 저장소 루트 `design-previews/doenc-20261202/`에 현재 메인 첫 화면과 두 가지 수정 예시를 저장했다. 브라우저 메모리에만 스타일·배치를 적용해 촬영했으며 홈페이지 HTML·CSS·JS에는 반영하지 않았다. 실제 기존 제품 이미지, 슬로건, 메뉴 항목을 사용했다.
  - **현재 화면**: `current-desktop.jpg`, `current-mobile.jpg`.
  - **메뉴 정돈**: `quiet-desktop.jpg`, `quiet-mobile.jpg`. 기존 좌우 배치를 유지하고 작은 영어 장식 문구·반복되는 제품 메뉴 상자를 줄이며, 구분선·글자 크기·버튼 강조를 정리한 안.
  - **제품 중심**: `product-desktop.jpg`, `product-mobile.jpg`. 제품 메뉴를 왼쪽 설명 아래로 모으고 오른쪽 제품 이미지에 공간을 더 준 안. 모바일은 설명→제품 이미지→메뉴 순서.
  - 에이전트는 작은 변화로 시작하기에 **메뉴 정돈안**을 추천했다. **사용자는 아직 어느 안도 선택하지 않았다. 추천을 승인으로 취급하지 않는다.**
- **다음 대화에서 보여 줄 비교 화면**: `/workspaces/Jay-s-Repository/design-previews/doenc-20261202/doenc-design-comparison.html`. 이미지가 포함된 약 443KB의 대화용 HTML 조각으로, 현재/메뉴 정돈/제품 중심과 PC/모바일을 전환할 수 있다. 공개 홈페이지의 새 페이지가 아니다. Visualize 스킬을 읽고 이 파일을 대화에 표시한다. 표시가 불가능하면 같은 폴더의 비교 JPG를 사용한다. 시안을 다시 만들거나 원본 홈페이지를 바꿀 필요는 없다.
- **재현 자료·검수**: `proposal-styles.json`에 두 안의 CSS, 제품 중심안의 브라우저 DOM 이동 설명, 원본 주요 파일 SHA-256을 저장했다. `checks.json`은 PC 1366×768·모바일 390×1100 촬영에서 제품 이미지 로드, 메뉴 버튼 11개 표시, 가로 넘침·JS 오류 없음. `comparison-checks.json`은 비교 화면의 시안 전환·PC/모바일 전환과 1100/390폭 검수다. 실제 기기나 홈페이지 전체 기능 검수가 아니다. 원본 `index.html`·`signature.css`·`home.css`·`signature.js`는 저장한 해시와 일치한다.
- **저장 상태**: 시안 폴더와 `PRODUCT.md`는 작업공간에 저장된 미커밋 파일이다. 이 재개 기록과 루트 `AGENTS.md` 안내만 추가로 수정했다. Git 커밋·공개 배포 완료 또는 별도 전체 백업으로 표현하지 않는다. 기존 원본 자료와 다른 미커밋 파일은 보존한다.
- **미리보기**: 이번 시안 촬영용 서버는 종료했다. 대화용 비교 화면은 서버 없이 볼 수 있다. 다음 재개 때 기존 홈페이지 미리보기가 필요하면 포트 8000을 먼저 확인하고, 비어 있을 때만 저장소 루트에서 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`를 실행한다. 기존 편집용 주소: https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=off . 다른 서비스를 종료하거나 중복 서버를 띄우지 않는다.
- **다음 순서**: 공개 링크 안내 → 기존 기능·자료 보존 상태와 오늘의 디자인 개선 방향 설명 → 저장된 비교 화면 표시 → 사용자 의견에 따라 수정 대상 결정. 단순 재개만으로 편집·배포를 시작하지 않는다. 기존 미확인 사항인 본사·공장 주소 표기와 최신 ISO 인증서 수령은 그대로 남아 있다.

---

# 2026-11-20 — c1 커밋·공개 배포 완료 (메인 ‘셔터’ 메뉴 3묶음)

**현재 공개 홈페이지는 이 상태다.** 아래 c1을 사용자 지시로 `main`에 합쳐(작업 브랜치 `claude/shutter-menu-c1` fast-forward) push, 기존 `gh-pages`로 공개 배포했다. 아래 c1 기록의 ‘main 미반영·공개 배포 전’은 당시의 과거 상태다. 클라우드 세션에서 배포했다.

- **링크**: [메인](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=off).
- **커밋·배포**: 소스 `51cb2b5758d744b7077c87e7010f158fa2dbd06f`, 배포 `cf20ec67cc24f679357dfe96260d9fe3386410bf`. 패키지 360개 파일. gh-pages 변경은 `index.html`·`release.json`뿐. `concepts/`는 그대로. 패키지와 배포 트리는 `concepts/` 외 동일.
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리킴. 공개 주소 PC 1366×768·1440×900·1024×768·모바일 390에서 제목 ‘셔터’, 묶음 ‘스크린 방화셔터·철재 방화셔터·기타 셔터’, 철재 방화셔터 묶음 → 철재 방화셔터 선택 시 철재 사진, 내풍압셔터 선택 시 기타 셔터 열림, 메뉴와 아래 줄 겹침·가로 넘침·JS 오류 없음. 실제 기기는 미확인.
- **남은 기존 사항**: 본사·공장 주소 표기 확인, 최신 ISO 인증서 수령. 메인의 ‘방화셔터 상세 페이지 보기’ 버튼·소개 문장·첫 화면 맨 아래 줄의 ‘방화셔터’ 문구는 그대로(필요하면 ‘셔터’로).

---

# 2026-11-20 — 메인 첫 화면 ‘방화셔터’ → ‘셔터’, 셔터 메뉴 3묶음(스크린 방화셔터·철재 방화셔터·기타 셔터) (c1, 미리보기)

**최신 편집 상태다. 작업 브랜치 `claude/shutter-menu-c1`에만 커밋·push, `main` 미반영·공개 배포 전(공개는 b1).** 사용자 지시.

- **제목**: 메인 첫 화면 제품 메뉴의 ‘방화셔터’ 제목 버튼 → ‘셔터’. 화면에 안 보이는 접근성 이름(제품 둘러보기 영역·셔터 사진 회전 보기·셔터 제품)도 ‘셔터’로 맞춤. 제목 옆 ‘방화셔터 상세 페이지 보기’ 버튼, 왼쪽 소개 문장(…내화벽체와 방화셔터까지), 첫 화면 맨 아래 줄(내화채움구조 · 내화구조 · 방화셔터), 아래 방화셔터 영상·인정서 구간, 상단 메뉴는 그대로.
- **메뉴 묶음**: 기존 스크린셔터/기타셔터 2묶음 → 3묶음. ① 스크린 방화셔터(일반 스크린 방화셔터·대형 스크린 방화셔터·와이어 권취형 방화셔터, 그대로) ② 철재 방화셔터(하위: 철재 방화셔터 1개 — 기존 기타셔터에서 옮김) ③ 기타 셔터(내풍압셔터·단열셔터·방범셔터(파이프 이중)·방범셔터(웨이브)·제연셔터, 그대로). 화살표 펼침·한 번에 한 묶음만 열림·사진 전환 동작은 그대로(`signature.js` 수정 없음, 묶음 키 `screen`·`steel`·`other`).
- **파일**: `index.html`만. CSS·JS 캐시 그대로.
- **검수**: 로컬 PC 1366×768·1440×900·1024×768·모바일 390에서 3묶음·하위 메뉴, 철재 방화셔터 묶음 → 철재 방화셔터 선택 시 철재 사진, 내풍압셔터 선택 시 기타 셔터 열림·사진 전환, 메뉴가 첫 화면 아래 줄과 겹치지 않음, 가로 넘침·JS 오류 없음. 1366×768에서 기타 셔터를 펼치면 사진 영역이 묶음 하나만큼 더 작아짐(기존 동작과 같은 방식).
- **수정 전 로컬 백업**: `.local-backups/doenc-20261120-c1-before/`.

---

# 2026-11-20 — b1 커밋·공개 배포 완료 (품질인정제도 → 자료실 메뉴, 내화구조 기타자료 삭제, 내화구조 페이지 상단 삭제)

**현재 공개 홈페이지는 이 상태다.** 아래 b1을 사용자 지시로 `main`에 합쳐(작업 브랜치 `claude/menu-archive-b1` fast-forward) push, 기존 `gh-pages`로 공개 배포했다. 아래 b1 기록의 ‘main 미반영·공개 배포 전’은 당시의 과거 상태다. 클라우드 세션에서 배포했다.

- **링크**: [메인](https://jay-source-2026.github.io/Jay-s-Repository/company-site/), [사업영역 내화구조](https://jay-source-2026.github.io/Jay-s-Repository/company-site/business-fireproof.html), [자료실 내화구조](https://jay-source-2026.github.io/Jay-s-Repository/company-site/archive.html#fireproof), [품질인정제도](https://jay-source-2026.github.io/Jay-s-Repository/company-site/regulation.html).
- **커밋·배포**: 소스 `e2d317016a1ee73b6ea7847783ac8629ea4194c9`, 배포 `0906bd99fb7137154a762d7e2b7fbd3fc7d3523f`. 패키지 360개 파일. gh-pages 변경은 HTML 9개·`archive.json`·`pages.js`·`shutter-videos.js`·`release.json`. `concepts/`는 그대로. 패키지와 배포 트리는 `concepts/` 외 동일.
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리킴. 공개 주소 PC 1366·모바일 390에서 메뉴(사업영역 4개, 자료실 5개: 맨 아래 품질인정제도), 사업영역 탭 4개, 내화구조 페이지 첫 구간 ‘주요 시공 현장’(2002년 문구·tunnel-a 사진 없음, 가로 넘침 없음), 자료실 내화구조 기타자료 0건, 품질인정제도 위치 ‘HOME / 자료실 / 품질인정제도’, JS 오류 없음. 실제 기기는 미확인.
- **남은 기존 사항**: 본사·공장 주소 표기 확인, 최신 ISO 인증서 수령. `regulation.html` 안내 카드의 ‘인정서별 시공방법’ 문구, 내화채움구조 페이지 본문의 ‘품질인정제도’ 바로가기 버튼은 그대로.

---

# 2026-11-20 — 품질인정제도 메뉴를 자료실로 이동·자료실 내화구조 기타자료 삭제·내화구조 페이지 상단 소개 삭제 (b1, 미리보기)

**최신 편집 상태다. 작업 브랜치 `claude/menu-archive-b1`에만 커밋·push, `main` 미반영·공개 배포 전(공개는 a3).** 사용자 지시 3건.

- **메뉴 이동**: 9개 페이지(index·about·archive·business 4종·regulation·support)의 PC 상단 메뉴와 모바일 메뉴에서 ‘품질인정제도’를 사업영역 아래에서 빼고 자료실 맨 아래(설계소프트웨어 다음)로 옮김. 사업영역 4개 페이지 상단 탭(내화채움구조·내화구조·방화셔터·설계소프트웨어)에서도 품질인정제도 탭 삭제. `regulation.html` 위치 표시(breadcrumb)는 ‘HOME / 자료실 / 품질인정제도’로. 내화채움구조 페이지 본문 아래 ‘품질인정제도’ 바로가기 버튼은 메뉴가 아니라 그대로 둠.
- **자료실 내화구조 › 기타자료**: 유일한 게시물 ‘[목업] 지하 통신구 방화벽’(2022-02-09, 사진 3장)을 `assets/data/archive.json`에서 삭제 → ‘등록된 자료가 없습니다.’(0건). 탭은 유지. 사진 원본 `assets/media/archive/fireproof/telecom-mockup-1~3.jpg`는 보존(더 이상 화면에 연결되지 않음).
- **사업영역 내화구조 페이지**: 맨 위 ‘2002년부터 지하구 방화벽을 시공했습니다.’ 문구·설명과 오른쪽 사진(`tunnel-a.jpg`, 원본 보존) 구간 삭제 → 탭 바로 아래가 ‘주요 시공 현장’. 상단 제목 아래 한 줄 소개(지하 전력구, 통신구, 공동구를…)는 그대로.
- **캐시**: archive.json `20261120b1`(pages.js·shutter-videos.js 안), pages.js `20261120b1`(about·archive·support), shutter-videos.js `20261120b1`(index).
- **검수**: 로컬 PC 1366·모바일 390에서 메뉴 구성(사업영역 4개, 자료실 5개), 내화구조 페이지 첫 구간 ‘주요 시공 현장’·가로 넘침 없음, 자료실 내화구조 기타자료 0건, JS 오류 없음.
- **수정 전 로컬 백업**: `.local-backups/doenc-20261120-b1-before/`.

---

# 2026-11-20 — a1~a3 커밋·공개 배포 완료 (‘인정서별 시공 시뮬레이션 보기’ 버튼)

**현재 공개 홈페이지는 이 상태다.** 아래 a1(문구 ‘인정서별 시공 시뮬레이션 보기’·밝은 파랑·재생 아이콘·테두리 퍼짐), a2·a3(크기 축소)을 사용자 지시로 `main`에 합쳐(작업 브랜치 `claude/hero-sim-button-a1` fast-forward) push, 기존 `gh-pages`로 공개 배포했다. 아래 기록의 ‘미리보기’, ‘main 미반영·공개 배포 전’은 당시의 과거 상태다. 이번은 클라우드 세션(`/home/user/jay-s-repository`)에서 배포했다.

- **링크**: [메인](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=off&v=20261120a3), [3D 시공 설명](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=off&v=20261120a3#technology).
- **커밋·배포**: 소스 `4ecdd952d691e30b092670bbc7051c914fd61018`, 배포 `4f6e93c0b4f42a0b25f9343a66b0f6e800ff8122`. 패키지 360개 파일(`tools/prepare-pages.py --ref main`). gh-pages 변경은 `index.html`·`signature.css`·`release.json`뿐이고, 미리보기 파일 `preview-a1.html`·`assets/css/signature-preview-a1.css`는 삭제(미리보기 주소는 이제 404). gh-pages에만 있는 `concepts/`는 그대로 둠. 패키지와 배포 트리는 `concepts/` 외 동일.
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리킴. 공개 주소 PC 1366에서 버튼 ‘인정서별 시공 시뮬레이션 보기’(밝은 파랑, 높이 48px) 표시·누르면 #technology로 이동, 모바일 390 높이 44px, 인트로 켜진 기본 주소도 정상, JS 오류 없음. 실제 기기는 미확인.
- **작업 환경**: 이 저장소 전용 클라우드 환경 ‘Jay-s-Repository’(허용 호스트 `jay-source-2026.github.io`)에서 공개 주소를 직접 확인할 수 있다.
- **남은 기존 사항**: 본사·공장 주소 표기 확인, 최신 ISO 인증서 수령. `regulation.html` 안내 카드의 ‘인정서별 시공방법’ 문구는 그대로(필요하면 맞춤).

---

# 2026-11-20 — ‘인정서별 시공 시뮬레이션 보기’ 버튼 한 단계 더 축소 (a3, 미리보기)

**최신 편집 상태다. a2 위에 이어서 했고 작업 브랜치 `claude/hero-sim-button-a1`에만 커밋·push, `main` 미반영·공개 배포 전(공개는 아직 f4).** 사용자 지시: 크기를 조금만 더 줄이기.

- **크기**: PC 높이 52→48px, 글자 13→12px, 재생 아이콘 칸 38→34px(▶ 14px), 화살표 13px, 빛 번짐·테두리 퍼짐 8px. 태블릿·모바일 48→44px(터치 최소 크기), 글자 12→11.5px, 아이콘 36→32px, 360px 이하 아이콘 30px. ‘회사소개’ 버튼은 그대로(PC 52px, 세로 가운데 정렬). 색·재생 아이콘·움직임은 그대로.
- **파일**: `assets/css/signature.css`, `index.html`(캐시 `20261120a3`).
- **검수**: 로컬 1440~320px 10개 폭에서 글자 한 줄·버튼 안·글 영역 안·가로 넘침 없음, JS 오류 없음.
- **공개 미리보기**: 같은 링크(`preview-a1.html`)의 미리보기 파일 2개를 a3으로 갱신.
- **수정 전 로컬 백업**: `.local-backups/doenc-20261120-a3-before/`.

---

# 2026-11-20 — ‘인정서별 시공 시뮬레이션 보기’ 버튼 크기 축소 (a2, 미리보기)

**최신 편집 상태다. a1 위에 이어서 했고 작업 브랜치 `claude/hero-sim-button-a1`에만 커밋·push, `main` 미반영·공개 배포 전(공개는 아직 f4).** 사용자 지시: 크기가 너무 크니 줄이기.

- **크기**: PC 높이 64→52px(‘회사소개’ 버튼과 같은 높이), 글자 15→13px, 재생 아이콘 칸 48→38px(▶ 16px), 화살표 14px, 아래 빛 번짐·테두리 퍼짐 폭 축소(12→9px). 태블릿(761–1180px) 48px·12px·아이콘 36px. 모바일(760px 이하)은 한 줄 전체 폭을 없애고 글자 길이만큼(48px·12px·아이콘 36px, ‘회사소개’는 아래 줄), 360px 이하 아이콘 34px. 색·재생 아이콘·움직임은 a1 그대로.
- **파일**: `assets/css/signature.css`, `index.html`(캐시 `20261120a2`).
- **검수**: 로컬 1440~320px 10개 폭에서 글자 한 줄·버튼 안·글 영역 안·가로 넘침 없음, JS 오류 없음.
- **공개 미리보기**: 같은 링크(`preview-a1.html`)의 미리보기 파일 2개를 a2로 갱신.
- **수정 전 로컬 백업**: `.local-backups/doenc-20261120-a2-before/`.

---

# 2026-11-20 — 메인 첫 화면 ‘인정서별 시공 시뮬레이션 보기’ 버튼 강조 (a1, 미리보기)

**최신 편집 상태다. 작업 브랜치 `claude/hero-sim-button-a1`에만 커밋·push했다. `main` 미반영·공개 배포 전이다(공개는 아직 f4).** 이번부터 클라우드 세션(`/home/user/jay-s-repository`, 저장소 쓰기 권한 연결됨)에서 작업했다.

- **문구**: 메인 첫 화면 왼쪽 주 버튼 ‘인정서별 시공방법 보기’ → ‘인정서별 시공 시뮬레이션 보기’(사용자 지시). 링크는 그대로 `#technology`. `regulation.html` 안내 카드의 ‘인정서별 시공방법’ 문구는 바꾸지 않았다.
- **모양**(사용자 지시: 더 눈에 띄게): 사이트의 각진 버튼 형태는 유지. 연한 하늘색 → 밝은 파랑(`#5aa2f2`, 글자 남색 `#071321`, 대비 약 7:1), 높이 52→64px, 글자 12→15px 굵게, 왼쪽에 남색 사각 재생(▶) 아이콘, 아래쪽 파란 빛 번짐, 2.8초마다 얇은 파란 테두리가 퍼졌다 사라지는 효과(‘동작 줄이기’ 설정에서는 끔). 마우스를 올리면 더 밝은 파랑으로 살짝 올라감. 태블릿(761–1180px)은 13px·56px, 모바일(760px 이하)은 버튼이 한 줄 전체 폭(14px·58px, 360px 이하 13px)이고 ‘회사소개’는 아래 줄로 내려감. ‘회사소개’ 버튼 모양은 그대로(세로 가운데 정렬만).
- **파일**: `index.html`(버튼 마크업, signature.css 캐시 `20261120a1`), `assets/css/signature.css`. signature.js 등 다른 캐시는 그대로.
- **검수**: 로컬 1440·1366·1180·1024·900·761·760·390·360·320px에서 버튼 글자 한 줄·버튼 안에 들어감·왼쪽 글 영역 안·가로 넘침 없음, JS 오류 없음. 실제 기기는 미확인.
- **수정 전 로컬 백업**: `.local-backups/doenc-20261120-a1-before/`.
- **공개 미리보기**(사용자 승인): [미리보기 링크](https://jay-source-2026.github.io/Jay-s-Repository/company-site/preview-a1.html?intro=off). `gh-pages`에 `company-site/preview-a1.html`(메인 index.html 공개용 패키지 사본, 스타일만 `signature-preview-a1.css`로 연결, 메인 링크는 preview-a1.html로, 검색 제외 noindex)과 `company-site/assets/css/signature-preview-a1.css` 2개만 추가(배포 커밋 `f1685cb`). 공개 메인 index.html·signature.css·release.json은 그대로(공개 메인 버튼은 아직 ‘인정서별 시공방법 보기’). 공개 주소에서 PC 1366·모바일 390 버튼 표시·클릭 시 #technology 이동·JS 오류 없음 확인. **다음 정식 배포 때 이 미리보기 파일 2개를 지운다.**
- **작업 환경**: 공개 주소 확인용으로 이 저장소 전용 클라우드 환경 ‘Jay-s-Repository’(허용 호스트 `jay-source-2026.github.io`)를 만들어 사용.

---

# 2026-11-19 — f1~f4 커밋·공개 배포 완료 (셔터 메뉴 묶음·사진 5장·단열밴드·3D 밴드 표기)

**현재 공개 홈페이지는 이 상태다.** 아래 f1(셔터 메뉴 스크린/기타 분류·사진 5장·이름 변경), f2(화살표 펼침 메뉴), f3(3종/6종 표시 삭제·단열밴드(SFBI-120)·자재 소개 문구 삭제), f4(3D 사용 자재 밴드 표기·연결을 인정서 기준으로)를 사용자 지시로 `main`에 커밋·push, 기존 `gh-pages`로 공개 배포했다. 아래 기록의 ‘미리보기’, ‘커밋·공개 배포 전’은 당시의 과거 상태다. 이번부터 사용자 PC(`C:\claude\Jay-s-Repository`, Windows)에서 배포했다.

- **링크**: [메인](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=off&v=20261119f4), [3D 시공 설명](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=off&v=20261119f4#technology), [내화채움구조 자재](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=off&v=20261119f4#firestop).
- **커밋·배포**: 소스 `08ed9ce43ee41c44f9e488c2e38aa4502e78720d`, 배포 `b3da971e026bad5d94a6577a90d868e013404303`. 패키지 360개 파일. gh-pages 변경은 `index.html`·`signature.css`·`signature.js`·`explorer.js`·`materials.js`·`product-data.js`·`release.json`, 추가는 셔터 사진 5장뿐.
- **배포 스크립트**: `tools/prepare-pages.py`가 `assets/media/hero/`의 PNG를 철재셔터 사진 외에는 빼므로, 새로 표시하는 내풍압·단열·제연셔터 PNG 3장을 허용 목록(`DISPLAYED_HERO_PNGS`)에 추가했다.
- **Windows 배포 참고**: 이 PC의 `git archive`는 패키지 텍스트 파일을 CRLF로 만든다. gh-pages 커밋 시 LF로 저장되어 공개 파일은 소스와 같다(줄바꿈 제외 비교로 HTML·JS·CSS 6개 일치, 사진 5장은 SHA-256 일치). 이 저장소 로컬 git 작성자는 `JAY-source-2026`로 설정했다.
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리킨다. 공개 주소 PC 1366에서 스크린셔터/기타셔터 화살표 메뉴·기타셔터 6항목·제연셔터 사진 전환, 셔터 사진 9장 모두 로드, 단열밴드(SFBI-120) 메뉴·카드, 자재 소개 문구 없음. 3D에서 FS-MP25-0224-06·0625-03은 ‘내화밴드’ 표시만, FS-MP26-0507-14·15는 ‘단열밴드’ 버튼 → SFBI-120 단열밴드 창. 모바일 390 가로 넘침·글자 넘침 없음. 배포 직후 첫 로드에서 GitHub Pages가 바뀌지 않은 `installation-blanket.js`에 일시적으로 503을 줘 3D가 안 떴으나, 다시 불러오니 200·정상. 실제 기기는 미확인.
- **남은 기존 사항**: 본사·공장 주소 표기 확인, 최신 ISO 인증서 수령.

---

# 2026-11-19 — 3D 시공 설명 ‘사용 자재’ 밴드 표기·연결을 인정서 기준으로 정리 (f4, 미리보기)

**최신 편집 상태다. 아래 f1~f3 위에 이어서 했고 커밋·공개 배포 전이다(공개는 아직 e2).**

- **문제**: f3에서 5번 자재 상세 창을 단열밴드(SFBI-120)로 바꾼 뒤, 3D ‘사용 자재’ 줄에서 SFBA-120 인정서(FS-MP25-0224-06 벽체 금속덕트 보드 타입 — 금속덕트 기본 선택, FS-MP25-0625-03 벽체 S-gas 다발배관)의 ‘내화밴드’를 누르면 단열밴드 창이 열렸다. 반대로 SFBI-120 인정서(FS-MP26-0507-14·15)는 ‘단열밴드’ 대신 ‘내화밴드’로 표시되고 누를 수 없었다.
- **수정**(`assets/js/explorer.js` usedMaterials, 캐시 `20261119f4`): 밴드 이름은 인정서 시방에 ‘단열밴드’가 있으면 ‘단열밴드’, 아니면 ‘내화밴드’. 상세 창 연결은 그 창의 제품코드(`product-data.js`, 밴드는 SFBI-120)가 인정서에 있을 때만. 다른 자재는 코드가 같아 동작 그대로. `systems.js`는 바꾸지 않음.
- **결과**: 밴드가 나오는 인정서 27건 전부 확인 — 0507-14·15는 ‘단열밴드’ 버튼(누르면 SFBI-120 단열밴드 창), 나머지 25건은 ‘내화밴드’ 표시만(창 연결 없음). JS 오류 없음.
- **수정 전 로컬 백업**: `.local-backups/doenc-20261119-f4-before/`.

---

# 2026-11-19 — 셔터 묶음 개수 표시 삭제·단열밴드(SFBI-120)로 변경·자재 소개 문구 삭제 (f3, 미리보기)

**최신 편집 상태다. 아래 f1·f2 위에 이어서 했고 커밋·공개 배포 전이다(공개는 아직 e2).**

- **미리보기**: http://localhost:8000/?intro=off&v=20261119f3
- **셔터 메뉴**: ‘스크린셔터’·‘기타셔터’ 옆 ‘3종/6종’ 표시와 해당 스타일 삭제. 화살표 펼침은 그대로.
- **단열밴드(SFBI-120)**: f2에서 ‘내화채움재’로 바꿨던 5번 자재를 사용자 지시로 ‘단열밴드(SFBI-120)’로 변경. 메인 첫 화면 내화채움구조 메뉴 버튼(‘단열밴드(SFBI-120)’, 다른 버튼과 같은 이름+코드 형식)·사진 대체 문구, 자재 카드(코드 SFBI-120·이름 단열밴드), 상세 창(제목 단열밴드·코드 SFBI-120 표시). 상세 스펙은 f2 그대로(제품 형태 내화밴드 + 세라크울, 밀도·적용 규격 인정서에 따라 상이함, 안내 문구 없음).
- **자재 소개 문구 삭제**: #firestop 제목 옆 ‘디오이엔씨의 실제 제품을 확인하세요. 보드, 자켓…’ 문단 삭제.
- **3D 시공 설명**: 사용자 확인대로 인정서 표기(내화밴드 SFBA-…)를 유지, 바꾸지 않음.
- **파일**: `index.html`, `assets/css/signature.css`, `assets/js/{product-data,materials,explorer}.js`(materials·explorer는 product-data 캐시 번호만). 캐시 `20261119f3`(signature.js는 f2 그대로).
- **검수**: 로컬 PC 1366×768·모바일 320에서 메뉴·카드·상세 창 표시, 카드 제목 줄 맞춤, 가로 넘침·글자 넘침·JS 오류 없음. 실제 기기는 미확인.
- **수정 전 로컬 백업**: `.local-backups/doenc-20261119-f3-before/`.

---

# 2026-11-19 — 셔터 메뉴 화살표 펼침·내화채움재 이름/스펙 정리 (f2, 미리보기)

**최신 편집 상태다. 아래 f1 위에 이어서 했고 커밋·공개 배포 전이다(공개는 아직 e2).**

- **미리보기**: http://localhost:8000/?intro=off&v=20261119f2
- **셔터 메뉴**: ‘스크린셔터’·‘기타셔터’를 각각 화살표 버튼이 달린 제목 줄로 바꾸고, 누르면 그 바로 아래에 항목이 펼쳐진다(다시 누르면 접힘, 한 번에 한 묶음만 펼침). 처음에는 둘 다 접혀 있다. 제목 줄을 눌러도 사진은 바뀌지 않고 항목을 눌러야 바뀐다. ‘방화셔터’ 제목을 누르면 일반 스크린 방화셔터와 스크린셔터 묶음이 열린다. 320px 이하 화면에서는 ‘3종/6종’ 표시를 숨긴다.
- **내화채움구조 자재(메인 #firestop)**: 5번 카드 이름 내화밴드 → 내화채움재, 제품코드 SFBA-120 표시 삭제(카드 줄 맞춤용 빈 칸 유지). 상세 창: 제목 내화채움재, 코드 줄 숨김, 제품 형태 ‘내화밴드 + 세라크울’, 밀도·적용 규격 ‘인정서에 따라 상이함.’(‘적용 규격 예’ → ‘적용 규격’), 맨 아래 ‘표시한 두께·너비는…’ 문구 삭제. 팽창률·적용 부위·요약·설명 문구는 그대로. 메인 첫 화면 내화채움재 사진 대체 문구의 SFBA-120도 삭제.
- **바꾸지 않은 것**: 3D 시공 설명(explorer)의 자재 목록 `systems.js` MATERIALS(내화밴드·SFBA-120, 인정서 대조용)와 인정서 데이터의 ‘내화밴드’ 표기, 자재 소개 문구 ‘보드, 자켓, 실란트, 블랭킷, 밴드가’.
- **파일**: `index.html`, `assets/css/signature.css`, `assets/js/{signature,product-data,materials,explorer}.js`(explorer는 product-data 캐시 번호만). 캐시 `20261119f2`.
- **검수**: 로컬 PC 1366×768(기타셔터 펼침 시 메뉴 하단 698px), 모바일 390·320에서 펼침/접힘·항목 선택·사진 전환, 가로 넘침·글자 겹침·JS 오류 없음. 내화채움재 상세 창 표시 및 다른 자재 창의 코드·안내 문구 유지 확인. 실제 기기는 미확인.
- **수정 전 로컬 백업**: `.local-backups/doenc-20261119-f2-before/`.

---

# 2026-11-19 — 메인 방화셔터 메뉴 스크린셔터/기타셔터 분류·사진 5장 추가 (f1, 미리보기)

**최신 편집 상태다. 커밋·공개 배포 전이며 공개 홈페이지는 아직 위 e2 상태다.** 이번 작업부터 Codespace 대신 사용자 PC(`C:\claude\Jay-s-Repository`)에서 편집한다.

- **미리보기**: http://localhost:8000/?intro=off&v=20261119f1 (PC 로컬, `python -m http.server 8000 --bind 127.0.0.1 --directory company-site`).
- **이름 변경**: 일반 방화셔터 → 일반 스크린 방화셔터, 대형 방화셔터 → 대형 스크린 방화셔터(메뉴·사진 대체 문구·캡션).
- **메뉴 구성**: 메인 첫 화면 방화셔터 메뉴를 ‘스크린셔터(3종)’·‘기타셔터(6종)’ 두 묶음 버튼으로 바꿨다. 누른 묶음의 항목만 펼쳐지고 그 묶음 첫 사진(또는 이미 보고 있던 사진)이 표시된다. 스크린셔터: 일반 스크린 방화셔터, 대형 스크린 방화셔터, 와이어 권취형 방화셔터. 기타셔터: 철재 방화셔터, 내풍압셔터, 단열셔터, 방범셔터(파이프 이중), 방범셔터(웨이브), 제연셔터. 방범셔터 사진 2장은 사용자 선택으로 둘 다 메뉴로 넣었다.
- **사진 출처**: 사용자 지시로 기존 홈페이지 doenc.com 제품 게시판(제연셔터 `swr_2=3040` wr_id 69, 기타셔터 `swr_2=3050` wr_id 68·67·66·65)의 원본 첨부 이미지를 내려받아 `assets/자료/방화셔터 자료/doenc.com 기타셔터/`에 보관하고 `assets/media/hero/shutter-{windload,insulated,smoke}-photo.png`, `shutter-security-{pipe,wave}-photo.jpg`로 바이트 그대로 복사했다(크롭·보정 없음). 원본 해상도가 낮다(단열셔터 295×283, 방범 파이프 500×375).
- **사진 회전**: 사진이 9장으로 늘어 회전 간격이 좁아지므로, 셔터 사진 회전만 간격 기준으로 흐려지게 바꿔 옆 사진이 겹쳐 보이지 않게 했다(내화채움구조 제품 회전은 그대로).
- **파일**: `index.html`, `assets/css/signature.css`, `assets/js/signature.js`(캐시 `20261119f1`), 새 사진 5장.
- **검수**: 로컬 미리보기 PC 1366×768(메뉴 하단 698px, 화면 안), 모바일 390·320에서 묶음 전환·9종 사진 전환·캡션, 가로 넘침·버튼 글자 넘침·JS 오류 없음. 모바일은 묶음 버튼을 세로로 쌓는다. 실제 기기는 미확인. 사업영역 방화셔터 페이지·아래 방화셔터 영상/인정서 영역은 바꾸지 않았다.
- **수정 전 로컬 백업**: `.local-backups/doenc-shutter-20261119-f1-before/`.

---

# 2026-11-19 — 방화셔터 d1·e1·e2 커밋·공개 배포 완료

**현재 공개 홈페이지는 이 상태다.** 아래 d1(인정서 보기 확대 버튼·파란 배경 삭제, 크게 표시), e1(스크린/철재 분류·사용자 번호 순서), e2(분류 제목 강조)를 사용자 지시로 `main`에 커밋·push, 기존 `gh-pages`로 공개 배포했다. 아래 세 기록의 ‘미리보기’, ‘커밋·공개 배포 전’은 당시의 과거 상태다.

- **링크**: [메인 방화셔터](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=off&v=20261119e2#shutter), [자료실 스크린셔터](https://jay-source-2026.github.io/Jay-s-Repository/company-site/archive.html?v=20261119e1#shutter/recognition/screen), [자료실 철재셔터](https://jay-source-2026.github.io/Jay-s-Repository/company-site/archive.html?v=20261119e1#shutter/recognition/steel), [사업영역 방화셔터](https://jay-source-2026.github.io/Jay-s-Repository/company-site/business-shutter.html).
- **커밋·배포**: 소스 `6cdf3b675ca2a4750a7b083803c866eb1a8ea14e`, 배포 `dc0237a47d91ba5816005b947730e38999ea6fad`, Actions `44441339527` 성공. gh-pages 변경은 HTML 5개·`home.css`·`archive.json`·`pages.js`·`shutter-videos.js`·`release.json`뿐.
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리키고 대표 파일 6개 SHA-256이 소스와 같다. 공개 주소 PC 1366·모바일 390에서 인정서 6종 표시, 확대 버튼 없음, 배경 투명, 자료실 스크린셔터 4·철재셔터 2건, 가로 넘침·오류 없음(`concepts/shutter-e2-review/live-certificates-*.png`). 실제 기기는 미확인.
- **남은 기존 사항**: 본사·공장 주소 표기 확인, 최신 ISO 인증서 수령.

---

# 2026-11-19 — 메인 셔터 메뉴 분류 제목 강조 (e2, 미리보기)

**최신 편집 상태다. d1·e1 위에 이어서 했고 커밋·공개 배포 전이다(공개는 아직 c1).** 사용자가 메인 방화셔터의 두 메뉴 안 ‘스크린셔터/철재셔터’ 구분이 잘 안 보인다고 했다.

- **변경**(`assets/css/home.css`, `index.html`, 캐시 `home.css 20261119e2`): 분류 제목을 12px 연한 글자 → 15px 굵은 흰 글자, 진한 파랑 띠(#2b4a68)와 왼쪽 밝은 파랑 막대(#5aa2f2), 오른쪽 ‘4종/2종’ 표시로 바꿨다. 각 분류의 항목은 왼쪽에 들여쓰기와 가는 세로선을 넣어 묶음으로 보이게 했다.
- **검수**: `concepts/shutter-e2-review/` PC 1366·모바일 390/320 캡처, 가로 넘침·오류 없음.
- **백업**: `.local-backups/doenc-shutter-20261119-e2-before/`.

---

# 2026-11-19 — 방화셔터 인정서 스크린/철재 분류·사용자 번호 순서 (e1, 미리보기)

**최신 편집 상태다. 아래 d1 변경 위에 이어서 했고, 커밋·공개 배포 전이다(공개는 아직 c1).** 사용자가 `assets/자료/방화셔터 인정서/`의 배포용 PDF 6개 파일명을 1~6번으로 다시 매겼다. 6개 모두 이미 게시한 사본과 SHA-256이 같아 PDF·미리보기 그림은 바꾸지 않았다.

- **사용자 번호(파일명 기준)**: 스크린셔터 1 일반 스크린셔터 DO-FSS60(S) FDS-OTS24-0807-1, 2 일반 스크린셔터 FAB(팹) 2H DO-FSS120(I) FDS-OTS26-0714-3, 3 대형 스크린셔터 DO-FSS60(L) FDS-OTS25-0721-1, 4 대형 와이어권취식 셔터 DO-FSS60(LW-UJ) FDS-OTS26-0630-2 / 철재셔터 5 철재셔터 DO-FST60 FDS-NVS24-0611-1, 6 철재 투시형 셔터 DO-FST60(IG) FDS-NVS26-0309-1. (0714-3은 이전 ‘대형 와이어권취식 셔터’ 이름에서 파일명대로 바꿨다.)
- **자료실**: `archive.json`에 방화셔터 인정서 분류 `screen`(스크린셔터)·`steel`(철재셔터)을 내화채움구조와 같은 방식(`boardGroups`)으로 추가. 전체 6 / 스크린셔터 4 / 철재셔터 2, 번호·순서·제목·태그·첨부 표시 이름을 사용자 번호대로. 주소 `archive.html#shutter/recognition/screen`, `…/steel`.
- **메인 방화셔터**: ‘작동 영상 보기’, ‘인정서 보기’ 두 메뉴 모두 안에 ‘스크린셔터’(1~4)·‘철재셔터’(5~6) 소제목으로 나눠 같은 순서로 표시. 영상은 1번(일반셔터 영상)·4번(와이어 권취형 영상)만, 나머지는 ‘영상 준비 중’.
- **사업영역 방화셔터 페이지**: ‘인정서 5건’ → ‘인정서 6건’, 같은 순서·이름, 인정서 보기 링크를 자료실 인정서로.
- **파일**: `index.html`, `business-shutter.html`, `archive.html`·`about.html`·`support.html`(pages.js 캐시), `assets/data/archive.json`, `assets/css/home.css`, `assets/js/shutter-videos.js`, `assets/js/pages.js`. 캐시 `20261119e1`.
- **검수**: `concepts/shutter-e1-review/` 캡처. PC 1366·모바일 390/320에서 메뉴 2개 분류·순서, 인정서 6종 표시, 영상 6개 전환, 자료실 6/4/2건·글 열기·PDF 응답 200, 사업영역 6건, 가로 넘침·JS 오류 없음. 실제 기기는 미확인.
- **수정 전 로컬 백업**: `.local-backups/doenc-shutter-20261119-e1-before/`.

---

# 2026-11-19 — 방화셔터 인정서 보기 정리·작동 영상 메뉴 6종 (d1, 미리보기)

**최신 편집 상태다. 커밋·공개 배포 전이며 공개 홈페이지는 아직 아래 c1 상태다.** 사용자 확인 또는 커밋·배포 지시를 기다린다.

- **미리보기**: https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=off&v=20261119d1#shutter
- **인정서 보기**: ‘확대해서 보기’ 버튼과 위쪽 막대(‘품질인정서 · 갑지 2쪽’)를 삭제, 인정서 뒤 파란 배경(#101c2a)을 투명으로. 인정서가 보일 때만 왼쪽:오른쪽 비율을 .58:1.42로 넓히고 높이를 `100svh - 150px`로 키웠다. PC 1366×768에서 페이지 실제 높이 약 488→558px. 모바일은 화면 폭에 맞춰 위아래 빈칸 없이 표시(390폭 약 227px). 영상으로 돌아가면 기존 비율·배경 그대로.
- **작동 영상 메뉴**: 인정서 목록과 같은 6종·같은 순서·같은 이름(모델 · 인정번호). 영상은 일반 스크린셔터 FDS-OTS24-0807-1(기존 일반셔터 영상)과 대형 와이어권취식 셔터 FDS-OTS26-0630-2(기존 와이어 권취형 영상)에만 연결, 나머지 4종(FDS-OTS26-0714-3 포함)은 ‘영상 준비 중’. 와이어 영상은 기존 근거(SYSTEM-SOURCES)대로 0630-2에 둔다. 기본 선택은 일반 스크린셔터.
- **파일**: `index.html`, `assets/css/home.css`, `assets/js/shutter-videos.js`(확대 기능 코드 삭제), 캐시 `20261119d1`.
- **검수**: `concepts/shutter-d1-review/` 캡처(PC 1366·1920, 모바일 390·320). 6종 인정서 2장 나란히, 확대 버튼 없음, 배경 투명, 영상 6개 메뉴 선택 시 제목·번호·영상/준비 중 전환, 가로 넘침·JS 오류 없음. 실제 기기는 미확인.
- **수정 전 로컬 백업**: `.local-backups/doenc-shutter-20261119-d1-before/`.

---

# 2026-11-19 — 방화셔터 배포용 갑지 6종·유지관리 매뉴얼 2종·메인 내부 열람 (c1, 커밋·공개 배포 완료)

사용자 요청으로 보안상 기존 방화셔터 인정서 전체본 5종을 공개용 폴더에서 삭제하고 새로 제공된 배포용 갑지 PDF 6종(각 2쪽)으로 교체했다. `main`에 커밋·push하고 기존 `gh-pages`로 공개 배포했다. 현재 공개 홈페이지는 이 상태다.

- **공개 링크**: [메인 방화셔터](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=off&v=20261119c1#shutter), [방화셔터 인정서 6건](https://jay-source-2026.github.io/Jay-s-Repository/company-site/archive.html?v=20261119c1#shutter/recognition), [유지관리 매뉴얼 2건](https://jay-source-2026.github.io/Jay-s-Repository/company-site/archive.html?v=20261119c1#shutter/other).
- **커밋·공개 확인**: 소스 `def06e3b83ca035a0176866045a411f60f8716de`, 배포 `7b7d3ffd92ad9b6907e4e514d2ec1bf94c75decd`, Actions `44434286976` 성공·Pages built. 공개 변경/추가 파일 29개 SHA-256이 패키지와 같고 삭제한 21개 일반 URL은 모두 HTTP 404. 공개 주소 PC 1366·모바일 390/320에서도 아래 동작 검수 통과, 오류 없음. `live-files.json`, `live-checks.json`, `deployment.json`과 공개 캡처 참조. 후속 검수 기록 커밋은 실행 파일을 바꾸지 않는다.
- **메인**: 방화셔터 ‘인정서 보기’ 6개 버튼. 새 탭을 열지 않고 기존 작동 영상 영역에서 원문 1·2페이지를 나란히 표시한다. 확대/두 장 함께 보기, 영상 선택 시 영상 복귀, 인정서 선택 시 영상 정지. 워터마크·문서 전체를 그대로 표시한다.
- **자료실**: 방화셔터 인정서 6건, 홍보자료 0건, 기타자료는 새 유지관리 매뉴얼 2건(대한모터 10쪽, 인성·KST 15쪽). 기존 홍보자료 1건·기타자료 4건 삭제. 다른 분야 자료는 그대로다. 공개용 기존 PDF 5개·미리보기 10장·옛 홍보영상/포스터/그림 6개, 총 21개 파일을 제거했다. 새 파일은 `-cover.pdf` 및 `-cover-page-1/2.webp`를 사용한다.
- **원본·보안 범위**: `assets/자료/` 원본은 보존하고 공개에서 제외한다. 새 PDF 8개는 제공 파일과 SHA-256이 같다. 현재 홈페이지 파일의 삭제이며 과거 Git 커밋 기록 삭제는 포함하지 않는다.
- **검수**: `concepts/shutter-cover-review/`의 `sources.json`, `asset-checks.json`, `local-checks.json`, PC 1366·모바일 390/320 캡처. 6종 모두 두 장 병렬 표시, 확대, 영상/인정서 전환, 키보드 Enter, 비동기 선택 충돌, 자료실 6/0/2건·매뉴얼 다운로드·페이지 확대 문구, 가로 넘침·JS 오류 없음을 확인했다. 실제 기기는 미확인.
- **미리보기**: https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=off&v=20261119c1#shutter 및 `archive.html?v=20261119c1#shutter/recognition`. 포트 8000 서버는 기존 명령 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행 중.
- **수정 전 로컬 백업**: `.local-backups/doenc-shutter-20261119-before/` (삭제한 공개용 파일과 편집 대상 주요 파일). Git 커밋·공개 배포와 별개다.
- **남은 기존 사항**: 본사·공장 주소 표기 확인, 최신 ISO 인증서 수령.

---

# 2026-11-18 — 3D 메뉴 미리보기 삭제·인정서 목록 자동 스크롤·내화벽체 이름 (h1) 커밋·공개 배포 완료

**현재 공개 홈페이지는 이 상태다.** 사용자 요청 세 가지와 추가 요청(키보드 Tab 이동 때도 화면 그대로)을 `main`에 커밋·push, 기존 `gh-pages`로 공개 배포했다.

- **링크**: [3D 시공 시뮬레이션](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=off#technology).
- **변경**(`assets/js/explorer.js`, 캐시 `20261118h1`): 메뉴에 마우스를 올리거나 Tab 키로 포커스가 가도 3D 화면이 미리 바뀌지(줌) 않는다. 인정서를 눌러야만 바뀐다. 메뉴나 화살표로 인정서 목록을 펼치면 목록이 메뉴 스크롤 영역 밖으로 나갈 때 그 영역을 자동으로 내려 목록이 보이게 한다(모든 메뉴 공통). 내화벽체 인정서 이름은 ‘FR-WS26-0102-1 내화벽체’(‘비내력벽 1시간’ 삭제, 시방 상세의 설명은 그대로).
- **커밋·배포**: 소스 `9489287b32c2ed5d0cb54918628fd18d66db0c18`, 배포 `b407dcc`. gh-pages 변경은 `index.html`·`explorer.js`·`release.json`뿐(기존 `concepts/` 공개 파일은 그대로 둠).
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리킨다. 공개 주소 PC 1366에서 내화벽체 클릭 시 목록이 자동으로 보임, 바뀐 이름, 오류 없음. 헤드리스 브라우저에서는 3D가 그려지지 않아 줌이 사라진 화면은 눈으로 보지 않았다. 모바일·실제 기기는 확인하지 않았다.
- **남은 것**: 위 g 기록의 주소 표기 확인·ISO 인증서 그대로.

---

# 2026-11-16 — 회사소개·사업영역·고객지원 정리(g1·g2) 커밋·공개 배포 완료

**현재 공개 홈페이지는 이 상태다.** 아래 g2·g1 기록의 변경 전체를 사용자 지시로 `main`에 커밋·push, 기존 `gh-pages`로 공개 배포했다. 아래 두 기록의 ‘미리보기’, ‘커밋·공개 배포 전’은 당시의 과거 상태다.

- **링크**: [공개 홈페이지](https://jay-source-2026.github.io/Jay-s-Repository/company-site/), [회사소개](https://jay-source-2026.github.io/Jay-s-Repository/company-site/about.html), [본사 및 공장](https://jay-source-2026.github.io/Jay-s-Repository/company-site/about.html#location), [내화채움구조](https://jay-source-2026.github.io/Jay-s-Repository/company-site/business-firestop.html), [내화구조](https://jay-source-2026.github.io/Jay-s-Repository/company-site/business-fireproof.html), [방화셔터](https://jay-source-2026.github.io/Jay-s-Repository/company-site/business-shutter.html), [고객지원](https://jay-source-2026.github.io/Jay-s-Repository/company-site/support.html).
- **커밋·배포**: 소스 `6357554c0fb0c7bd3bcaa3ee96b85502c601cce1`, 배포 `69909957c6c97c155b62d3836cb6ddf0ae7e2f1b`. 패키지 356개 파일(새 사진 2장: `assets/media/about/hq-building.jpg`, `assets/media/business/telecom-site.jpg`). gh-pages는 2개 추가, HTML 9개·`about.css`·`style.css`·`support.json`·`player.js`·`scene.js`·`pages.js`·`release.json` 변경.
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리킨다. 공개 주소 PC 1366·모바일 390에서 조직도·메뉴 링크 없음, 사업장 버튼으로 지도 전환, 사업영역 세 페이지 첫 제목·문구, 내화구조 숫자 없음, 고객지원 두 게시판 빈 상태, 깨진 이미지·가로 넘침·오류 없음. 새 사진 2장 응답 200, 공개 `scene.js`에 모바일 로고 색, 공개 `style.css`에 꼬리말 정리 포함. 꼬리말과 모바일 인트로 로고의 공개 주소 캡처, 실제 기기는 다시 보지 않았다.
- **남은 것**: 본사·공장 주소의 ‘효행구 정남면’ 표기는 사용자 확인 대기(틀리면 수정). 최신 ISO 인증서 파일을 받으면 자료실에 올린다. 고객지원 게시판은 비어 있다.

---

# 2026-11-16 — 하단 정리·고객지원 글 삭제·사업영역 문구 (g2, 미리보기)

**최신 편집 상태다. 커밋·공개 배포 전이며 공개 홈페이지는 아직 아래 f4 상태다.** 아래 g1 변경 위에 사용자가 네 가지를 더 요청했다. g1과 g2 모두 사용자 확인 또는 커밋·배포 지시를 기다리는 상태다.

- **미리보기**: [회사소개 맨 아래](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/about.html?v=20261116g2#location), [고객지원](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/support.html?v=20261116g2#notice), [내화채움구조](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/business-firestop.html?v=20261116g2), [내화구조](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/business-fireproof.html?v=20261116g2).
- **1. 맨 아래(꼬리말)**: 모든 페이지 공통. 높이를 줄이고(PC 323→231px, 모바일 440→242px) 로고를 키웠다(마크 36→46px, 글자 18→22px). 파란 바탕에서 거의 안 보이던 메뉴 글자를 밝게, 맨 위로 버튼은 작게 하고 모바일에서는 로고 오른쪽에 둔다(`style.css` 끝, 캐시 `20261116g2`).
- **2. 고객지원**: `support.json`의 공지사항 2건·홍보자료 4건(2020~2022년)을 모두 삭제. 두 게시판은 ‘등록된 글이 없습니다.’로 보인다. 첨부 파일과 사진은 지우지 않았다. `pages.js`의 support.json 참조에 캐시 값을 붙였다.
- **3. 내화채움구조 ‘인정서 60건’**: 금속배관 ‘전규격’ + ‘벽체와 바닥 - 보온과 비보온 모두 적용 가능’, 비금속배관 ‘전규격’ + 기존 설명(내화자켓, 보드+자켓, 바닥 상부 시공), 금속덕트 ‘전규격’. 다발배관은 그대로.
- **4. 내화구조**: 맨 위의 숫자 3개(2002년, 30곳 이상, 3시간)를 삭제. 제목·설명 문장과 사진은 그대로.
- **검수**: 미리보기 PC 1366·모바일 390에서 꼬리말 캡처(회사소개·홈), 고객지원 두 게시판 빈 상태, 내화채움구조 문구, 내화구조 숫자 없음, 가로 넘침·오류 없음. 실제 기기는 확인하지 않았다.

---

# 2026-11-16 — 회사소개·사업영역 정리 5건 (g1, 미리보기)

**최신 편집 상태다. 커밋·공개 배포 전이며 공개 홈페이지는 아직 아래 f4 상태다.** 사용자 확인 또는 커밋·배포 지시를 기다리는 상태다.

- **미리보기**: [회사소개](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/about.html?v=20261116g1), [본사 및 공장](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/about.html?v=20261116g1#location), [내화채움구조](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/business-firestop.html?v=20261116g1), [내화구조](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/business-fireproof.html?v=20261116g1), [방화셔터](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/business-shutter.html?v=20261116g1), [인트로 다시 보기](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261116s17).
- **1. 연혁 성장기 사진**: 얼룩이 보이던 `shutter-kt.jpg` 대신 `assets/media/hero/shutter-standard-photo-v2.jpg`(일반셔터 사진, 이미 홈에 쓰는 공개 사진).
- **2. 조직도·CEO 사진**: `about.html`의 조직도 구간과 모든 페이지 메뉴(PC·모바일)의 ‘조직도’ 링크 삭제. CEO 인사말의 건물 사진을 카탈로그 v31 표지의 본사 사진(`assets/media/about/hq-building.jpg`, 1086×1448, 표지에서 추출)으로 교체.
- **3. 본사 및 공장**: 사업장 3곳을 주소 버튼으로 넣고 누르면 지도와 ‘네이버 지도로 보기’ 링크가 바뀐다(`about.html` 끝 스크립트). 지도는 OpenStreetMap에서 구글 지도 임베드로 바꿨다(열쇠 없이 주소로 건물 위치를 찾아 줌 — 세 주소 모두 핀 확인). 표시 주소는 화성시 일반구 신설을 반영한 `경기도 화성시 효행구 정남면 안념길 121-12`(본사·제1공장), `… 안념길112번길 39`(제2공장), `… 덕절제기길 6`(제3공장)이다. 사용자가 준 문구는 2공장에 ‘효행구’가, 3공장에 ‘정남면’이 빠져 있어 같은 형식으로 맞췄다(정남면이 효행구 소속임은 지도 검색 결과로 확인). 지도 검색어는 구 이름 없이 넣는다. 모든 페이지 꼬리말·홈 문의 구간·구조화 데이터의 본사 주소도 ‘효행구 정남면 안념길 121-12’로 바꾸고 ‘(내리)’를 뺐다. 카카오·네이버 지도는 회사 계정으로 발급한 열쇠가 있어야 넣을 수 있다.
- **4. 모바일 로고**: 상단 메뉴 로고는 흰색으로 잘 보였고, 어둡게 보인 것은 인트로 끝의 로고 마크(짙은 파랑 `#2d5682`가 어두운 배경 위)였다. 폭 760px 이하에서는 마크를 밝은 파랑(`#5aa2f2`/`#4a8fe0`)으로 정리한다(`scene.js`의 `resize`). PC 색은 그대로. 캐시 `scene.js`·`player.js` `20261116s17`. 사용자가 말한 로고가 다른 곳이면 다시 확인한다.
- **5. 사업영역**: 내화채움구조·방화셔터 페이지 맨 위 소개 구간(‘인정서 60건으로…’, ‘상업시설부터…’와 숫자 3개·사진)을 삭제해 ‘주요 시공 현장’부터 나온다. 내화구조 페이지의 KT 통신구 칸 사진을 목업에서 현장 사진 `assets/media/business/telecom-site.jpg`(공동구 PPTX 14쪽 ‘서울 사당 통신구’)로 교체. 세 페이지는 HTML을 직접 고쳤으므로 `build_business.py`를 다시 돌리면 되돌아간다.
- **검수**: 미리보기 PC 1366·모바일 390에서 조직도·메뉴 링크 없음, 사업장 버튼으로 지도·링크 전환, 세 사업영역 페이지 첫 제목, 깨진 이미지·가로 넘침·오류 없음, 모바일 인트로 로고 캡처 확인. 실제 기기는 확인하지 않았다.

---

# 2026-11-16 — 3D 시뮬레이션의 하얀 테이프 삭제 (f4) 커밋·공개 배포 완료

**현재 공개 홈페이지는 이 상태다(아래 ‘최종 정리’ + 테이프 삭제).** 사용자가 세라믹섬유블랭킷 시공 뒤에 붙는 하얀 테이프를 없애 달라고 했고(실제 테이프도 은박색이라는 이유), 미리보기 확인 뒤 배포를 지시했다.

- **커밋·배포**: 소스 `ea5ac7c9b38de3ebf182a142dfa0a20b01724e61`, 배포 `40b48daa16e4f76c8e1debaf727aace859ac408a`. gh-pages 변경은 `index.html`·`assemblies.js`·`explorer.js`·`hero3d.js`·`release.json`뿐이다. 공개 `release.json`이 소스 커밋을 가리키고, 공개 주소 PC 1366에서 금속배관·다발배관 완료 화면에 하얀 띠 없음·오류 없음.
- **변경**: `assets/js/assemblies.js`의 고정 단계에서 알루미늄 테이프 띠(`aluminium-fixing-tape`)를 그리지 않는다. 테이프 시방이 있는 인정서 27건(금속배관 18, 비금속배관 5, 다발배관 4)에 해당한다. 단계 설명 문구와 철선 고정 표현은 그대로다. 캐시는 `assemblies.js`·`hero3d.js`·`explorer.js` 참조를 `20261116f4`로 올렸다.
- **검수**: 미리보기 PC 1366에서 FS-MP24-0617-16(금속배관)·FS-MP25-0625-02(다발배관) 완료 화면의 전후 캡처로 하얀 띠가 사라진 것을 확인, 오류 없음. 비금속배관과 모바일은 확인하지 않았다.

---

# 2026-11-16 — 최종 정리(f1~f3 + 하이테크 그림) 커밋·공개 배포 완료

**현재 공개 홈페이지는 이 상태다.** 아래 f1·f2·f3 기록의 최종 결과에 더해, 사용자 요청으로 회사연혁 2026–2021 기간의 그림을 `site-hightech.svg`(반도체 공장 그림)로 바꾼 뒤 `main`에 커밋·push, 기존 `gh-pages`로 공개 배포했다. 아래 기록의 ‘미리보기’, ‘커밋·공개 배포 전’은 당시의 과거 상태다.

- **링크**: [공개 홈페이지](https://jay-source-2026.github.io/Jay-s-Repository/company-site/), [회사연혁](https://jay-source-2026.github.io/Jay-s-Repository/company-site/about.html#history), [3D 시공 시뮬레이션](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=off#technology).
- **공개된 내용**: 3D 메뉴 제목 강조와 제목 오른쪽 노란 안내 문구, 내화벽체 인정서 화살표, 메뉴를 누르면 인정서 목록만 열리고 인정서를 골라야 시뮬레이션 재생, 실란트 안내 문구 정리, 회사연혁 기간 탭(사진 4장: 혁신기 반도체 공장 그림, 발전기 롯데월드타워 그림, 성장기 스크린 방화셔터, 설립기 지하공동구 방화벽), 회사소개의 인증·특허 구간 삭제.
- **커밋·배포**: 소스 `c20f33ef7dc00e5c721fc9d0875a9e92c30055e9`, 배포 `e526f7573c8dc36fcb22dbda8fd01a76a971dfd8`. gh-pages 변경은 `index.html`·`about.html`·`archive.html`·`support.html`·`about.css`·`home.css`·`explorer.js`·`materials.js`·`pages.js`·`product-data.js`·`release.json`뿐이다.
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리킨다. 공개 주소 PC 1366·모바일 390에서 메뉴 클릭 시 목록만 열림, 인정서 선택 시 재생, 연혁 네 기간 전환·사진 4장, 가로 넘침·오류 없음. 실제 기기와 다른 메뉴는 다시 검수하지 않았다.
- **남은 것**: 최신 ISO 인증서 파일을 사용자가 주면 자료실 내화채움구조 → 기타자료에 올린다(현재 ISO 글 없음, 작업공간에는 2023-06-26 만료본 2장뿐). 인트로가 상대방 기기에서 여전히 안 나오면 기기·앱 종류 확인.

---

# 2026-11-16 — 최종 정리 3차 (f3, 미리보기)

**최신 편집 상태다. 커밋·공개 배포 전이며 공개 홈페이지는 아직 아래 s16 상태다.** f2 미리보기를 본 사용자가 세 가지를 다시 요청했다. 아래 f2 기록 중 메뉴 클릭 동작, 회사연혁 구성, ISO 자료실 글은 이 기록으로 바뀌었다. 사용자 검토와 수정 요청 또는 커밋·배포 지시, 그리고 **최신 ISO 인증서 파일**을 기다리는 상태다.

- **미리보기**: [3D 시공 시뮬레이션](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=off&v=20261116f3#technology), [회사연혁](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/about.html?v=20261116f3#history).
- **1. 메뉴 동작**: 금속배관·비금속배관·금속덕트·다발배관·내화벽체 메뉴를 누르면 시뮬레이션이 시작되지 않고 그 메뉴의 인정서 목록만 열리고 닫힌다(화살표와 같은 동작). 목록에서 인정서를 눌러야 시공 시뮬레이션이 재생된다(`explorer.js`의 메뉴 click). 안내 문구도 ‘메뉴나 오른쪽 화살표를 눌러 인정서를 선택하면 시공 순서를 보여드립니다.’로 바꿨다. PC에서 메뉴에 마우스를 올릴 때 해당 위치를 비춰 주는 미리보기와, 다른 구간의 ‘3D 시공방법 보기’ 링크(`data-view-system`)는 그대로다.
- **2. 회사연혁**: 아이캡코리아 History 구성을 다시 따라 만들었다 — 점 라벨 ‘History’와 두 줄 제목(1999년부터 쌓아온 / 디오이엔씨의 기술), 기간 탭 4개와 누적으로 차는 파란 선, 좌우 화살표, 왼쪽 기간 이름·두 줄 표어·설명, 가운데 연도별 항목(항목마다 인정·인증·시공·특허·상표·선정·수상·경영 구분 표시), 오른쪽 둥근 사진과 설명, 기간 전환 시 떠오르는 효과. 색·글꼴은 우리 것이다. 표어·설명 8개와 구분 표시는 연혁 내용을 바탕으로 새로 쓴 것이다. 사진은 기존 공개 사진(혁신기 `firestop-plant-3d.jpg`, 발전기 `site-tower.svg` 그림, 성장기 `shutter-kt.jpg`, 설립기 `tunnel-a.jpg`)이다. 모바일은 탭 한 줄·사진 가로형이고 화살표는 숨긴다. 스크립트가 없으면 네 기간이 모두 보인다(`about.html`, `about.css` 끝).
- **3. ISO 인증서**: 사용자가 f2에서 올린 ISO 9001·14001 사진(c49·c50)이 유효기간(2023-06-26)이 지난 것이라며 최신본으로 교체를 요청했다. 작업공간의 카탈로그 2종(2025, v31)·기술자료 PDF·공동구 PPTX·사진 폴더 전체를 확인했으나 ISO 인증서 사진은 이 2장뿐이었다(v31 표지에는 ISO 글자만 있다). 그래서 만료된 글 `firestop-iso-certificates`를 자료실에서 다시 뺐다(`archive.json` 74건). 사용자가 최신 파일을 주면 내화채움구조 → 기타자료에 올린다. 인증·특허 구간 삭제는 f2 그대로다.
- **캐시**: `explorer.js`·`about.css`·`pages.js`(about·archive·support)·`archive.json` 참조를 `20261116f3`으로 올렸다.
- **검수**: 미리보기 PC 1366·모바일 390에서 메뉴만 누르면 전체 보기 상태 유지·목록 열림, 인정서 선택 시 재생, 연혁 네 기간 전환·사진 4장 표시, 자료실 기타자료에 ISO 글 없음, 가로 넘침·오류 없음. 실제 기기와 다른 메뉴는 다시 검수하지 않았다.

---

# 2026-11-16 — 최종 정리 2차 (f2, 미리보기)

**최신 편집 상태다. 커밋·공개 배포 전이며 공개 홈페이지는 아직 아래 s16 상태다.** 아래 f1 미리보기를 본 사용자가 세 가지를 다시 요청했다. f1 기록 중 안내 문구 위치, 회사연혁 4칸 구성, 인증·특허 14건은 이 기록으로 바뀌었다(1번의 제목 강조·내화벽체 화살표, 2번 실란트 문구는 그대로). 사용자 검토와 수정 요청 또는 커밋·배포 지시를 기다리는 상태다.

- **미리보기**: [3D 시공 시뮬레이션](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=off&v=20261116f2#technology), [회사연혁](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/about.html?v=20261116f2#history), [내화채움구조 기타자료](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/archive.html?v=20261116f2#firestop/other).
- **1. 안내 문구**: ‘오른쪽 화살표 ⌄를 눌러 인정서 선택’을 노란색(`#ffcf6b`)으로 바꿔 ‘내화채움구조/내화구조 시공 시뮬레이션’ 제목 오른쪽에 두 줄로 놓았다(`index.html`의 `.system-category-head`, `home.css` 끝).
- **2. 회사연혁**: 사용자가 지정한 아이캡코리아 비전·미션 페이지의 History 구성을 참고해 기간 탭 4개(2026–2021 혁신기, 2020–2015 발전기, 2014–2007 성장기, 2006–1999 설립기) + 왼쪽 기간 소개 + 오른쪽 연도별 목록으로 바꿨다. 한 번에 한 기간만 보인다. 구성만 참고했고 색·글꼴·문구는 우리 것이다. 기간 소개 한 줄 4개는 연혁 내용을 바탕으로 새로 쓴 문구다. 탭 동작은 `about.html` 끝의 작은 스크립트이고, 스크립트가 없으면 네 기간이 모두 보인다(`about.css` 끝).
- **3. 인증·특허**: `about.html`의 인증·특허 구간을 통째로 삭제했다(메뉴에는 원래 링크가 없었다). ISO 9001(c49)·ISO 14001(c50) 사진 2장은 자료실 내화채움구조 → 기타자료에 ‘ISO 9001 · ISO 14001 인증서’ 글로 옮겼다(`archive.json` 맨 앞 항목 `firestop-iso-certificates`, 75건). ISO 45001 인증서 사진은 원래 없었다. 나머지 사진 파일은 지우지 않았다.
- **캐시**: `home.css`·`about.css`·`pages.js`(about·archive·support)·`archive.json` 참조를 `20261116f2`로 올렸다.
- **검수**: 미리보기 PC 1366·모바일 390에서 메뉴 화면, 연혁 탭 전환(한 기간만 표시), 인증 구간 없음, 자료실 글 목록·상세와 사진 2장, 가로 넘침·오류 없음. 실제 기기와 다른 메뉴는 다시 검수하지 않았다.

---

# 2026-11-16 — 최종 정리 4건 (f1, 미리보기)

**최신 편집 상태다. 커밋·공개 배포 전이며 공개 홈페이지는 아직 아래 s16 상태다.** 사용자가 ‘최종 정리’로 네 가지를 요청했다. 사용자 검토와 수정 요청 또는 커밋·배포 지시를 기다리는 상태다.

- **미리보기**: [3D 시공 시뮬레이션](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=off&v=20261116f1#technology), [회사연혁](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/about.html?v=20261116f1#history), [인증·특허](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/about.html?v=20261116f1#certs).
- **1. 3D 메뉴**: ‘내화채움구조/내화구조 시공 시뮬레이션’ 제목을 흰색 굵은 글씨·왼쪽 파란 막대로 강조하고, 각 제목 아래 ‘오른쪽 화살표 ⌄를 눌러 인정서를 선택하세요.’를 넣었다(`home.css` 끝, `index.html`). 내화벽체 옆에도 화살표를 만들어 누르면 인정서 1건(FR-WS26-0102-1 내화벽체 · 비내력벽 1시간)이 나오고, 고르면 벽체 시공이 재생된다(`explorer.js`의 `populate`). 공개된 내화구조 인정서 PDF는 이 1건뿐이다. 목록 아래에 있던 같은 뜻의 안내 문구는 중복이라 비웠다.
- **2. 내화실리콘실란트**: `product-data.js`의 안내에서 ‘시공 온도는 카탈로그 기준입니다.’만 삭제, 뒤 문장은 유지.
- **3. 회사연혁**: `DOENC-catalog-v31.pdf` 4쪽처럼 설립기(1999—2006)·성장기(2007—2014)·발전기(2015—2020)·혁신기(2021—현재) 4칸 구성으로 바꿨다. 연도 한 줄에 항목을 ‘ · ’로 잇고 2026년은 강조 상자다. 문구는 기존 홈페이지 것을 그대로 썼다(카탈로그의 ‘무기능복합’, ‘초간방화구획’ 표기는 따르지 않음). PC는 카탈로그와 같은 배치, 모바일은 시간순 한 줄이다(`about.html`, `about.css` 끝).
- **4. 인증·특허**: 이노비즈 인증서(c44), 공장등록증(c45), 전문건설업 등록수첩 2건(c37·c33), 건설업 등록증(금속구조물, c36), 전문건설업 등록증(미장·방수·조적, c34) 6건 삭제. 20건 → 14건, 제목도 ‘14건의 문서’. 사진 파일은 지우지 않았다.
- **캐시**: `home.css`·`about.css`·`explorer.js`·`materials.js`·`product-data.js` 참조를 `20261116f1`로 올렸다.
- **검수**: 미리보기 PC 1366·모바일 390에서 내화벽체 인정서 목록·선택·‘인정서 보기’ 링크, 금속배관 목록 31건 유지, 실란트 문구, 문서 14건, 가로 넘침·오류 없음. 연혁 화면은 PC·모바일 캡처로 확인. 실제 기기와 다른 메뉴는 다시 검수하지 않았다.

---

# 2026-11-16 — 인트로를 '동작 줄이기' 설정과 상관없이 재생 (s16) 커밋·공개 배포 완료

**현재 공개 홈페이지는 이 상태다.** 사용자가 링크를 받은 사람에게 인트로가 안 나오고(`?intro=replay`로도 안 나옴) 메인이 바로 보인다고 알렸고, 설정과 상관없이 모든 사람에게 인트로를 보여 달라고 요청한 뒤 배포를 지시했다. 아래 s15 기록의 ‘현재 공개 홈페이지는 이 상태다’는 인트로 조건을 빼면 그대로 유효하다.

- **변경**: `assets/js/intro-boot.js`에서 `prefers-reduced-motion` 조건과 변경 감지를 삭제, `assets/css/brand-intro.css`에서 같은 조건의 `display:none` 규칙 삭제, `index.html`의 두 파일 캐시를 `20261116s16`으로 올렸다. SKIP 버튼, 탭당 1회 재생, `#섹션` 링크·`?intro=off` 생략, 3D 실패 시 메인으로 넘어가는 동작은 그대로다.
- **커밋·배포**: 소스 `7f664717d5010b52027edd815be12add1ad6984c`, 배포 `e84d7b899145cc5280dbb6e7a2ee6413e9d462d5`. 패키지 354개 파일. gh-pages 변경은 `index.html`·`intro-boot.js`·`brand-intro.css`·`release.json`뿐이다.
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리키고, 공개 주소에서 동작 줄이기를 켠 브라우저로 PC 1366·모바일 390 모두 인트로가 켜지고 재생이 진행됨, 오류 없음. 끝까지 자연 종료와 실제 기기는 확인하지 않았다.
- **남은 것**: 상대방 기기에서 안 나온 원인이 3D(WebGL) 실패였다면 이 변경으로는 해결되지 않는다 — 여전히 안 나온다고 하면 기기·앱 종류를 확인한다.

---

# 2026-11-16 — 사업영역 페이지·품질인정제도·파란 D 인트로(s15) 커밋·공개 배포 완료

**현재 공개 홈페이지는 이 상태다.** 사용자가 D 색상 예시 중 C안(선명한 파랑)을 골라 기본값으로 정리했고(`dcolor` 선택 기능 삭제), 사업영역 4개 페이지·품질인정제도 페이지·메뉴 변경과 함께 `main`에 커밋·push, 기존 `gh-pages`로 공개 배포했다. 아래 기록의 ‘미리보기’, ‘커밋·공개 배포 전’, ‘예시 3종’은 당시의 과거 상태다.

- **링크**: [공개 홈페이지](https://jay-source-2026.github.io/Jay-s-Repository/company-site/), [인트로 다시 보기](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=replay&v=20261116s15), [내화채움구조](https://jay-source-2026.github.io/Jay-s-Repository/company-site/business-firestop.html), [내화구조](https://jay-source-2026.github.io/Jay-s-Repository/company-site/business-fireproof.html), [방화셔터](https://jay-source-2026.github.io/Jay-s-Repository/company-site/business-shutter.html), [설계소프트웨어](https://jay-source-2026.github.io/Jay-s-Repository/company-site/business-software.html), [품질인정제도](https://jay-source-2026.github.io/Jay-s-Repository/company-site/regulation.html), [편집용 미리보기](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261116s15).
- **인트로**: `scene.js`의 `dLook`(면 `#1f7dff`, 모서리 `#6fd0ff`, 약한 발광)이 떨어지는 D의 색이다. 로고로 정리되며 원래 로고 파랑으로 바뀌는 과정은 그대로다. D가 뱉는 O에도 같은 발광을 넣어 색을 맞췄다. 캐시는 scene.js·player.js 모두 `20261116s15`.
- **커밋·배포**: 소스 `8b7baf3`(사업영역·품질인정제도)와 `4c0a7802288f2454bae8753f848fe35efe296c56`(인트로), 배포 `8c782513bdb766d3f7c71b309fe85a5a080d4079`. 패키지 354개 파일. gh-pages는 20개 추가(새 페이지 5개, CSS 2개, 사진·그림 13개), 7개 변경(`index.html`·`about.html`·`archive.html`·`support.html`·`player.js`·`scene.js`·`release.json`).
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리키고 대표 파일 7개가 패키지와 SHA-256으로 일치한다. 공개 주소에서 PC 1366 자연 종료(`complete`), 모바일 390 SKIP, 가로 넘침·오류 없음, 새 페이지 5개 응답 200·깨진 이미지 없음(PC 1366). 기록은 `concepts/intro-dcolor-review/`(`live-checks.json`, `final-local.png`, `live.png`). 정지 화면만 확인했고 실제 재생 속도감, 새 페이지의 공개 주소 모바일 화면, 제품 메뉴·셔터·3D 기술 소개는 다시 검수하지 않았다.
- **남은 것**: 내화구조 페이지의 현장명 아래 작은 설명 3개는 그대로다(사용자 요청은 내화채움구조 페이지였다). `company-promo/`와 예전 검토용 미추적 파일은 커밋하지 않았다.

---

# 2026-11-16 — 인트로 D 색상 예시 3종 (s14, 미리보기)

**최신 편집 상태다. 커밋·공개 배포 전이며 기본 인트로 모습은 바뀌지 않았다.** 사용자가 처음 떨어지는 D의 색이 밋밋하다며 더 역동적인 색상 예시 3가지를 요청했다. 주소에 `dcolor=`가 없으면 기존 강철색 그대로다. 사용자가 고르면 그 색을 기본값으로 정리하고 `dcolor` 선택 기능을 없애는 작업이 남아 있다.

- **미리보기**: [A 달궈진 주황](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&dcolor=a&v=20261116s14), [B 골드](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&dcolor=b&v=20261116s14), [C 선명한 파랑](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&dcolor=c&v=20261116s14), [현재(강철색)](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261116s14).
- **방식**: `assets/js/brand-intro/scene.js`의 `dLooks` 표(면·모서리 색, 발광, 거칠기, 반사 세기). 떨어질 때의 색만 바꾸고, 로고로 정리되며 원래 로고 파랑으로 바뀌는 과정은 그대로다. A안은 D가 뱉는 O가 D보다 어두운 붉은색으로 보인다(O에는 발광을 넣지 않음) — 선택되면 맞춘다. `player.js`의 scene.js 캐시와 `index.html`의 player.js 캐시를 `20261116s14`로 올렸다.
- **검수**: `concepts/intro-dcolor-review/`(check.mjs, 비교 캡처 3장: 왼쪽 위 현재, 오른쪽 위 A, 왼쪽 아래 B, 오른쪽 아래 C). PC 1366에서 네 경우 모두 오류 없이 정지 화면 5개 시점 확인. 모바일과 실제 재생 속도감은 확인하지 않았다. 사본은 `.local-backups/doenc-intro-dcolor-20261116s14/`.

---

# 2026-11-16 — 사업영역 4개 페이지 신설 (main 커밋, 공개 배포 전)

**2026-11-16 사용자 요청으로 사업영역 4개 페이지·품질인정제도 페이지·메뉴 변경을 `main`에 커밋했다(push·gh-pages 공개 배포는 하지 않았다). 공개 홈페이지에는 아직 이 페이지들과 바뀐 메뉴 링크가 없다.** 같은 날 내화채움구조 ‘주요 시공 현장’ 세 칸의 현장명 아래 작은 설명(2015년 기흥·화성 시공 등)은 사용자 요청으로 삭제했다. 아래 ‘커밋·공개 배포 전’ 표현은 커밋 이전의 과거 상태다. 사용자가 사업영역 메뉴의 내화채움구조·내화구조·방화셔터·설계소프트웨어를 각각 별도 페이지로 열리게 하고, 주요 현장·숫자·사진 중심으로 가장 간단하게 표현하도록 요청했다. 아래 2026-11-13 품질인정제도 페이지도 여전히 미커밋 상태다.

- **재개 시 보여줄 화면**: 공개 홈페이지 링크 다음에 아래 미리보기 4개와 품질인정제도 미리보기를 안내한다. 사용자 검토와 수정 요청 또는 커밋·배포 지시를 기다리는 상태다.
- **미리보기**: [내화채움구조](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/business-firestop.html), [내화구조](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/business-fireproof.html), [방화셔터](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/business-shutter.html), [설계소프트웨어](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/business-software.html). 미리보기 서버가 꺼져 있으면 저장소 루트에서 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 다시 실행한다(2026-11-16에 한 번 꺼져 있었다).
- **저장**: 작업 파일은 작업공간에 있고 사본은 `.local-backups/doenc-business-20261116b3/`에 있다. Git 커밋·공개 배포는 하지 않았다.
- **구성**: 새 `business-firestop.html`·`business-fireproof.html`·`business-shutter.html`·`business-software.html` + `assets/css/business.css`(캐시 `20261116b3`) + `assets/media/business/`(사진 10장). 각 페이지는 제목, 사업영역 이동 탭(4개 + 품질인정제도), 한 문장·숫자 3개·사진, 주요 시공 현장, 인정서/사용처, 맺음 링크 순서다. 머리말·꼬리말은 `regulation.html`과 같다. 네 페이지는 `concepts/business-pages-review/build_business.py <company-site 경로>`로 다시 만들 수 있고, HTML을 직접 고쳐도 된다(직접 고친 뒤 스크립트를 돌리면 덮어쓴다).
- **메뉴**: `index.html`·`about.html`·`archive.html`·`support.html`·`regulation.html`의 사업영역 상위 링크, 하위 4개 항목(PC·모바일), 푸터 ‘사업영역’을 새 페이지로 바꿨다. 자료실 메뉴와 품질인정제도 항목은 그대로다. 홈의 `#firestop`·`#shutter` 구간은 남아 있고 새 페이지에서 ‘3D 시공방법’·‘작동 영상’ 링크로 연결한다.
- **사용자가 직접 지정한 내용(영업 자료에 없음)**: 내화채움구조 고객사 SK하이닉스·LG디스플레이·삼성디스플레이·삼성바이오로직스, 방화셔터의 공장·물류창고 적용, DESkey의 설계사무소·BIM 물량 산출 용도. 사용자가 ‘제2롯데타워’라고 한 곳은 카탈로그 표기대로 ‘잠실 롯데월드타워’로 썼다. ‘123층’은 자료에 없는 일반 사실이다.
- **자료 근거**: 2015 기흥·화성, 2017 롯데월드타워, 2018 평택 삼성전자, 2002 지하공동구, 2007 한국전력, 2009 KT, 2006 셔터 특허는 2025 카탈로그 연혁. 전력구·통신구·공동구 현장명과 ‘30곳 이상’(중복 제외 약 35곳)·3시간 시험성적서·SFB-100E 9mm는 공동구 방화벽 기술자료 PPTX. KT 2020 시범사업·2021~2022 1·2차는 `archive.json`. 셔터 현장 16곳과 90~180°는 무기둥 셔터 시공현장·곡선형 자료 이미지. DESkey 10배·10초·3초·AutoCAD 2014~2019는 소개 자료 이미지의 표기다. 인정서 60건(31/19/3/7)·셔터 5건은 게시 중인 인정서 파일 수다.
- **그림(2026-11-16 b4 교체)**: 사용자가 내화채움구조 현장 사진이 실제와 맞지 않는다며 해당 건물을 인터넷에서 찾아 비슷하게 그림을 만들어 넣으라고 요청했다. 세 칸 모두 직접 그린 SVG 그림으로 바꿨다 — `assets/media/business/site-hightech.svg`(평택 반도체 공장의 몬드리안풍 외벽), `site-plant.svg`(송도 삼성바이오로직스 사진을 참고한 유리 본동·루버 설비동), `site-tower.svg`(석촌호수 쪽에서 본 롯데월드타워). 사진이 아닌 그림이고 로고·사명은 넣지 않았다. `concepts/business-pages-review/make_site_art.py <company-site 경로>`로 다시 만든다. Gamma 이미지 생성은 크레딧 부족(무료 플랜, 15 남음)으로 실패해 쓰지 않았다. LG디스플레이·삼성디스플레이·SK하이닉스 건물은 참고 사진을 구하지 못해 따로 그리지 않았다. 이전 그림(3D 공장 캡처·덕트 구성도·`hero-tower.jpg`)은 파일만 남아 있다. PC 1366·모바일 390 캡처만 확인했다(`pc-business-firestop-b4.png`, `mobile-business-firestop-b4.png`). 사본은 `local-backups/doenc-business-20261116b4/`. 실제 현장 사진을 받으면 교체한다. 전력구·공동구 사진은 기술자료의 실제 시공 사진이지만 어느 현장인지 대응시키지 않았다. 셔터 현장 사진 6장은 시공현장 자료 모음 이미지에서 잘라 해상도가 낮다(약 460px).
- **검수**: `concepts/business-pages-review/`(check.mjs, checks.json, 캡처). PC 1366·모바일 390·320에서 네 페이지 모두 가로 넘침·깨진 이미지·오류 없음, 현재 탭 표시, 6개 페이지의 사업영역 메뉴가 새 페이지를 가리킴. 기존 홈·자료실 기능은 다시 검수하지 않았다(메뉴 링크만 변경).

---

# 2026-11-13 — 품질인정제도 안내 페이지 신설 (미리보기)

**최신 편집 상태다. 커밋·공개 배포 전이며 공개 홈페이지에는 이 페이지와 메뉴 항목이 없다.** 사업영역 메뉴 보강안으로 경쟁사(아이캡코리아·아그니코리아·세이프코리아·마가켐) 메뉴를 비교한 뒤, 사용자가 우리에게 없는 ‘법규·품질인정제도 설명’을 아이캡코리아 ‘건설 안전 법규’ 페이지 방식으로 넣기로 했다.

- **재개 시 보여줄 화면**: 사용자가 “홈페이지 작업 보여줘” 등으로 재개를 요청하면 공개 홈페이지 링크 다음에 아래 품질인정제도 미리보기 링크를 바로 안내한다(2026-11-13 사용자 요청). 사용자가 내용을 검토 중이며, 수정 요청 또는 커밋·배포 지시를 기다리는 상태다.
- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/regulation.html?v=20261113r1>.
- **저장**: 작업 파일은 작업공간에 그대로 있고 사본은 `.local-backups/doenc-regulation-20261113r1/`에 있다. Git 커밋·공개 배포는 하지 않았다.
- **근거 자료**: `assets/자료/3. 내화채움구조 인정제도 기술자료_(주)디오이엔씨 (07.08).pdf` 1–18쪽(사용자 지정 범위). 법령 번호·조항·수치는 이 자료 표기를 그대로 옮겼고 현행 법령 원문과 대조하지 않았다. 원본 PDF는 비공개 자료 폴더에 그대로 두며 페이지에 링크하지 않는다.
- **구성**: 새 `regulation.html` + `assets/css/regulation.css`. 상단 고정 구간 탭 6개 — 내화채움구조 정의(어두운 띠, 시행일 2021.12.23·건축법 제52조의5·공개 인정서 60건), 관련 법령(법률·시행령·규칙·고시·지침), 품질인정제도 도입(종전→현행 비교), 인정 절차(8단계), 종전·현행 기준 차이(파이프·덕트·케이블·지지구조·단열재 표), 현장 품질서류(6종·체크시트 검사 시기·수량 일치 관리). 하단에 자료실 인정서·3D 시공방법·문의 바로가기.
- **자료와 다르게 정리한 부분**: 7쪽 절차도는 3개 열 흐름도를 8단계 목록으로 줄였다(수수료 통보·납부를 한 단계로 합침, 시험기관 칸의 ‘인정신청’ 표기는 품질시험 수행·위탁 단계에 시험기관 참여로 표시). ‘납품확인서·인수증’은 자료에 이름만 있어 설명 한 줄만 넣었다. 13쪽 품질관리서 예시 이미지와 16쪽 마감리스트 예시 표는 싣지 않았다.
- **메뉴**: `index.html`·`about.html`·`archive.html`·`support.html`·새 페이지의 사업영역 하위 메뉴(PC·모바일)에 ‘품질인정제도’를 다섯 번째 항목으로 추가했다. 메뉴 이름 ‘사업영역’과 기존 4개 항목은 그대로다.
- **검수**: `concepts/regulation-review/`(check.mjs, checks.json, 캡처). PC 1366·모바일 390·320에서 가로 넘침·오류 없음, 구간 탭 표시, PC 메뉴 5개 항목이 펼침 영역 안에 표시, 4개 기존 페이지의 메뉴 링크 각 2개 확인.

---

# 2026-11-13 — 15.4초 인트로(s13) 커밋·공개 배포 완료

**현재 공개 홈페이지는 이 상태다(15.4초 인트로 s13 + 새 일반셔터 사진·29초 영상).** 사용자가 아래 s12 샘플 중 B안(약 14초)을 고르고 로고·사명이 나온 순간을 1초 더 멈추도록 요청해, 그 길이(15.4초)를 기본값으로 정리하고 `main`에 커밋·push, 기존 `gh-pages`로 공개 배포했다. 아래 기록의 ‘샘플’, ‘커밋·공개 배포 전’은 당시의 과거 상태다.

- **링크**: [공개 홈페이지](https://jay-source-2026.github.io/Jay-s-Repository/company-site/), [인트로 다시 보기](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=replay&v=20261112s13), [편집용 미리보기](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261112s13).
- **내용**: 장면·3D·효과는 그대로이고 `player.js`의 `cut` 표가 재생 시간을 28초 이야기 시간으로 변환한다. 불만 타는 도입 2초 삭제, D 낙하·충돌은 원래 속도, 로고·사명 완성 후 약 1.6초 정지(재생 8.15–9.75초), 나머지 구간은 최대 약 2.8배. 샘플용 `cut=a`·`cut=b` 선택과 28초 재생은 없앴다. 길이를 다시 조정하려면 `cut` 표의 재생 시각만 바꾸면 된다.
- **커밋·배포**: 소스 `28ba5b376d2cb4a1ebc3fa8e00de3dd358bf7122`, 배포 `ed07b57efabf10aade8d7b39ad42cc24ccf55016`. 패키지 334개 파일. gh-pages 변경은 `index.html`(player.js 캐시 `20261112s13`), `player.js`, `release.json`뿐이다.
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리키고 변경 파일 3개가 패키지와 SHA-256으로 일치한다. 공개 주소에서 PC 1366 자연 종료(`complete`), 모바일 390 SKIP, 가로 넘침 없음, 사이트 오류 없음(검수에서 차단한 분석 스크립트 2건만 기록). 기록은 `concepts/intro-short-review/`(`checks.json` 로컬, `live-checks.json` 공개, 캡처). 시점별 정지 화면만 확인했고 실제 속도감은 헤드리스에서 확인하지 않았다. 제품 메뉴·셔터·3D 기술 소개는 다시 검수하지 않았다(해당 파일 변경 없음).

---

# 2026-11-12 — 인트로 길이 단축 샘플 2종 (s12, 미리보기)

**과거 기록이다(위 s13 기록이 최신). 당시에는 커밋·공개 배포 전이었고 `cut=a`·`cut=b` 선택 기능은 s13에서 제거했다.** 인트로가 길다는 지적에 따라 같은 장면 구성을 빠르게 재생하는 단축 샘플 두 가지를 만들었다. 주소에 `cut=`이 없으면 기존 28초가 그대로 재생된다(기본값 변경 없음). 사용자가 고르면 그 길이를 기본값으로 바꾸는 작업이 남아 있다.

- **미리보기**: [A안 약 19초](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&cut=a&v=20261112s12), [B안 약 14초](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&cut=b&v=20261112s12), [기존 28초](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261112s12).
- **방식**: 장면·3D·효과 파일은 그대로 두고 `player.js`에서 재생 시간만 28초 이야기 시간으로 변환한다(`cuts` 표, 구간 사이 속도는 부드럽게 이어짐). 불만 타는 도입부를 잘라내고(A 1.2초, B 2초), D 낙하·충돌은 원래 속도 그대로, 일어서기·흔들림·로고 정리·로고 정지·O 이동·자켓이 제자리로 굴러가는 구간을 빠르게 했다(A 최대 약 2.3배, B 최대 약 2.8배).
- **파일**: `assets/js/brand-intro/player.js`, `index.html`(player.js 캐시 `20261112s12`만 변경). 다른 인트로 모듈 캐시는 s11 유지.
- **검수**: `concepts/intro-short-review/`(check.mjs, checks.json, 캡처). 기존·A·B 각각 PC 1366 자연 종료(`complete`), 모바일 390 SKIP, 가로 넘침 없음, 사이트 오류 없음(차단한 분석 스크립트 2건만 기록). 시점별 정지 화면만 확인했고 실제 속도감은 헤드리스에서 확인하지 않았다.

---

# 2026-11-12 — 일반셔터 사진·영상 교체 커밋·공개 배포 완료

**현재 공개 홈페이지는 이 상태다(인트로 s11 + 새 일반셔터 사진·29초 영상).** 사용자 요청으로 아래 일반셔터 사진·영상 교체를 `main`에 커밋·push하고 기존 `gh-pages`로 공개 배포했다. 아래 기록의 ‘미리보기’, ‘커밋·공개 배포 전’은 당시의 과거 상태다.

- **링크**: [공개 홈페이지](https://jay-source-2026.github.io/Jay-s-Repository/company-site/), [공개 셔터 영상](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=off#shutter), [편집용 미리보기](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=off&v=20261112r1).
- **커밋·배포**: 소스 `102586c2635da173670cea1e9614c7744c9d0bd1`, 배포 `e1a1cfb255b41bd2ddd823a2a9647f6fe0126550`. 패키지 334개 파일(새 미디어 3개 추가). gh-pages 변경은 `index.html`, `shutter-videos.js`, 새 미디어 3개, `release.json`뿐이다.
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리키고 변경·추가 파일 5개가 패키지와 SHA-256으로 일치한다. 공개 주소 PC 1366·모바일 390에서 새 사진 표시, 영상 29.07초 로드·포스터 200, 가로 넘침·오류 없음. 실제 재생 화면은 헤드리스에서 확인하지 않았다.

---

# 2026-11-12 — 일반셔터 사진·영상 교체 (미리보기)

**최신 편집 상태다. 커밋·공개 배포 전이며 공개 홈페이지는 s11(이전 일반셔터 사진·47초 영상)이다.** 사용자가 `assets/자료/방화셔터 자료/`에 넣은 `일반셔터 사진.png`(1672×941)와 `일반셔터 영상.mp4`(29.07초, 768×432, H.264/AAC)로 교체했다.

- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=off&v=20261112r1>, [영상 영역](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=off&v=20261112r1#shutter).
- **사진**: 메인 ‘일반 방화셔터’ 사진을 새 `assets/media/hero/shutter-standard-photo-v2.jpg`로 교체(PNG를 같은 해상도의 고화질 JPEG으로 변환, 236KB). 대체 문구·크기 속성 갱신. 이전 `shutter-standard-photo.jpg`는 파일만 남아 있고 더는 쓰지 않는다.
- **영상**: 방화셔터 영역 ‘일반셔터’ 영상을 새 `assets/media/archive/shutter/standard-shutter.mp4`로 교체(재인코딩 없이 스트리밍용 재배치만), 포스터 `standard-shutter-poster.jpg`(15초 장면), 길이 표시 00:47→00:29. 이전 `screen-shutter.mp4`는 파일만 남아 있다.
- **파일**: `index.html`, `assets/js/shutter-videos.js`(캐시 `20261112r1`), 새 미디어 3개. ffmpeg은 `pip install imageio-ffmpeg`의 내장 바이너리를 사용했다.
- **검수**: PC 1366·모바일 390에서 사진 전체 표시, 영상 메타데이터(29.07초) 로드·포스터 200, 가로 넘침·오류 없음. 실제 재생 화면은 헤드리스에서 확인하지 않았다.

---

# 2026-11-12 — s11 인트로 커밋·공개 배포 완료

**현재 공개 홈페이지는 s11이다.** 사용자 요청으로 아래 s10·s11 변경(시작부터 타는 불, 금속 D → 원래 로고색, O 뱉기 동작)을 `main`에 커밋·push하고 기존 `gh-pages`로 공개 배포했다. 아래 기록의 ‘커밋·공개 배포 전’, ‘공개 홈페이지는 s9’는 당시의 과거 상태다.

- **링크**: [공개 홈페이지](https://jay-source-2026.github.io/Jay-s-Repository/company-site/), [인트로 다시 보기](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=replay&v=20261112s11), [편집용 미리보기](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261112s11).
- **커밋·배포**: 소스 `862e0f33581a53a581184b14af3e8675a9f66e01`, 배포 `22fe3575b26b1b3e1b3d6e7fcbb247dc2fa73c49`. 패키지 331개 파일. gh-pages 변경은 인트로 파일 6개와 `release.json`뿐이다.
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리키고 변경 파일 6개가 패키지와 SHA-256으로 일치한다. 공개 주소에서 PC 자연 종료·모바일 SKIP, 가로 넘침 없음, JS·HTTP 오류 없음. 제품 메뉴·셔터·3D 기술 소개는 다시 검수하지 않았다(해당 파일 변경 없음).

---

# 2026-11-12 — D가 O를 뱉어내는 동작 강화 샘플 (s11)

**최신 편집 상태는 이 s11 샘플이다(s10 포함). 커밋·공개 배포 전이며 공개 홈페이지는 s9다.**

- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261112s11>.
- **뱉기**: 9.5–10.12초에 D가 뒤로 젖혀지며 약 7.5% 부푼다(준비). 10.15초에 앞으로 튕기며 수축하고 O가 0.72초 만에 빠르게 튀어나온다(기존 1.4초의 부드러운 이동 → 빠른 감속 발사). D는 반동으로 몇 번 흔들리다 멈추고, 나온 O는 착지 직후 찌그러졌다 돌아오는 떨림이 있다.
- **부수 수정**: 나온 O가 s10에서 11.55초에 두꺼운 금속→얇은 원반으로 갑자기 바뀌던 것을 수정(O도 D와 같은 두께·기울기로 이어지다 로고 정리 때 함께 얇아짐).
- **검수**: 9.3–12.4초 캡처 확인, 자연 종료·모바일 SKIP·오류 없음. 모듈 캐시 `20261112s11`.

---

# 2026-11-12 — 시작부터 타는 불·금속 D → 원래 로고색 전환 샘플 (s10)

**최신 편집 상태는 이 s10 샘플이다. 커밋·공개 배포 전이며 공개 홈페이지는 s9다.**

- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261112s10>.
- **불**: 0.8초 페이드 인을 없애 0초부터 완전한 불꽃. 첫 프레임 끊김을 줄이려고 재생 전 셰이더를 미리 컴파일(`renderer.compile`).
- **금속 D**: 떨어지는 D와 뱉어내는 O를 두꺼운(두께 2.9배) 은색 금속 블록으로 시작(금속성 0.9, 거칠기 0.44, 옆으로 약 20° 틀어 두께가 보임). 로고로 정리되는 11.45–13.2초에 두께·기울기가 원래대로 돌아오며 원본 로고색 `#2d5682`(doenc_mark.png 최빈색)로 바뀐다. 불 조명 세기 18→34.
- **부수 수정**: 두꺼워진 블록을 불빛 번짐 면·연기 면이 가로질러 생기던 직선 자국을 없앰(두 면 depthTest 해제).
- **검수**: PC 1366 캡처 확인(0, 3.6, 4.9, 5.8, 8.6, 10.9, 12.3, 13.7초), 자연 종료·모바일 SKIP·오류 없음. 모듈 캐시 `20261112s10`.

---

# 2026-11-12 — s9 인트로 커밋·공개 배포 완료

**현재 공개 홈페이지는 s9다.** 사용자 요청으로 아래 s7·s8·s9 인트로 변경을 `main`에 커밋·push하고 기존 `gh-pages`로 공개 배포했다. 아래 기록의 ‘커밋·공개 배포 전’, ‘공개 홈페이지는 s5’는 당시의 과거 상태다.

- **링크**: [공개 홈페이지](https://jay-source-2026.github.io/Jay-s-Repository/company-site/), [인트로 다시 보기](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=replay&v=20261112s9), [편집용 미리보기](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261112s9).
- **커밋·배포**: 소스 `d99ad27be0655f621935cedaf9d99053129325ba`, 배포 `ba9161b`. 패키지 331개 파일, 인정서 60·1·5건 유지. gh-pages 변경은 인트로 파일 7개와 `release.json`뿐이다.
- **공개 확인**: 공개 `release.json`이 소스 커밋을 가리키고, 변경 파일 7개가 패키지와 SHA-256으로 일치한다. 공개 주소에서 PC 자연 종료(`complete`)·모바일 SKIP, 가로 넘침 없음, JS·HTTP 오류 없음을 확인했다. 제품 메뉴·셔터·3D 기술 소개는 이번에 다시 검수하지 않았다(해당 파일 변경 없음).

---

# 2026-11-12 — O→자켓 전환을 겹침 없는 회전 전환으로 교체 (s9)

**최신 편집 상태는 이 s9 샘플이다. 커밋·공개 배포 전이며 공개 홈페이지는 s5다.** s8의 다른 수정(로고 크기·불 타이밍 등)은 사용자가 좋다고 했고, 자켓 전환의 흰 바탕만 다시 지적해 방식을 바꿨다.

- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261112s9>.
- **전환**: 3D 고리와 자켓 사진의 교차 페이드를 없앴다. 고리가 18.4–18.95초에 세로축으로 돌아 옆면(얇은 띠)이 되고, 그 순간 고리를 숨기면서 자켓 사진이 가로 27%에서 0.6초에 펼쳐진다(`scene.js` flip, `player.js` scaleX). 반투명 겹침이 없어 뒤에 비치는 바탕이 없다. 은색 변화는 17.6–18.4초로 앞당김.
- **검수**: 18.3–19.6초 캡처 확인, 자연 종료·SKIP·오류 없음. 모듈 캐시 `20261112s9`.

---

# 2026-11-12 — s7 후속 수정: 로고 혹 캐시·로고 크기·불 타이밍·자켓 전환 (s8)

**최신 편집 상태는 이 s8 샘플이다. 커밋·공개 배포 전이며 공개 홈페이지는 s5다.** 아래 s7 기록 위에 사용자 지적 4건을 고쳤다.

- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261112s8>.
- **D 밑 동그라미**: 원인은 s6 윤곽의 필렛 오류. 파일은 s7에서 이미 고쳤지만 `logo-vector.json`에 버전 표시가 없어 브라우저가 s6 캐시를 쓴 것으로 판단, fetch 주소에 `?v=`를 붙였다(추정이며 사용자 화면에서 확인 필요).
- **로고 크기**: 완성 로고 0.56→0.32(모바일 0.416→0.26)로 줄여 마크 높이를 DOENC 글자 묶음 높이의 약 1.3배에 맞추고 마크·글자를 다시 가운데 정렬했다.
- **불 타이밍**: 불꽃 면이 D가 닿기 전부터 줄던 문제(4.35초에 폭 55%·높이 축소, 빛 번짐 선행 감소)를 제거. 이제 떨어지는 밑변이 불꽃 끝(약 3유닛)에 닿는 순간부터만 눌린다. 옆면 직선 잘림은 부드러운 감쇠로 바꿨다.
- **자켓 전환**: 밝은 은색 도넛이 자켓 사진 뒤에 흰 바탕처럼 비치던 것을 수정. 변형 끝에서 고리를 얇게(안지름 확대), 색을 어두운 강철색으로, 클리어코트 제거, 교차 페이드 시점 조정(자켓 18.5–19.15초, 고리 18.6–19.1초).
- **검수**: PC 1366·모바일 390 캡처 확인, 자연 종료·SKIP·오류 없음·가로 넘침 없음. 모듈 캐시 `20261112s8`.

---

# 2026-11-12 — 인트로 불 실사화·로고 선명도/축소·착지 진동 샘플 (s7)

**최신 편집 상태는 이 s7 샘플이다. 커밋·공개 배포 전이며 공개 홈페이지는 s5다.** 사용자가 s6를 삭제하라고 해 작업 파일을 공개본(s5)으로 되돌린 뒤, 스토리·시간(28초)은 그대로 두고 새로 만들었다. 사용자가 저장한 `motionsites-web-builder` 스킬의 캡처→검수→수정 절차로 진행했다.

- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261112s7>. 공개 주소는 아직 s5.
- **불**: `brand-intro/fire.js` 재작성. 앞뒤 3겹 불꽃 면, 높이가 다른 세 갈래 불길과 바닥 불씨층, 흑체 색상(진홍→주황→노랑)과 부드러운 노출 처리, 그을린 끝·푸른 밑동, 주변 빛 번짐, 바닥에 고이는 빛, 깜빡이는 조명, 식어가는 불티 150개, 연기 개선. D 밑변에 눌려 꺼지는 제한(ceiling/left/right)은 유지.
- **로고**: 윤곽을 직선·타원 기반의 깨끗한 벡터로 교체(`logo-vector.json` `paths`, 이전 피팅은 `pathsFit`). s6 윤곽 데이터를 가져오되 **아래 모서리 필렛이 바깥으로 도는 혹 모양 오류**를 접선 3차 곡선 1개로 고쳤다(바닥 208.80px, 원본 208.83px). 곡선 분할 24→72, 베벨 6단, 클리어코트 재질, 글자 텍스처 4096×1120·이방성 필터링, 그림자 4096, 렌더 배율 상한 3배·900만 픽셀(1920×1080에서 2배), 디더링. O 중앙의 작은 점(변형 메시 중심 패임)도 제거.
- **크기**: 처음 D 0.70→0.62, 완성 로고 0.63→0.56(모바일 0.468→0.416), DOENC 글자 0.9→0.8(모바일 0.828→0.736). 배치는 중심 기준으로 같은 비율 축소.
- **착지**: 낙하를 가속 낙하로 바꿔 5.35초에 내리꽂힌다. 카메라 상하·좌우·기울기 진동(약 1.7초 감쇠), D의 작은 튐·눌림, 바닥 충격 고리 강화, 새 `brand-intro/impact.js`의 바닥 먼지와 옆으로 튀는 불티.
- **검수**: `concepts/intro-s7-review/`(전후 캡처, `shoot.mjs`·`func.mjs`). 소프트웨어 렌더링 헤드리스 브라우저에서 PC 1366·1920, 모바일 390 장면을 눈으로 확인. 자연 종료(`complete`)·모바일 SKIP·메인 inert 해제, 가로 넘침 없음, 페이지 JS·사이트 HTTP 오류 없음, 불꽃이 D 밑변을 넘지 않음. 실제 GPU에서의 재생 속도와 320px·모션 축소·섹션 링크는 이번에 다시 확인하지 않았다(해당 코드는 변경 없음).
- **파일**: `fire.js`, 새 `impact.js`, `logo.js`, `scene.js`, `player.js`(버전), `logo-vector.json`, `index.html`(player 버전만). 모듈 캐시 `20261112s7`. `intro-boot.js`·CSS·메인 HTML은 변경 없음.
- **저장**: s6 사본은 `.local-backups/doenc-home-intro-20261111s6/`, s6 검수 폴더 `concepts/logo-sharpness-review/`에 남아 있다(삭제 여부 미정). 포트 8000 서버는 일반 백그라운드 실행으로 유지 중.

---

# 2026-11-11 — 로고 축소·선명도 개선·O 자체를 자켓으로 변형 (s5)

**최신 홈페이지 인트로는 이 s5다.** 사용자 요청으로 로고를 약 10% 줄이고 선명도를 높였으며, 두 번째 작은 동그라미를 분리하는 동작을 없애고 로고 O 자체가 자켓이 되도록 수정했다. 구현·로컬 검수·커밋·공개 배포·공개 브라우저 검수를 완료했다. 아래 s4/s3는 이전 기록이다.

- **링크**: [공개 홈페이지](https://jay-source-2026.github.io/Jay-s-Repository/company-site/), [인트로 다시 보기](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=replay&v=20261111s5), [편집용 미리보기](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261111s5).
- **공개 반영 완료**: 소스 `842cc6647cb67c26fdaf336bb30dce4552223955`, 배포 `64b6f7d04de8a188dced50bebb9d48b739f9c621`, GitHub 실행 `42976874960` 성공. Pages `2026-11-11T07:05:45Z` built. 공개 일반 URL의 변경 파일 6개가 검수 패키지와 SHA-256으로 일치한다. 패키지 332개 파일·참조 297개·기존 미디어/문서 280개·PDF 66건과 기존 메인 hero HTML 보존을 확인했다. 공개 PC 인트로/O 변형/자연 종료·제품 메뉴, 모바일 SKIP·메뉴 작동을 통과했다. 후속 검증 기록 커밋은 런타임을 바꾸지 않는다.
- **동작 정리**: 처음 막힌 D가 불을 눌러 끄고 일어선 뒤 내부 조각이 빠져 원래 D/O 로고를 만드는 부분은 유지한다. 14.85초부터 로고의 O 전체가 이동·확대되고 중심이 열리며 자켓으로 변한다. 같은 O 메시를 계속 사용하고 로고 자리에 별도 고리나 작은 동그라미를 남기지 않는다. 자켓 굴림 → 기존 문구·보드·자켓 메인 화면 연결은 기존 28초 흐름을 유지한다.
- **크기·선명도**: 처음 D 크기 0.78→0.70, 완성 로고와 DOENC 글자 90%. 원본 윤곽·비율은 유지한다. 곡선 분할 16→24, 모서리 분할 3→4, 글자 텍스처 1536×420→2048×560, 기본 렌더링 목표 2배/고밀도 최대 2.25배·600만 픽셀 상한으로 개선했다. 과도한 입체감은 추가하지 않았다.
- **검수**: `concepts/o-morph-review/checks.json`. 실제 O 객체 동일성, 이동 시작 전후 위치·크기 연속성, 남는 O 고리 없음, 중심 열림, D 크기·렌더링 해상도, 불꽃 압착·착지 진동, 기존 이미지 착지 위치, 자연 종료·SKIP·재방문·모션 축소·직접 링크·오류 복구를 확인했다. 1920/1366/390/320px 가로 넘침 없음. 기존 제품/셔터 메뉴·기술 3D 검수 통과, 페이지 JS·사이트 HTTP 오류 없음. 주요 장면과 모바일 캡처를 시각 확인했다.
- **보존·서버**: 기존 메인 HTML 영역·signature CSS/JS, 원본 로고/벡터, 보드·자켓 원본 이미지, SKIP·착지 효과·기술 3D·자료를 보존한다. 포트 8000의 기존 서버를 재사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 시작한다. 다른 서비스 종료나 중복 실행을 하지 않는다.
- **저장**: 변경 전 `.local-backups/doenc-home-intro-s5-before/`, 완료 사본 `.local-backups/doenc-home-intro-20261111s5/`. 근거·해시는 `concepts/o-morph-review/sources.json`·`before.json` 및 후속 완료 기록을 따른다. 기존 미커밋 자료와 별도 시안은 보존한다. 백업은 Git 커밋·공개 배포와 구분한다.

---

# 2026-11-11 — 로고 인트로를 기존 홈페이지 메인에 연결 (s4)

**최신 작업은 별도 s3 시안이 아니라 홈페이지에 연결된 이 인트로다.** 사용자가 현재 배포된 메인의 문구·보드·자켓을 유지하면서 새 인트로에서 자켓이 굴러 들어오게 연결하고, 영상 SKIP·D 선명도·착지 진동을 요청했다. 구현·로컬 검수·기존 GitHub Pages 공개 반영·공개 브라우저 검수를 완료했다. 아래 s3/s2는 이전 별도 시안 기록이다.

- **공개 반영 완료**: 소스 `2fe0490a3d707219a2f304335db61724875edc98`, 배포 `a9ce7ac026405060185e8db9c03021ee37c78f47`, GitHub 실행 `42973874278` 성공. Pages `2026-11-11T06:39:23Z` built. [공개 인트로부터 보기](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?intro=replay&v=20261111s4). 공개 일반 URL의 변경 파일 15개가 검수 패키지와 SHA-256으로 일치한다. 패키지 332개 파일·참조 297개·기존 미디어/문서 276개·PDF 66건 보존 및 기존 메인 hero HTML 동일성을 확인했다. 공개 PC 자연 종료·제품 메뉴, 모바일 SKIP·메뉴 작동을 통과했다. 후속 완료 기록 커밋은 런타임을 바꾸지 않는다.
- **연결 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?intro=replay&v=20261111s4>. 공개 주소도 이 연결본이다: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. `?intro=replay`는 인트로부터 다시 보기, `?intro=off`는 메인 바로 보기다.
- **메인 연결**: 28초 인트로. D 화재 진압·일어서기·흔들기 → 막힌 D의 내부 조각 분리·회사 로고 → 막힌 O 내부 조각 분리 → 자켓 → 굴림 → 기존 메인. 마지막에 시안용 문구/보드를 별도로 그리지 않고 실제 `signature-hero`의 문구·제품·메뉴를 보여준다. 페이지 이동이나 새로고침 없이 자켓 이미지를 기존 DOM 이미지의 실제 위치/크기에 맞춘 뒤 인트로를 제거한다. 기존 메인 HTML·CSS·제품 캐러셀은 보존했다.
- **제품 선명도**: 배포된 `doenc-board-isolated-v1.webp`(1510×1041)와 `doenc-jacket-isolated-v1.webp`(1312×1199)를 그대로 사용한다. 3D로 열린 작은 조각에서 고해상도 자켓 이미지로 전환해 회전·이동시키는 혼합 연출이다. 기존 이미지가 실제 3D 메시가 되었다고 설명하지 않는다.
- **D 개선·충격**: 원본 윤곽을 매끈한 cubic Bézier 곡선으로 정리했다. 시작 크기는 기존 대비 78%, 두께는 0.38→0.14 장면 단위로 줄이고 과한 금속 테두리 반사·자기 그림자 얼룩을 제거했다. 원본 마크의 비율·위치·구멍은 유지한다. 5.35초 접촉 때 짧게 감쇠하는 화면 떨림·바닥 파동을 추가했다. 불꽃·불씨는 D 아랫면에 눌려 완전히 꺼진다.
- **SKIP·재생**: 첫 홈 방문에서 재생하며 오른쪽 위 `영상 SKIP`은 3D 로딩 전부터 작동한다. 같은 탭의 복귀 방문, 섹션 직접 링크, 동작 줄이기 설정에서는 메인을 바로 보여준다. 일시정지/재생·오류 시 메인 복구를 제공한다. 인트로 중에는 배경 메뉴를 inert 처리하고, 끝/건너뛰기에서 복구한다.
- **성능·기존 기능**: 고해상도 이미지가 움직이는 마지막 구간에는 숨겨진 WebGL 장면을 계속 렌더링하지 않는다. 완료/건너뛰기에서 리소스를 정리하며 기존 시공 3D는 그 뒤 초기화한다. 제품 메뉴 5종·셔터 사진 4종·영상 메뉴 5종·인정서 60건과 문의 폼을 유지한다.
- **검수 완료**: `concepts/home-intro-review/checks.json`. D/O 실제 채움·분리, 불꽃 압착, 충격 시점, 고해상도 원본 사용, 착지 위치/크기 일치, 실제 재생 종료, 로딩 중 SKIP, 재방문·모션 축소·섹션 링크·WebGL 대체 화면, 제품/셔터 메뉴 및 기존 시공 3D를 확인했다. 1920/1366/900/390/320px 가로 넘침 없음. 초기 검수 브라우저가 전환 때 종료되어 숨겨진 렌더링과 강제 context loss를 정리한 뒤 전체 검수를 완료했다. 최종 페이지 JS·사이트 HTTP 오류 없음. 주요 장면/모바일 캡처 및 원본 마크 경계 대조는 같은 폴더에 있다.
- **파일·보존**: `index.html`, `assets/css/brand-intro.css`, `assets/js/intro-boot.js`, `assets/js/brand-intro/`, `assets/media/intro/`, `explorer.js`의 초기화 시점만 변경. 원본 로고·제품 이미지·자료·기술 모델·기존 s3/m2 시안 및 기존 미커밋 자료는 보존한다. 수정 전 `.local-backups/doenc-home-intro-s4-before/`, 완료 사본 `.local-backups/doenc-home-intro-20261111s4/`. 백업은 공개 배포와 구분한다. 실행 중인 포트 8000 서버를 재사용한다.

---

# 2026-11-11 — 로고 원형 복원·막힌 D/O 내부 조각 분리·압착 소화 개선 (s3)

**최신 3D 시안은 이 기록을 기준으로 한다.** 사용자의 후속 요청에 따라 처음 D를 구멍 없이 막힌 형상으로 시작하고, 내부 조각이 빠져 원래 회사 마크를 만든 뒤 막힌 O의 내부 조각도 분리되어 자켓이 되도록 수정했다. **별도 편집용 시안이며 커밋·공개 배포 전이다.** 아래 s2는 직전 작업 기록이다.

- **최신 시안**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/concepts/logo-story/?v=20261111s3>. 처음부터 32초 재생하며 마지막 화면에서 멈춘다. 동작 줄이기 설정이면 마지막 화면에서 시작하므로 하단 다시 재생으로 전체 연출을 확인한다. GitHub 로그인이 필요할 수 있다.
- **원본 로고 적용**: `assets/images/doenc_mark.png`의 알파 경계에서 D 외곽·내부 구멍·분리된 O를 직접 추출했다. 기존 손으로 근사한 경로와 구체 O를 대체하고 원본의 비율·위치·타원 형태를 적용했다. 원본 384×220 픽셀의 계단 모양만 작은 범위에서 매끈하게 보정했다. `review/outline-check.json`에서 원본/보정 윤곽의 마스크 일치율 99.77%/99.38%, 차이는 원본 경계 2px 이내임을 확인했다. 입체 모서리·광택은 연출이다.
- **분리 순서**: 10.15초까지 막힌 D → 실제 내부 조각 이동·D 구멍 드러남 → 11.55초 이후 원래 마크의 채워진 O 형성 → 14.85초부터 O 내부 조각 분리 → 채워진 작은 조각이 벌어져 자켓 단면으로 변형. 최종 로고 정렬 시에는 정면 카메라로 비율을 유지한다. 원본 로고 파일은 수정하지 않았다.
- **불꽃 압착**: D의 실제 곧은 아랫면과 바닥 사이 간격에 불꽃 높이를 연결했다. 불꽃·불씨를 아랫면과 접촉 폭 안에서 잘라 D 위/뒤로 솟는 현상을 막았다. 5.35초 바닥 접촉 시 완전히 꺼지고 D가 일어나도 다시 나타나지 않는다. 잔연기만 잠시 남는다.
- **화질**: 스튜디오 HDR 1K→2K, 그림자 1024→2048, 최대 2배 렌더링(총 480만 픽셀 상한), 로고 모서리 노멀 보정, 금속·보드 1K/내피 512px 재질을 적용했다. 기존 자켓 형상에 시안 전용 UV를 추가해 표면 재질을 실제로 표시한다. 인정서 기반 제품 치수·판금 분할과 원본 기술 모듈은 유지한다.
- **검수 완료**: `concepts/logo-story/review/checks.json`의 25개 시점·6개 화면 크기(1920/1440/1366/900/390/320px), 실제 메시 교차로 D/O의 채움·빈 구멍과 작은 조각의 개방 순서를 확인했다. 화염·불씨 높이가 D 아랫면을 넘지 않고 접촉 후 재점화하지 않음을 확인했다. 재생/정지/다시 재생/키보드 탐색/전체화면/끝에서 정지/모션 축소/WebGL 대체 화면 통과. JS·셰이더·사이트 HTTP 오류 없음. 최종 캡처 `solid-d.png`, `pressure.png`, `pressed.png`, `d-cut.png`, `exact-logo.png`, `o-cut.png`, `open-seed.png`, `final-hq.png`, `verified-1366/390/320.png`를 확인했다.
- **보존·저장**: 수정 전 `.local-backups/doenc-logo-story-s3-before/`, 완료본 `.local-backups/doenc-logo-story-20261111s3/`. `sources.json`·`completion.json`에 근거·해시·검수 범위를 저장했다. 공개 메인 파일·원본 로고/제품/기술 모듈·직전 `material-motion/` 시안은 기록된 해시와 일치한다. 백업은 Git 커밋 또는 배포가 아니다.
- **공개본·서버**: 공개 홈페이지 <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>는 기존 문의 폼 개선 완료본이다. 편집용 8000 서버는 기존 것을 재사용했다. 서버가 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`를 터미널 세션을 유지해 실행하며 다른 서비스 종료나 중복 실행을 하지 않는다.

---

# 2026-11-11 — D 화재 진압 → O → 내화자켓 브랜드 스토리 시안

**마지막 요청과 최신 3D 시안은 이 기록을 기준으로 한다.** 사용자가 회사 마크의 ‘D에서 O가 빠져나오는’ 인상을 살려, 화재를 D의 곧은 면으로 눌러 끄고 → 일어서서 몸을 흔들고 O를 내보내고 → DOENC 로고를 보여주고 → O에서 작은 o가 나와 내화자켓으로 변하고 → 보드 옆까지 굴러간 뒤에만 슬로건이 나타나는 실사풍 3D 연출을 요청했다. `concepts/logo-story/`에 **32초 별도 시안**을 제작했다. 공개 홈페이지와 직전 `material-motion/` 시안은 그대로 보존했다. **커밋·공개 배포 전의 편집용 시안이다.**

- **최신 시안 링크**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/concepts/logo-story/?v=20261111s2>. 다음에 ‘마지막 시안/3D 애니메이션’을 보여달라고 하면 이 링크를 우선한다. GitHub 로그인이 필요할 수 있다. 현재 공개 홈페이지는 <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>이며 아래 문의 폼 개선 완료본이다.
- **순서·시간**: 0~2.4초 불꽃, 2.4~6.4초 D 진입·누르기·진압, 6.45~10.1초 일어서기·흔들기, 10.15~14.85초 O 방출·DOENC/주식회사 디오이엔씨 표시, 14.85~20.15초 작은 o 방출·자켓 형상 변환, 20.3~26.1초 보드 옆으로 굴러가 정지, 26.4초 이후에만 ‘우리는 기술을 만들고 / 기술은 안전을 만듭니다.’ 문구 등장. 32초에서 완성 화면을 유지한다. 시작에 상단 메뉴·슬로건을 표시하지 않는다.
- **모델·연출**: 실제 `doenc_mark.png`의 비스듬한 D 외곽·타원 구멍·분리된 타원을 기준으로 입체 마크를 만들었다. D의 곧은 면을 바닥에 맞추는 회전과 누르기, 일어나 몸을 터는 동작, O가 구멍에서 빠져나오는 궤적을 연결했다. 불꽃·연기·불씨·화염 조명은 코드로 만든 브랜드 연출이다. 작은 o의 둥근 단면을 실제 자켓 모델의 판금/내피 단면으로 직접 변형하며, 투명한 두 모델이 겹치는 방식은 최종본에서 제거했다. 굴림의 이동 거리와 회전량을 연동했다.
- **재질·자료**: 푸른 유광 마크, 검은 스튜디오 바닥, 은빛 자켓·검은 내피·흰 분할 보드. Poly Haven `Studio Small 09` 1K HDR(CC0)과 현재 Three.js r185용 공식 HDRLoader(MIT)를 로컬에 저장했다. 출처·수정 범위·해시는 `concepts/logo-story/sources.json`, 라이선스는 `assets/CREDITS.txt`·`THREE-LICENSE.txt`에 있다. 원본 로고·사진·제품 기술 모듈은 수정하지 않았다. 불 진압은 상징적 회사 이야기이며 제품 시험이나 시공 순서로 표시하지 않는다.
- **검수 완료**: `concepts/logo-story/review/checks.json`. 17개 시점의 이야기 순서·초기 슬로건 숨김·진압 후 화염 소멸·O/작은 o/형상 변환·굴림·마지막 문구를 확인했다. 실제 재생 중 진압, 자동 재생·정지·재시작·키보드 탐색·PC 전체화면·32초에서 정지, 모션 축소·WebGL 대체 화면을 통과했다. 1920/1440/1366/900/390/320px 가로 넘침 없음. 주요 장면 및 PC 1366×650·모바일 최종 캡처를 시각 검토했다. 페이지 JS·셰이더·사이트 HTTP 오류 없음.
- **저장·보존**: 새 시안·조명·검수 파일을 작업공간에 저장했다. `.local-backups/doenc-logo-story-20261111s2/`에 복원 사본을 저장하며 Git 커밋/배포와 구분한다. 공개 메인 파일과 직전 `material-motion/`의 기록된 해시를 대조해 보존을 확인했다. 원본 자료와 기존 미커밋 파일을 유지한다. 미리보기는 실행 중인 포트 8000의 기존 `company-site` 서버를 재사용한다.

---

# 2026-11-11 — 전체화면 제품 3D 애니메이션 재제작 시안

**마지막 요청은 첫 화면 A/B/C 디자인이 아니라, 이전 결과가 만족스럽지 않아 다시 요청한 3D 애니메이션 시안이다.** 사용자는 아이캡코리아 메인처럼 전체 화면에 보드·내화자켓을 보여주고, 자켓이 굴러가며 “우리는 기술을 만들고 / 기술은 안전을 만듭니다.” 문구가 나타나는 샘플을 요청했다. `concepts/material-motion/`에 새 시안을 만들었다. **현재 편집용 별도 시안이며 커밋·공개 배포하지 않았다. 공개 홈페이지는 아래 문의 폼 개선 완료본을 유지한다.**

- **시안 바로 보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/concepts/material-motion/?v=20261111m2>. 다음에 ‘마지막 3D 시안’을 요청하면 이 주소부터 보여준다. 기존 `hero-signature/`·`model-studies/`의 오래된 비교 시안과 구분한다. GitHub 로그인이 필요할 수 있다.
- **장면**: 회백색 스튜디오 배경, 전체 화면 3D, 큰 제품 근접 장면에서 시작한다. 자켓이 바닥을 따라 오른쪽으로 굴러가고 카메라가 물러나며 문구가 두 줄로 나타난다. 마지막에는 오른쪽 보드·자켓과 왼쪽 문구를 유지한다. 14초 후 정지하며 다시 재생할 수 있다. 모바일은 문구 위·제품 아래 구도다.
- **제품**: 실제 제품 사진과 기존 인정서 근거의 `openingJacket` 250A 모델을 재사용한다. 은색 접힘 외피·검은 내피·고리·나비볼트를 표현하고 미설치 제품의 별도 브라켓/고정 나사는 표시하지 않는다. 보드는 두 장 분할·원형 구멍·얇은 단면을 모델링했다. 굴러가기·조명·화면 크기는 브랜드 연출이며 시공 방법이나 실제 설치 치수로 표시하지 않는다. 참고 홈페이지의 영상·사진·로고를 복제하지 않았다. 근거와 입력 해시는 `concepts/material-motion/sources.json`에 있다.
- **조작**: 재생/일시정지, 처음부터 다시 재생, 재생 위치 이동, PC 전체화면. 모션 축소 설정에서는 완성 화면을 먼저 보여준다. 화면 밖/숨긴 탭의 재생을 멈추며 WebGL 미지원 시 기존 제품 이미지와 문구를 표시한다. 상단·문의·자재 링크는 기존 홈페이지에 연결한다.
- **검수 완료**: `concepts/material-motion/review/checks.json`. 1440/1366/900/390/320px 가로 넘침 없음, 1366×650 낮은 화면·390/320px 최종 구도, 실제 재생/정지/재시작·키보드 위치 이동·전체화면·끝에서 정지·모션 축소·WebGL 대체 화면을 확인했다. 이동 거리와 회전량의 관계 및 바닥 높이 유지도 확인했다. 최종 `final-desktop.png`, `final-laptop.png`, `final-mobile.png`, `final-small-mobile.png`, `opening-desktop.png`를 시각 검토했다. 페이지 JS/사이트 HTTP 오류 없음.
- **보존·서버**: 시안의 HTML/CSS/JS·근거·검수 파일은 작업공간에 영구 저장한다. `/tmp` 임시 시안에 의존하지 않는다. 기존 메인 HTML·CSS·3D 모듈의 해시가 변경 전과 동일하다. 기존 미커밋 자료를 보존한다. 포트 8000의 `company-site` 서버를 사용하며 종료됐을 때만 기존 재실행 명령을 사용한다. 이번 검수에서는 일반 백그라운드 서버가 종료되어 터미널 세션을 유지하는 방식으로 재실행했다. 복원 사본은 `.local-backups/doenc-material-motion-20261111m2/`에 있다.

---

# 2026-11-11 — 시뮬레이션 메뉴·자재 문구 정리·문의 폼 개선

**현재 최신 상태는 이 기록을 기준으로 한다.** 3D 왼쪽 대메뉴를 ‘내화채움구조 시공 시뮬레이션’·‘내화구조 시공 시뮬레이션’으로 변경하고 자재 제목과 지정 안내 문구를 정리했다. 문의 영역은 참고 사이트의 항목별 폼 구성을 반영해 밝은 바탕·명확한 입력 테두리·PC 두 열/모바일 한 열로 개선했다. **브라우저 검수와 기존 GitHub Pages 공개 배포를 완료했다.** 아래 11월 10일 기록은 직전 상태다.

- **커밋·배포 완료**: 소스 `42b6f217aacedb375846ff23a4954df61f057bad`, 배포 `feb319e3040c8626bdb4bbe63ab0b7ed3d2b98d9`. GitHub 실행 `42933254060` 성공, Pages는 `2026-11-11T00:41:35Z`에 `built`로 완료됐다. 게시 패키지 320개 파일·참조 275개·기존 미디어/문서 276개·PDF 66건 보존을 확인했다. 공개 일반 URL의 변경 실행 파일 7개와 `release.json`이 검수 패키지의 SHA-256과 일치하며, 공개 PC/모바일 폼·메뉴명·자재 상세 문구·사업부 선택 검수를 통과했다. 후속 완료 기록 커밋은 실행 파일을 바꾸지 않는다. [공개 문의 폼](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?v=20261111r1#contact).
- **편집용 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261111r1#contact>. [3D 메뉴](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261111r1#technology), [자재 소개](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261111r1#firestop). 공개 주소는 <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>.
- **문구**: 자재 영역 제목은 ‘내화채움구조 자재’. 보드의 ‘기본 두께’는 ‘두께’로 바꾸고 ‘2025 카탈로그 기준’을 삭제한다. 블랭킷의 ‘공급 규격은 카탈로그의 일부 예입니다.’와 밴드의 ‘밀도·팽창률은 카탈로그 내화밴드 제품군 기준입니다.’만 삭제하고 후속 규격/시공 안내는 그대로 남긴다. 제품 수치·이미지·내부 출처 기록은 유지한다.
- **문의 폼**: ‘도면과 현장 조건을 알려주세요’를 삭제하고 ‘문의하기’로 정리한다. 성함·회사명(선택)·연락처·이메일·문의 분야·문의 유형·문의 내용을 구분한다. 필수 표시, 자동완성, 전화/이메일 입력 형식, 공백만 입력한 필수 항목 검사, 오류 포커스와 접근성 상태를 제공한다. 모바일은 입력 폼을 연락처 카드보다 먼저 표시한다. 참고: <https://www.eyecapkorea.com/ko/support/contact>.
- **메일 동작**: 기존 방문자 메일 앱 방식을 유지한다. ‘메일로 문의하기’를 누르면 선택 사업부와 모든 작성 내용이 채워진 메일 작성창이 열린다. 사용자가 메일 앱에서 발송해야 하며, 홈페이지에서 접수 완료를 표시하지 않는다. 도면 첨부는 열린 메일에서 진행하도록 안내한다. 셔터는 firescreen@doenc.com, 다른 네 분야는 firestop@doenc.com이다. 검수에서는 실제 이메일을 보내지 않았다.
- **검수**: `concepts/contact-form-review/checks.json` 및 PC 1366·모바일 390/320 캡처. 1440/1366/900/760/390/320px 가로 넘침·입력창 크기, 공백/누락/이메일 오류, 문의 분야 5종의 메일 수신자와 전체 본문, 보드/블랭킷/밴드 상세 문구, 3D 1366×768/650·390px 메뉴를 확인했다. 제품 메뉴 5종·셔터 사진 4종·셔터 영상 메뉴 5종·3D 인정서 60건 유지. JS/사이트 HTTP 오류 없음. 로컬 참조 83개 및 JS 구문 검사 통과.
- **파일·캐시**: `index.html`, `assets/css/home.css`, 새 `assets/css/contact.css`, `assets/js/main.js`, `product-data.js`, `materials.js`, `explorer.js`(제품 데이터 import 캐시만). 변경 모듈과 메인 CSS 캐시는 `20261111r1`. 3D 형상·시방·사진·영상·PDF는 수정하지 않았다.
- **백업·서버**: `concepts/contact-form-review/backup.json`에 수정 전 백업 경로가 있다. 완료 파일은 동일 백업의 `after/`에 저장한다. 포트 8000 기존 서버가 꺼져 있어 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 재실행했다. 서버는 실행 중일 때 재사용하고 중복 실행·다른 서비스 종료를 하지 않는다. 기존 미커밋 `company-promo/`와 자료 발췌는 보존한다.

---

# 2026-11-10 — 셔터 인정서별 영상 메뉴·사업 소개 영역 삭제·공개 배포 완료

**현재 최신 상태는 이 기록을 기준으로 한다.** 사용자 요청으로 셔터 아래의 ‘설계에서 시공까지, 안전을 연결하는 기술’ 영역을 삭제하고, ‘방화셔터 인정서 보기’ 바로 위에 ‘방화셔터 작동 영상 보기’ 메뉴를 추가했다. 검수를 마치고 기존 GitHub Pages에 공개 반영했다. 아래의 배포 준비·미리보기 기록은 당시 상태다.

- **커밋·배포 완료**: 소스 `a0577bfcc04f163b839a5cd212a902f0eafc55e0`, 배포 `ca24b76f3d8410b7f10496e53ad2b1507a47ff8f`. GitHub 실행 `42767115595`는 성공했고 Pages는 `2026-11-10T06:24:26Z`에 `built`로 완료됐다. 공개 반영에 약 10분이 걸렸지만 재시도 없이 성공했다. 패키지 319개 파일의 참조 274개와 PDF·이미지·게시용 미디어 276개 보존을 확인했다. 공개 일반 URL의 변경 실행 파일 6개 및 `release.json`이 검수 패키지와 SHA-256으로 일치한다. 공개 브라우저에서 두 영상 실제 재생·메뉴·준비 중 화면·PC/모바일 배치 검수를 통과했다. 이 결과의 후속 기록 커밋은 실행 파일을 바꾸지 않는다.
- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261110r2#shutter>. 공개 홈페이지는 <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. [최신 셔터 페이지](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?v=20261110r2#shutter).
- **영상 메뉴**: 인정서 5종의 제품명·인정번호를 표시한다. 일반셔터 FDS-OTS24-0807-1은 기존 전체 47.292초 영상, 와이어 권취형 대형셔터 FDS-OTS26-0630-2는 기존 전체 140.033초 영상을 같은 플레이어에서 선택·재생한다. 대형셔터·철재셔터·투시형 철재셔터는 보유 영상이 없어 ‘영상 준비 중’으로 표시한다. 사용자에게 표시 방식의 선택지를 안내했고, 답변이 없는 상태에서는 5종 표시를 기본으로 적용했다. 다른 종류의 영상을 대신 연결하지 않았다.
- **동작·배치**: 두 펼침 메뉴는 한 번에 하나씩 열린다. 영상 전환 시 이전 재생을 멈추고 제목·인정번호·포스터·재생시간을 갱신한다. 준비 중 항목은 이전 영상을 비우고 안내 화면을 표시한다. 키보드 선택·모바일 영상 위치 이동·실패 시 다시 불러오기를 지원한다. 가로/세로 영상의 원래 비율을 유지하며 낮은 PC 화면은 메뉴를 펼쳤을 때 제목/간격을 줄여 전체 메뉴와 영상 자막을 표시한다.
- **영역 삭제·메뉴**: 셔터 다음은 문의 영역이다. 삭제된 사업 소개에 연결되던 4개 페이지의 상단/모바일/하단 메뉴를 현재 자재 소개와 해당 자료실로 연결했다. 회사소개·자료실 본문은 보존한다.
- **검수**: `concepts/shutter-video-menu-review/checks.json` 및 PC 1366×768/650·모바일 390/320px 캡처. 두 실제 영상 재생·길이/비율·연속 선택·키보드·준비 중 화면·실제 요청 실패 후 재시도·PDF 5종·삭제 영역/메뉴 연결을 확인했다. 제품 메뉴 5종·셔터 사진 4종·3D 인정서 60건 및 초기화 유지. JS/사이트 HTTP 오류·가로 넘침 없음. 첫 실행 중 서버/브라우저 세션이 종료되어 서버를 재실행한 뒤 전체 최종 검수를 통과했다.
- **파일·캐시**: `index.html`, 공통 메뉴가 있는 `about.html`/`archive.html`/`support.html`, `assets/css/home.css`, 새 `assets/js/shutter-videos.js`. 메인 CSS/새 영상 모듈 캐시는 `20261110r2`. 원본/게시용 영상·사진·인정서 PDF·3D 모듈은 수정하지 않았다.
- **백업·서버**: `.local-backups/doenc-shutter-video-menu-20261110T060230Z/`에 수정 전, `after/`에 완료 파일을 저장한다. 미리보기는 포트 8000의 기존 `company-site` 서버를 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행하며 다른 서비스 종료·중복 실행을 하지 않는다. 원본 자료와 기존 미커밋 `company-promo/`·자료 발췌를 보존한다.

---

# 2026-11-10 — 메인 와이어 셔터 사진 교체·영상 버튼 삭제·최신 홈페이지 공개 배포 완료

**현재 최신 상태는 이 기록을 기준으로 한다.** 사용자가 지정한 와이어 권취형 방화셔터 사진으로 교체하고 메인 사진 아래 ‘작동 영상 보기’를 삭제했다. 지금까지 저장된 홈페이지 작업을 `main`에 커밋·push하고 기존 `gh-pages`로 공개 배포했다. 아래 ‘배포 준비’, ‘미리보기’, ‘공개 배포 전’ 기록은 당시의 과거 상태다.

- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. [최신 버전](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?v=20261110r1).
- **메인 사진·버튼**: `assets/자료/방화셔터 자료/와이어 권취형 방화셔터.jpg`(1400×1050)를 게시용 `assets/media/hero/shutter-wire-photo.jpg`에 바이트 그대로 복사했다. 원본 비율·전체 사진을 표시한다. 메인 사진 아래 ‘작동 영상 보기’와 연결된 메인 영상 패널·전용 이벤트/스타일, 버튼용 빈 공간을 제거했다. 별도 방화셔터 소개 영역의 실제 하강 영상은 유지한다. 편집본의 없어진 원본 영상 경로는 공개본과 같은 47.292초 게시용 MP4에 연결했다.
- **함께 배포한 최신 작업**: 회사소개·자재 상세 창·방화셔터 인정서 5종·덕트 감기/구도/찬넬·관통 블랭킷·건물 전체 보기 및 실제 저장 파일에 있던 파란 포장 내화밴드 표현을 포함한다. 제품 메뉴 5종·셔터 사진 4종·인정서별 3D 60건을 유지한다.
- **커밋·배포**: 소스 `fd4b052257ef2042d8bacf97536d0ed7ca831782`, 성공 배포 `35f8c52b3723d9d20bea35611a8ded7172e2ad63`. GitHub Pages는 `2026-11-10T03:12:14Z`에 `built`로 완료됐다. 첫 배포 `b2fb84494526ef6056b26aab4b66ddc459852560`는 GitHub의 `syncing_files` 단계에서 10분 시간 초과로 취소됐으며, 게시 파일을 바꾸지 않은 재배포로 해결했다. 작업 재실행 API는 연결 권한 부족으로 거절돼 기존 브랜치 push 방식을 사용했다. 이 확인 기록의 후속 커밋은 실행 파일을 바꾸지 않는다.
- **배포 범위·파일 검수**: 게시 패키지 318개 파일의 내부 참조 275개를 확인했다. 40개 게시 파일 추가/변경, 기존 인정서·이미지 205개와 다른 Pages 파일을 보존했다. PDF는 기존 61건과 셔터 5건을 합한 66건이다. 공개 일반 URL의 변경 파일 40개가 패키지와 SHA-256으로 일치하고 `release.json`의 소스 커밋도 일치한다.
- **화면·형상 검수**: `concepts/shutter-photo-publication-review/`의 `local-checks.json`, `live-checks.json`, `package-checks.json`, `live-files.json`, `build.json`, `deployment-attempts.json` 및 PC·모바일 캡처를 따른다. 로컬·공개 1366/390/320px 사진·메뉴, 키보드, 제품 상세 창, 셔터 PDF 5건, 영상 파일 응답, 3D 관통 블랭킷/파란 밴드·건물 복귀, 회사소개/자료실 이동을 통과했다. JS/사이트 HTTP 오류 없음. 기존 밴드 형상 검수 60건도 통과했다.
- **캐시·미리보기 서버**: 메인 CSS/JS·사진은 `20261110r1`, 3D 모듈은 기존 최신 캐시를 유지한다. [편집용 미리보기](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261110r1)는 포트 8000의 기존 서버를 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다. 다른 서비스 종료·중복 실행을 하지 않는다.
- **백업·보존**: `.local-backups/doenc-shutter-photo-20261110T024723Z/`에 수정 전 파일과 변경 전 공개 파일을 보관한다. 원본 사진/자료 폴더·비공개 자료 발췌·로컬 백업·`company-promo/`는 커밋·공개 배포에서 제외했다. 승인된 사진과 인정서는 게시용 사본만 사용한다. 기존 검토 자료는 로컬에 그대로 남겨둔다.

---

# 2026-11-10 — 중공부 블랭킷의 벽체 관통 연결·건물 전체 보기 (미리보기)

**최신 편집 상태는 이 기록을 기준으로 한다.** 사용자 요청으로 중공부관통시스템의 세라믹섬유블랭킷 관통 구간을 점검하고 누락된 보드X 타입 덕트의 벽체 내부 보온을 연결했다. ‘전체 구조 보기’ 메뉴를 ‘건물 전체 보기’로 변경했다. **현재 파일/편집용 미리보기이며 커밋·공개 배포 전이다.** 앞선 11월 9일 변경을 유지한다.

- **최신 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261109r10#technology>. 금속덕트 → FS-MP26-0507-14(보드X 타입) → 첫 블랭킷 설치 단계에서 확인한다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 공개본은 11월 6일 r2이며 이번 변경은 아직 배포하지 않았다.
- **관통 보온**: 원문 PDF 4·8쪽의 ‘지지구조 내부 관통재도 설치’를 기존 관통 여부 판단에서 누락했다. 해당 25mm 1단 블랭킷을 앞·뒤 두 조각 대신 벽체 내부까지 이어지는 한 겹으로 구성했다. 모형의 150mm 벽체와 양쪽 1,000mm 설치 구간을 연결하며, 후속 400mm/1,000mm 겹은 기존 양면 시공을 유지한다. 기존 보드 타입·금속배관의 관통 보온과 바닥 덕트 전체 길이 보온을 보존한다.
- **설명·메뉴**: 중공부 블랭킷 단계 설명에 벽체/바닥 내부를 통과하는 연속 설치를 명시한다. ‘건물 전체 보기’ 버튼은 기존 전체 건물 복귀 기능을 그대로 사용한다.
- **형상 검수**: `concepts/through-blanket-review/geometry-checks.json`에서 전체 60개 인정서의 변경 전후 형상을 비교했다. 보드X 덕트 1건만 변경되었으며 나머지 59건은 일치한다. 중공부 15건은 벽체/바닥의 양 면과 내부 등 5개 단면·4방향·정방향/역방향 완료 상태의 실제 메시 교차 600회를 통과했다. 덕트 3종의 4개 화면 비율 구도와 바닥 전체 보온 유지도 확인했다.
- **화면 검수**: `controls-browser-checks.json` 및 캡처에서 보드X 첫 보온의 관통 범위·완료/중간 감기·시공 완료·재생/정지/처음부터·건물 전체 보기 복귀를 확인했다. 1366×768/650 및390×844 배치에 가로 넘침이 없고 PC 하단 정보가 화면 안에 보인다. JS/사이트 HTTP 오류 없음. 브라우저 검수 시 서버 종료로 중단된 실행은 서버를 재실행한 뒤 완료했으며, 최종 캡처를 시각 확인했다.
- **캐시·서버**: `explorer.js`, `hero3d.js`, `assemblies.js`, `installation-blanket.js` 참조는 `20261109r10`. 나머지 캐시는 유지한다. 포트 8000의 기존 서버를 사용하고, 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 시작한다. 다른 서비스 종료·중복 서버를 만들지 않는다.
- **백업·보존**: `.local-backups/doenc-through-blanket-20261109T235329Z/`에 변경 전 파일을 보관한다. 완료 파일은 하위 `after/`, 범위·해시는 검수 폴더의 `backup.json`·`completion.json`을 따른다. 원본 PDF·시방 JSON·자료실·앞선 UI/덕트 모델·기존 미커밋 `company-promo/`를 보존한다.

---

# 2026-11-09 — 덕트 시공 범위 구도·3D 상단 정리·셔터 인정서 메뉴 (미리보기)

**최신 편집 상태는 이 기록을 기준으로 한다.** 사용자 요청으로 덕트 시공 부위의 상하좌우가 화면 안에 들어오게 구도를 조정하고, 3D 상단 제목을 제거했으며, 셔터 영역 높이와 인정서 펼침 메뉴를 수정했다. 앞선 메인·회사소개·자재 상세·덕트 감기/은빛 찬넬·바닥 1단 전체 보온을 유지한다. **현재 파일/편집용 미리보기이며 커밋·공개 배포 전이다.**

- **3D 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261109r9#technology>.
- **방화셔터 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261109r9#shutter>.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 공개본은 11월 6일 r2이며 11월 9일 변경은 아직 배포하지 않았다.
- **덕트 구도**: 직전 r8의 단일 정면 시선을 사선 시선으로 조정해 시공 부위의 가장자리를 볼 수 있게 했다. 벽체 카메라가 52도 시야각으로 범위를 계산하고 실제로는 34도로 그리던 불일치를 고쳐, 계산과 렌더링에 34도를 같이 사용한다. 벽체는 배관처럼 시공 부위에 맞추며, 바닥은 1단 보온의 전체 표시 길이와 양 끝을 포함한다. 바닥 1단의 카메라 범위 제한을 제거했다. 건물·다른 모델·연속 덕트·줌 전환·전체화면 등 네 개 버튼을 유지한다.
- **3D 배치**: ‘디오이엔씨의 화재차단 기술’ 및 그 위 영문 제목 영역을 삭제하고 상단 여백을 8px로 줄였다. 접근성용 숨김 제목은 ‘인정서별 3D 시공방법’이다. 1366×768/650, 900×700px에서 시공 설명·모델·사용 자재 사진/이름이 한 화면에 들어온다. 모바일은 기존 세로 배치를 유지한다.
- **방화셔터**: PC 영역과 영상 표시 높이를 화면 높이에 맞춰 늘렸다. 영상 비율을 보존한다. ‘방화셔터 인정서 보기’ 오른쪽 화살표를 누르면 일반셔터·대형셔터·와이어 권취형 대형셔터·철재셔터·투시형 철재셔터 5종이 펼쳐진다. 각 항목에 인정번호를 표시하며 선택하면 해당 원본 PDF 첫 페이지를 새 탭으로 연다. 키보드 Enter로도 목록을 여닫는다. 모바일은 영상/목록을 세로로 배치하고, 목록을 펼쳤을 때 필요한 높이는 자연스럽게 늘어난다.
- **검수**: `concepts/viewport-shutter-review/geometry-checks.json`에서 덕트 3종·4개 화면 비율의 시공 부품 범위와 바닥 1단 전체 피복을 확인했다. `wall-checks.json`, `boardx-checks.json`, `floor-checks.json`, `shutter-checks.json`에서 PC 자재란 위치·모바일 가로 넘침 없음·건물 유지·5종 PDF의 주소/형식/응답·새 탭 요청·펼침/키보드 동작과 JS/HTTP 오류 없음을 확인했다. 캡처를 시각 검토했다. PDF 뷰어는 일반 HTML의 DOM 로딩 이벤트를 발생시키지 않아, 검수에서는 새 탭 생성과 실제 PDF 요청/응답을 확인한다.
- **캐시·서버**: `home.css`, `signature.css`, `explorer.js`, `hero3d.js`, `assemblies.js`, `installation-view.js` 참조는 `20261109r9`. 포트 8000 기존 서버를 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 시작하며 다른 서비스 종료·중복 실행을 하지 않는다.
- **백업·보존**: `.local-backups/doenc-viewport-shutter-20261109T080431Z/`에 수정 전 파일, 하위 `after/`에 완료 파일을 저장했다. 검수 폴더의 `backup.json`·`completion.json`에 범위와 해시가 있다. 감기/찬넬/시간표 모듈·인정서/자료실 데이터·회사소개와 원본 PDF 및 기존 미커밋 `company-promo/`를 보존한다.

---

# 2026-11-09 — 덕트 정면 구도·바닥 1단 전체 보온 (미리보기)

**최신 편집 상태는 이 기록을 기준으로 한다.** 사용자 요청으로 덕트 카메라를 정면 중심으로 바꾸고, 바닥 덕트의 1단 세라믹섬유블랭킷을 모형 전체 길이에 적용했다. 앞선 감기 방식·은빛 시스템찬넬·보드 타입 표시·네 개 재생 버튼·나머지 홈페이지 변경을 유지한다. **현재 파일/편집용 미리보기이며 커밋·공개 배포 전이다.**

- **최신 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261109r8#technology>. 금속덕트 메뉴에서 확인한다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 공개본은 11월 6일 r2이며 11월 9일 변경은 아직 배포하지 않았다.
- **정면 시선**: 벽체/바닥 덕트 모두 카메라와 덕트 중심의 좌우 위치를 맞췄다. 측면에 치우친 초점을 없애고, 감김/고정부가 보이도록 약간의 상부 시선만 둔다. 건물과 연속 덕트·확대 전환은 유지한다.
- **바닥 1단**: FS-MP26-0507-15의 38mm 1단 블랭킷을 모형의 아래 끝부터 위 끝까지 연속 적용한다. 이전 작업 구간 약 2.52m 대신 모형 전체 7.22m를 덮는다. 이는 현재 모형의 표시 길이이며 원문 시공 길이를 새로 규정하는 값이 아니다. 화면 설명에도 ‘덕트 전체 길이에 1겹’을 명시했다. 2/3단 길이·철사·시공 순서는 유지한다. 전체 길이 보온 때문에 카메라가 멀어지지 않도록 관찰 범위는 작업 부위에 맞춘다.
- **검수**: `concepts/duct-front-review/geometry-checks.json`에서 3종·4개 화면 비율의 정면 정렬과 바닥 1단의 시작/끝/중간/역방향 전체 길이 피복을 확인했다. `checks.json`에서 3종의 건물 유지·정면 정렬·1단 범위·버튼/인정서 링크 유지와 PC/390px 화면, JS/HTTP 오류 및 가로 넘침 없음을 확인했다. 캡처를 시각 검토했다.
- **캐시·서버**: `explorer.js`·`hero3d.js`·`assemblies.js`·`installation-view.js` 참조는 `20261109r8`; 다른 모듈과 스타일 캐시는 기존 값을 유지한다. 포트 8000 기존 서버를 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 시작하며 다른 서비스 종료·중복 실행을 하지 않는다.
- **백업·보존**: `.local-backups/doenc-duct-front-20261109T072717Z/`에 수정 전, 하위 `after/`에 완료 파일을 저장했다. 범위·해시는 검수 폴더 `backup.json`·`completion.json`을 따른다. 원본 PDF/JSON·기존 감기/찬넬 모듈·다른 페이지와 미커밋 `company-promo/`를 보존한다.

---

# 2026-11-09 — 건물을 유지하는 덕트 줌·블랭킷 재구성·은빛 찬넬 (미리보기)

**최신 편집 상태는 이 기록을 기준으로 한다.** 사용자가 바로 아래 r6의 독립 덕트 화면과 양끝 접기 동작을 정정했다. 건물을 유지하는 카메라 확대, 한 장씩 감기는 블랭킷, 두 벽체 인정서의 타입 표기와 은빛 시스템찬넬을 반영한다. 앞선 메인/회사소개/제품 상세/인정서·자재 배치/4개 재생 버튼을 보존한다. **현재 파일·편집용 미리보기이며 커밋·공개 배포 전이다.**

- **최신 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261109r7#technology>. 금속덕트 메뉴에서 확인한다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 공개본은 11월 6일 r2이며 이번 및 앞선 11월 9일 변경은 아직 게시하지 않았다. 백업을 Git 커밋·배포 완료로 표현하지 않는다.
- **줌 정정**: 덕트 선택 때 건물·지면·다른 모델을 숨기거나 덕트를 짧은 독립 모형으로 교체하지 않는다. 기존 연속 덕트와 건물을 유지하고 2.2초 동안 카메라를 이동하고 바닥 덕트는 시야각도 함께 조정한다. 벽체의 가까운 시공 면을 중심으로 확대하며, 전체 구조 보기에서 원래 건물 구도로 돌아간다. 전체화면/재생/정지/처음부터 다시 재생은 유지한다.
- **블랭킷**: 양쪽 날개처럼 접던 동작을 없애고 한 장이 풀리면서 사각 둘레를 따라 감기도록 재구성했다. 보이는 면에서 감기 시작하고 모서리 이동은 천천히 이어진다. 덕트 블랭킷 단계는 6.8초, 원형 배관은 기존 4.4초와 기존 형상을 유지한다. 짧은 보온층/밴드의 두께는 실제 설치 구간에만 반영해 이후 겹이 떠 보이지 않게 했다. 바닥 첫 보온은 원문의 연속시공을 반영한다. 기술 근거와 설명용 표현 범위는 `SYSTEM-SOURCES.md` 맨 위를 따른다.
- **타입 표기**: 3D 메뉴와 하단 제목에서 FS-MP25-0224-06 뒤에 ‘(보드 타입)’, 바로 아래 FS-MP26-0507-14 뒤에 ‘(보드X 타입)’을 표시한다. 사용자가 적은 `0024` 대신 PDF에 확인된 `0224`를 유지한다. 원본 데이터·PDF 링크·바닥 인정서 제목은 그대로다.
- **시스템찬넬**: 사용자 요청에 따라 두 벽체 구조의 상/하 C형 시스템찬넬, 긴 타공, 전산볼트, 와셔·이중 너트를 다시 표현했다. 은색 전용 금속 재질과 반사를 적용한다. 보드 타입 PDF12쪽/보드X 타입 PDF11쪽의 설치 조건을 따른다. 바닥 구조는 기존 철사를 유지한다.
- **검수 완료**: `concepts/duct-refinement-review/`의 `geometry-checks.json`(3종·14개 시트의 각 101위치/역방향/원형 배관 보존), `camera-checks.json`(최종 구도), `certificate-checks.json`(3종·타입 표기·건물 유지·화면 오류 없음), `quick-checks.json`(최종 벽체 확대 화면), `controls-checks.json`(건물 유지 줌/자동 재생/정지·이어 재생/전체화면/1366×650·900×700·390×844 배치)을 따른다. 다른 57개 인정서의 시공 시간표와 원형 배관 감기는 변경 전과 일치한다. 최종 캡처를 시각 확인했고, 완료 해시는 `completion.json`에 저장했다.
- **캐시·서버**: 관련 3D/화면 모듈 및 `systems.js`·`installation-motion.js`의 참조를 `20261109r7`로 맞춘다. 원본 JSON·회사소개·메인 사진 메뉴·CSS 내용은 보존한다. 포트 8000의 기존 서버를 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 시작하고 다른 서비스 종료·중복 실행을 하지 않는다.
- **백업**: `.local-backups/doenc-duct-refinement-20261109T060414Z/`에 수정 전 파일을 보관하며 완료 파일은 하위 `after/`에 저장했다. 검수 폴더 `backup.json`·`completion.json`에서 범위·해시를 확인한다. 원본 자료와 기존 미커밋 `company-promo/`를 보존한다.

---

# 2026-11-09 — 덕트 감기 애니메이션·확대 구도·4개 재생 버튼 (미리보기)

**최신 편집 상태는 이 기록을 기준으로 한다.** 사용자 요청에 따라 덕트 블랭킷이 감기는 동작과 확대 구도를 수정하고 오른쪽 아래 재생 버튼을 명확하게 만들었다. 앞선 메인·회사소개·인정서/사용 자재 배치와 내화자켓·제품 상세·방화셔터 자료를 유지한다. **현재 파일·편집용 미리보기 변경이며 Git 커밋·공개 배포 전이다.** 공개 홈페이지는 11월 6일 r2 배포본이다.

- **최신 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261109r6#technology>. 금속덕트 메뉴와 화살표의 인정서 3종에서 확인한다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 이번 수정과 앞선 11월 9일 변경은 아직 공개하지 않았다. 백업·파일 저장을 커밋·배포 완료로 표현하지 않는다.
- **블랭킷**: 평평한 시트가 덕트 밑면에 닿은 뒤 양쪽 끝이 아래 모서리·측면·위 모서리를 따라 감긴다. 감기지 않은 끝은 부드럽게 휘어 연결하며, 긴 판이 공중에서 회전하던 표현을 대체했다. 은박 재질·두께·길이·면·단계는 유지하고 원형 배관의 감기 경로는 그대로 둔다. 구체적 표현 범위는 `SYSTEM-SOURCES.md` 맨 위에 기록했다.
- **덕트 확대**: 덕트 선택 시 건물·지면·다른 시스템을 숨기고 시공 부위와 덕트만 표시한다. 관찰용 덕트 길이를 작업 범위로 줄이고, 실제 부품의 단계별 범위를 기준으로 카메라를 가까이 맞췄다. 전체 구조 보기나 다른 시스템 선택 시 기존 건물과 연속 덕트를 복원한다.
- **4개 버튼**: 오른쪽 아래 ‘전체화면 보기 / 재생 / 정지 / 처음부터 다시 재생’을 아이콘·채움색·테두리와 최소 42px 높이로 표시한다. 정지는 현재 위치를 유지하고 재생은 이어서 진행한다. 처음부터 다시 재생은 현재 인정서의 첫 단계로 돌아간다. 전체화면 미지원 브라우저에는 페이지 내 확대와 Esc 닫기를 제공한다. 원래 전체 건물 보기는 왼쪽 ‘전체 구조 보기’로 유지한다.
- **배치**: PC는 오른쪽 아래 한 줄, 모바일은 2×2 버튼 배치다. 상부 시공 설명과 하단 인정서 보기·사용 자재를 유지하며 1366×650/768 및 900×700px에서 하단 정보까지 한 화면에 보인다.
- **검수**: `concepts/duct-player-review/geometry-checks.json`, `checks.json` 및 화면 캡처를 따른다. 덕트 3종의 14개 시트에 대해 각 101개 진행 위치의 유한 좌표·연속성·완료/역방향 재현과 4개 화면 비율의 구도를 확인했다. 원형 배관 감기 좌표는 변경 전과 일치한다. 브라우저에서는 자동 재생·정지/이어 재생/처음부터 재생·스크롤/화면 크기 변경 후 정지 유지·브라우저 전체화면/미지원 대체 화면·전체 구조 복귀를 통과했다. PC·모바일 5개 크기에서 가로 넘침·JS/HTTP 오류가 없으며 캡처를 시각 확인했다. 완료 결과는 같은 폴더 `completion.json`에 저장했다.
- **캐시·서버**: `home.css`, `explorer.js`, `hero3d.js`, `assemblies.js`, `installation-view.js`, `installation-blanket.js`와 신규 `installation-duct-blanket.js`를 `20261109r6`으로 연결한다. 다른 모듈 캐시는 유지한다. 포트 8000의 기존 `company-site` 서버를 사용하며, 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다. 중복 서버·다른 서비스 종료를 하지 않는다.
- **백업·보존**: `.local-backups/doenc-duct-player-20261109T053336Z/`의 수정 전 파일과 하위 `after/` 완료 파일을 따른다. 범위·해시는 검수 폴더의 `backup.json`·`completion.json`에 있다. 원본 자료·앞선 홈페이지 변경·미커밋 `company-promo/`를 보존한다.

---

# 2026-11-09 — 3D 하단 인정서 정보·사용 자재 배치 정리 (미리보기)

**최신 편집 상태는 이 기록을 기준으로 한다.** 사용자 요청으로 3D 아래 인정서 정보와 자재 사진을 위로 모으고 링크를 통합했다. 앞선 메인 버튼·회사소개 수정, 자재 상세 창·내화자켓 3D·방화셔터 인정서 5종 등록을 유지한다. **현재 파일·편집용 미리보기 변경이며 Git 커밋·공개 배포 전이다.** 공개 홈페이지는 11월 6일 r2 배포본이다.

- **최신 3D 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261109r5#technology>. 금속배관·비금속배관·금속덕트·다발배관·내화벽체 메뉴에서 확인한다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 이번 수정과 앞선 11월 9일 변경은 아직 공개하지 않았다. 백업·파일 저장을 커밋·배포 완료로 표현하지 않는다.
- **하단 배치**: 반복 설명·코드 목록을 제거하고 ‘인정서 정보 / 사용 자재’ 두 칸으로 구성했다. 하단 여백·단계 버튼 주변 간격을 줄이고 PC 모델·시공 설명의 총 높이를 화면에 맞춰, 1366×650/768px 노트북에서도 함께 보이게 했다. 긴 메뉴·시공 설명은 영역 안에서 스크롤하며, 모바일은 모델·인정서·자재를 세로로 읽는다. 선택 후 하단 정보까지 고려해 화면 위치를 조정한다.
- **인정서 링크**: 아래의 “인정도면 / 시방서 원문”을 “인정서 보기” 하나로 통합했다. 선택한 원본 PDF의 첫 페이지를 새 탭으로 연다. 상부의 시공 단계 요약·해당 쪽 원문 연결과 펼치는 시방 상세는 유지한다. 인정번호는 왼쪽 상단에 한 번 표시한다.
- **사용 자재**: 오른쪽 제목은 “사용 자재”이며 해당 시공 단계 원문에 등장하는 보드·자켓·실란트·블랭킷·밴드 제품군 사진과 이름을 보여준다. 코드 목록이 비어 있던 인정서도 원문의 자재명으로 표시한다. 보드M/내화보드를 구분하며, 제품 코드가 일치하는 경우에만 기존 제품 상세 창으로 연결한다. 원본 데이터·3D 형상은 변경하지 않았다. 판단 근거는 `SYSTEM-SOURCES.md` 맨 위 및 `concepts/explorer-details-review/sources.json`을 따른다.
- **검수**: `concepts/explorer-details-review/checks.json`과 화면 캡처 참조. 금속배관·비금속배관·덕트·다발배관의 자재명과 PDF 응답/형식/첫 페이지 링크, 내화벽체 자재와 링크, 제품 상세 창, 전체 보기·다시 선택·긴 인정서 메뉴를 확인했다. 1920×1080, 1366×768/650, 900×700에서는 단계별 설명·모델·하단 정보가 한 화면에 들어간다. 390/320px의 세로 배치도 확인했다. JS·사이트 HTTP 오류, 가로 넘침, 설명/모델 겹침 없음.
- **캐시·서버**: `home.css`와 `explorer.js`는 `20261109r5`; 메인 사진 메뉴·회사소개 CSS는 r4, 나머지 자재/3D/자료실 캐시는 이전 값 유지. 포트 8000에서 기존 `company-site`를 제공한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행하며 중복 서버·다른 서비스 종료를 하지 않는다.
- **백업·보존**: `.local-backups/doenc-explorer-details-20261109T051201Z/`에 수정 전 파일, 하위 `after/`에 완료 파일을 저장했다. `concepts/explorer-details-review/backup.json`과 `completion.json`에 범위·해시가 있다. 회사소개·사진 메뉴·인정서 데이터·기존 3D 주요 모듈의 변경 전후 해시가 일치한다. 원본 자료와 미커밋 `company-promo/`를 보존한다.

---

# 2026-11-09 — 메인 이동 버튼·회사소개 연혁과 본문 폭 정리 (미리보기)

**최신 편집 상태는 이 기록을 기준으로 한다.** 사용자 요청에 따라 메인 이동 버튼과 회사소개를 수정했다. 앞선 자재 상세 창·내화자켓 3D·방화셔터 인정서 5종 등록을 모두 유지한다. **현재 파일·편집용 미리보기 변경이며 Git 커밋·공개 배포 전이다.** 공개 홈페이지는 11월 6일 r2 배포본이다.

- **편집용 홈페이지**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261109r4>. **회사소개**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/about.html?v=20261109r4>. **회사연혁**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/about.html?v=20261109r4#history>.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 이번 편집 내용과 앞선 11월 9일 작업은 아직 공개하지 않았다. 파일 저장·백업을 커밋·배포 완료로 표현하지 않는다.
- **메인 버튼**: “화재차단 기술 보기”를 “인정서별 시공방법 보기”로 변경했다. 사진 아래 내화채움구조 제목 옆에 “자재 상세스펙 보기” → `#firestop`, 방화셔터 제목 옆에 “방화셔터 상세 페이지 보기” → `#shutter`를 추가했다. 좁은 화면에서는 제목 아래로 배치한다. 제품 선택 메뉴·사진·영상 동작은 유지한다.
- **섹션 정리**: “도면으로 확인하는 기술.” 영역을 메인에서 제거했다. 원본 PDF·자료실·3D 인정서별 시공 소개는 보존한다. 회사소개 맨 위의 “화재로부터 보다 안전한 공간을 만듭니다”와 주변 소개 문구 영역을 제거해 CEO 인사말부터 시작한다.
- **회사연혁**: `assets/자료/DOENC-catalog-v31.pdf` 4쪽을 텍스트·이미지로 대조해 1999~2026년 22개 연도·49개 항목을 최신순으로 다시 썼다. 원본에 없는 월은 제거했다. 2026년 취득 건수와 추가 진행 중 건수는 구분한다. 원본의 불명확한 표현을 일반화한 범위와 원본 해시는 `SYSTEM-SOURCES.md` 맨 위 및 `concepts/home-about-review/sources/history.json`에 기록했다.
- **회사소개 폭**: 연혁·인증/특허·조직도·오시는길을 CEO 인사말과 같은 최대 1120px 중앙 본문으로 통일했다. 모바일은 같은 24px 좌우 여백을 쓴다. 조직도는 좁은 화면에서 열 수를 줄여 가로 스크롤을 없앴다.
- **검수**: `concepts/home-about-review/checks.json`과 PC·모바일 캡처 참조. 메인 1920/1366/1180/900/390/320px의 3개 이동 링크·제품 상세 창, 셔터 사진/영상 전환, 회사소개 1920/1366/900/390/320px의 중앙 폭·연혁 데이터·조직도·오시는길을 확인했다. JS·사이트 HTTP 오류와 가로 넘침 없음. 화면 캡처를 시각 검토했다.
- **캐시·서버**: 메인 `signature.css`와 `about.css`는 `20261109r4`; 자재·3D·자료실 모듈의 기존 캐시는 유지한다. 포트 8000 서버가 기존 `company-site`를 제공하며 응답 200을 확인했다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다. 중복 서버·다른 서비스 종료를 하지 않는다.
- **백업**: `.local-backups/doenc-home-about-20261109T045417Z/`에 수정 전 파일을, 하위 `after/`에 완료 파일을 저장했다. 범위·해시는 `concepts/home-about-review/backup.json`과 `completion.json`에 있다. 원본 자료와 기존 미커밋 `company-promo/`를 보존한다.

---

# 2026-11-09 — 제품 상세 창 정리·블랭킷 정렬·방화셔터 인정서 5종 저장

**최신 편집 상태는 이 기록을 기준으로 한다.** 회의 전 사용자가 요청한 상세 창 출처 삭제, 블랭킷 중앙 정렬, 방화셔터 인정서 등록을 반영했다. 앞선 실제 사진·시방에 따른 비금속배관 내화자켓 재구성과 배경 없는 자재 이미지·제품 상세 창도 모두 유지한다. **현재 파일·편집용 미리보기 상태이며 Git 커밋·공개 배포 전이다.** 공개 홈페이지는 11월 6일 r2 배포본이다.

- **편집용 홈페이지**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261109r3#firestop>. **방화셔터 인정서**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/archive.html?v=20261109r3#shutter/recognition>.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 이번 일련의 변경은 아직 공개하지 않았다. 백업·파일 저장을 Git 커밋·공개 배포 완료로 표현하지 않는다.
- **미리보기 서버**: 포트 8000에서 기존 홈페이지를 제공한다. 서버가 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다. 다른 서비스 종료·중복 실행을 하지 않는다.
- **제품 창**: 다섯 제품 모두 하단 자료 출처 문구를 제거했다. 큰 이미지·스펙·설명과 적용 규격 안내는 유지한다. 출처 원본과 내부 검토 기록은 삭제하지 않았다. 블랭킷은 자재 카드·상세 창·3D 하단 작은 사진에 같은 미세 위치 보정을 적용했다. 이미지 파일은 수정하지 않았다.
- **방화셔터 자료실**: FDS-OTS24-0807-1 일반셔터, FDS-OTS25-0721-1 대형셔터, FDS-OTS26-0630-2 와이어 권취형 대형셔터, FDS-NVS24-0611-1 철재셔터, FDS-NVS26-0309-1 투시형 철재셔터를 등록했다. 각 글에는 원본과 동일한 PDF 사본, 1페이지 인정서·3페이지 구조도 전체 미리보기가 있다. 제목 검색·확대·PDF 열기·내려받기 방식을 기존 인정서와 통일했다. 등록일은 2026-11-09이며 인정서 발급일을 대신하지 않는다.
- **보존·캐시**: 원본 자료·이전 61개 인정서·제품 메뉴·셔터 사진/영상·3D와 미커밋 `company-promo/`를 보존한다. 상세 창·자료실 캐시는 `20261109r3`, 자재 데이터·explorer는 r2, 내화자켓 3D 모듈은 r1이다.
- **최종 확인**: 5제품 출처 제거·설명 보존과 1366/390/320px 배치를 확인했다. 방화셔터 5건의 PDF 다운로드 해시·1/3페이지 이미지 확대·정확한 번호/공백 포함 번호/한글 제목 검색과 모바일 목록·상세 화면을 통과했다. JS·사이트 HTTP 오류·가로 넘침 없음. 기존 61건과 앞선 3D 모듈은 변경 전 해시/데이터와 대조했다.
- **검수·저장 기록**: `concepts/material-shutter-review/`의 검수·완료·백업 기록을 따른다. 방화셔터 원본 대조·해시·미리보기 정보는 `concepts/shutter-certificates-review/sources/manifest.json`과 `visual-review.json`에 있다. 이전 자켓/자재 검수도 각 검수 폴더에 보존했다. 전체 후속 변경의 백업은 `.local-backups/doenc-material-shutter-20261109T012650Z/`에 저장한다.

---

# 2026-11-09 — 투명 자재 이미지·제품 상세 창 (미리보기)

**최신 편집 상태는 이 기록을 기준으로 한다.** 사용자 요청으로 3D 아래 자재 소개의 흰 이미지 배경을 없애고, 사진 클릭 시 큰 이미지·제품 스펙·설명을 보여주는 페이지 내 상세 창을 만들었다. **현재 파일·편집용 미리보기 변경이며 Git 커밋·공개 배포 전이다.** 바로 아래 내화자켓 재구성 작업도 함께 유지한다. 공개본은 11월 6일 r2다.

- **편집용 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261109r2#firestop>. 자재 소개의 사진이나 제품명을 누르면 상세 창이 열린다. 포트 8000을 사용하며 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다. 다른 서비스 종료·서버 중복 실행을 하지 않는다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 이번 변경과 직전 내화자켓 수정은 아직 공개하지 않았다.
- **자재 이미지**: 메인에서 사용 중인 배경 없는 제품 이미지5종(보드·자켓·실란트·블랭킷·밴드)을 같은 자재 소개에 재사용했다. 흰색 사진판·multiply 혼합을 제거하고 네이비 배경과 은은한 그림자로 표현한다. 원본 사진·기존 투명 이미지 파일 자체는 수정하지 않았다.
- **상세 창**: 사진/카드 클릭으로 큰 이미지·제품 코드·스펙·용도·자세한 설명·출처를 표시한다. 데스크톱에서는 이미지와 설명이 나란히, 모바일에서는 위아래로 배치된다. 긴 내용은 창 안에서 스크롤하고 닫기 버튼은 상단에 유지한다. 닫기·Esc·바깥 클릭, 키보드 포커스 유지 및 닫은 뒤 원래 사진·스크롤 위치 복원을 지원한다. 카탈로그 새 창 이동은 제거했다.
- **3D 하단 썸네일**: 제품 코드가 일치하여 표시되는 작은 자재 사진도 같은 투명 이미지와 상세 창을 쓴다. 기존 인정서 데이터에 없는 제품을 임의로 추가하지 않는다. 인정서 원문 링크 및 회사/자료실 동작은 유지한다.
- **제품 정보**: `assets/js/product-data.js`에5제품 정보를 모았다. 근거는 원본 2025카탈로그6~10쪽 및 개별 인정서다. SFB-100F8.84mm, 실란트310mL, 블랭킷의 밀도별 공급 규격, 밴드의 제품군 물성과 개별 덕트 적용 예를 구분한다. 상세 근거는 `SYSTEM-SOURCES.md` 맨 위 및 `concepts/material-details-review/sources/`를 따른다.
- **파일·캐시**: `index.html`, `assets/css/home.css`, 신규 `assets/css/material-details.css`, `assets/js/materials.js`, `assets/js/product-data.js`, `assets/js/explorer.js`를 변경/추가했다. 자재/화면 캐시는 `20261109r2`, 내화자켓 3D 모듈은 직전 `20261109r1`을 유지한다.
- **검수·백업**: `concepts/material-details-review/`의 `checks.json`, PC·모바일 캡처, 알파/해시 `assets.json`, 완료 기록을 참조한다. 5제품 상세 내용·카탈로그 이동 없음·닫기/바깥 클릭/Esc·키보드 포커스·스크롤 복원, 1366/390/320px 배치, 3D 하단 자재 연결과 기존 자켓 모델을 확인했다. JS/사이트 HTTP 오류·가로 넘침 없음. 수정 전 백업은 같은 폴더의 `backup.json`에 있다. 이전 내화자켓 수정과 미커밋 `company-promo/`를 보존한다. 백업·Git커밋·공개배포는 별개다.

---

# 2026-11-09 — 비금속배관 내화자켓 실물·상세 시방 재구성 (미리보기)

**최신 편집 상태는 이 기록을 기준으로 한다.** 사용자가 자켓 외형·체결방법이 실물과 다르다고 지적하여 실제 사진과 17개 적용 인정서 상세 시방을 재검토하고 SFBA-200 모델을 다시 만들었다. **현재 파일·편집용 미리보기 변경이며 Git 커밋·공개 배포 전이다.** 공개 홈페이지는 아래 11월 6일 r2 배포본이다.

- **편집용 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261109r1#technology>. 3D 기술 소개의 비금속배관 메뉴 및 각 인정서에서 확인한다. 포트 8000을 사용하며 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다. 다른 서비스 종료·중복 서버를 만들지 않는다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 이번 변경은 아직 공개하지 않았다.
- **실물 외형**: 판금 외피의 평면 분할과 사다리꼴 접힘 가장자리, 검은 내화밴드 층, 지지구조 쪽 슬롯, 겹침 이음부의 구멍·고리·나비볼트, 별도 L형 브라켓의 U형 타공 걸림턱·장공을 표현한다. 과거의 기계식 원통 힌지·큰 단일 회전 잠금쇠·평판 고정부를 대체했다.
- **규격별 구성**: 50/100/150/200/250A 외피 폭32/42/62/132/132mm, 내피 두께8/10/16/24/24mm, 브라켓2/4/4/12/12개를 적용한다. 50A 고리1개, 100/150A 고리2개, 200/250A 고리3개+나비볼트2개로 구분한다. 다발배관은 관별 규격을 따른다. 구체적 근거·도면 간 판단·표현 범위는 `SYSTEM-SOURCES.md` 맨 위와 검수 폴더의 `sources/source-review.json`에 있다.
- **체결 순서**: 열린 판금 자켓으로 배관 감싸기 → 양끝 겹침·구멍에 고리 걸기 → 대형 규격 나비볼트 조임 → 별도 L브라켓 홈 결합 → 지지구조 밀착 → 직결나사 고정. 별도 브라켓 단계가 없는 다발 인정서는 같은 단계 안에서 모두 재생한다. 시공 순서·이전 단계·완료 상태는 같은 갱신 함수를 쓴다.
- **시공 면·구도**: 벽체 양면·바닥 하부 및 상부 보온과의 관계를 유지한다. 보드 구조는 자켓·브라켓을 보드 두께 바깥에 밀착시킨다. 벽체 자켓은 작은 규격의 체결부도 읽을 수 있도록 작업 범위에 맞춰 가까이 보여준다. 바닥의 상·하부 공통 구도는 유지한다. 상부 시방 설명과 원문 링크는 상세 체결 도면이 있는 PDF 페이지로 보완했다.
- **검수·백업**: `concepts/jacket-rebuild-review/`의 `geometry-checks.json`, `browser-checks.json`, 화면 캡처 및 `completion.json`을 참조한다. 수정 전 백업 경로는 `backup.json`에 기록했다. 60개 인정서와 자켓 37개 조립체의 규격·고정수량·배관 간섭·시공 순서·역방향 이동·카메라 범위를 검사했다. PC 대표 6구조 및 1366/390/320px 배치·실제 자동 재생 검수를 통과했다. JS/사이트 HTTP 오류·가로 넘침·상부 설명 겹침 없음.
- **보존·캐시**: 원본 사진·인정서 PDF/데이터·제품 메뉴·셔터 영상·기존 시트/철사 감기 및 미커밋 `company-promo/`를 보존했다. 이번 3D/화면 모듈 캐시는 `20261109r1`이다. 백업은 Git 커밋·공개 배포와 별개다.

---

# 2026-11-06 — 연속 배관·은박 시트·철사·슬라브 구도 커밋·공개 배포 완료

**현재 최신 상태는 이 기록을 기준으로 한다.** 사용자 요청으로 아래 r1·r2 홈페이지 변경을 `main`에 커밋·push하고 기존 `gh-pages`로 공개 배포했다. 아래 ‘미리보기’, ‘아직 커밋·공개 배포하지 않았다’는 당시의 과거 상태다.

- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. [최신 3D 기술 소개](https://jay-source-2026.github.io/Jay-s-Repository/company-site/?v=20261106r2#technology).
- **배포 내용**: 인정서 선택 확대 2.2초, 건물 끝까지 이어지는 배관·덕트와 인정서별 층간 연결, 블랭킷 전면 동일 은박 재질, 평평한 시트가 둘레를 따라 감기는 동작, 실제 철사처럼 감긴 뒤 꼬아 고정하는 동작과 안쪽 배치, 슬라브 상·하부를 함께 보여주는 공통 구도를 포함한다. 기존 제품 메뉴·셔터 사진 4종·작동 영상·자료실·회사소개·상부 시방 설명과 원문 연결을 유지한다. 시공 면·재료 근거와 표현 범위는 `SYSTEM-SOURCES.md`를 따른다.
- **커밋·배포**: 홈페이지 소스 `aa96fe337d3c9ff20b058a030761c7f411f80724`, 공개 배포 `81d0a1c5faa403443d6302987b1ecfa5501ebc6d`. GitHub Pages가 `2026-11-06T06:19:38Z`에 `built`로 완료됐다. 공개 `release.json`의 소스 커밋이 일치한다. 이 확인 기록을 저장하는 후속 커밋은 홈페이지 실행 파일을 바꾸지 않는다.
- **배포 범위**: 게시 파일 12개 추가·변경, 패키지의 다른 285개 파일은 동일하다. 기존 인정서 PDF 61개·이미지 144개와 Pages 루트/기존 concept 페이지를 보존했다. 원본 자료·비공개 카탈로그/PPT·로컬 백업·`company-promo/`는 커밋/공개 배포에서 제외했다.
- **공개 검수**: `concepts/sheet-slab-deployment-review/`의 `package-checks.json`, `build.json`, `live-files.json`, `live-browser-checks.json`과 PC·모바일 캡처. 일반 공개 URL의 변경 파일 12개가 게시용 파일과 바이트 단위로 일치한다. 인정서 60건, 사진 4종, 확대 속도 설정, 평면 시트→감김·철사 감기/꼬임, 다른 인정서 선택 후 전체 보기의 연속 배관, 슬라브 상·하부 공통 카메라, 실제 인정서 PDF 열기와 비공개 자료 문의 연결을 확인했다. 390/320px에서 가로 넘침·설명 겹침 및 JS·사이트 HTTP 오류 없음. 배포 전 60건 형상·26건 바닥·134개 시트·자동 재생 검수는 `concepts/sheet-slab-review/`에 있다.
- **캐시·미리보기**: 화면/3D 모듈 r2(`20261106r2`), 인정서 데이터 r3, 사진 메뉴 r1·철재 PNG r2. [편집용 미리보기](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261106r2#technology)는 포트 8000을 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행하고 중복 서버·다른 서비스 종료를 하지 않는다.
- **백업**: 배포 파일·기록 `.local-backups/doenc-sheet-slab-publication-20261106T061612Z/`. 이전 r1·r2 수정 전후 백업은 각 검수 폴더의 `backup.json`·`completion.json`을 따른다. 원본 자료와 미커밋 `company-promo/`를 보존했다. 백업·Git 커밋·공개 배포는 별개다.

---

# 2026-11-06 — 연속 배관·동일 은박 시트 감기·바닥 상하부 구도 (미리보기)

**현재 최신 편집 상태는 이 기록을 기준으로 한다.** 사용자 요청으로 전체 보기의 배관 연속성, 블랭킷 전체의 동일한 은박 재질, 평평한 시트의 감기 동작, 바닥 인정서의 상·하부 동시 구도를 수정했다. **현재 파일·미리보기 변경이며 아직 Git 커밋·공개 배포하지 않았다.** 아래 r1의 느린 확대와 철사 감기 작업도 함께 유지한다.

- **편집용 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261106r2#technology>. 포트 8000 서버가 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다. 중복 서버·다른 서비스 종료를 하지 않는다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 공개본은 11월 5일 r6이며 이번 변경은 미리보기에서 확인한다.
- **연속 배관**: 벽체 관통 배관·덕트를 건물 앞뒤 끝까지 연장하고, 실제 선택한 배관의 개수·외경·재질에 맞춘 층간 연결을 만든다. 다른 인정서를 선택한 뒤 전체 보기로 돌아가도 연결이 유지된다. 다발배관도 각 배관을 위층으로 연결한다. 바닥 관통재는 건물 하부부터 지붕 높이까지 이어지며, 기존 은박 보온재도 같은 길이로 연속 표시한다. 건물의 배관 경로는 설명용 배경이다.
- **블랭킷 재질**: 겉면·안쪽·옆면·두께 단면을 하나의 닫힌 시트 메시로 만들고, 모든 면에 동일한 `blanketFoil` 재질과 기존 제품 사진 텍스처를 쓴다. 앞선 r1의 ‘겉면 사진 / 옆면 무인쇄 은박’ 구분을 대체한다. 원본 제품 사진은 수정하지 않는다.
- **시트 감기**: 평평한 시트를 관통재에 대고, 붙은 부분은 둘레를 따라 휘며 남은 부분은 접선 방향으로 펼쳐져 있다가 감겨 들어간다. 배관은 원형, 덕트는 사각 둘레를 따라 변형한다. 시공 단계는 4.4초이며 완료·중간 단계·역방향 이동이 같은 형상 갱신을 사용한다. 2.2초 확대, 보드 부착·실란트 도포·철사 감기와 인정서별 길이·겹수는 유지한다.
- **바닥 구도**: 슬라브를 건물의 층 높이에 맞추고, 앞쪽 반을 단면으로 보여준다. 카메라는 상·하부 작업 범위를 함께 담는 뒤쪽의 낮은 사선 시점으로 고정한다. 하부 자켓→상부 보온 단계에서도 구도가 바뀌지 않는다. 인정서가 지정한 시공 면을 유지하며, 없는 반대편 시공을 새로 만들지 않는다. 펼친 시트와 작업부를 가리는 건물 바닥·앞쪽 보는 해당 작업 범위에서만 숨기고 전체 보기에서 복원한다.
- **검수·백업**: `concepts/sheet-slab-review/`의 `geometry-checks.json`, `checks.json`, `live-checks.json`과 화면 캡처·완료 기록 참조. 60건의 연속 배관·동일 재질·시트 변형·역방향 이동·상하부 카메라 범위와 슬라브 가림을 검사했다. 실제 자동 감기 재생과 PC 및 390/320px 화면 검수 통과. JS·사이트 HTTP 오류, 가로 넘침·상부 설명 겹침 없음. 수정 전 백업은 `backup.json`. 원본 자료·인정서 PDF/데이터·제품 사진·셔터 영상·미커밋 `company-promo/` 및 이전 r1 작업을 보존한다. 백업은 Git 커밋·배포와 별개다.

---

# 2026-11-06 — 느린 확대·블랭킷 전체 은박·철사 감기 (미리보기)

**현재 최신 편집 상태는 이 기록을 기준으로 한다.** 사용자 요청으로 인정서 선택 시 확대 속도, 세라믹섬유블랭킷의 은박 표현, 철사의 감기 동작과 고정 위치를 수정했다. **현재 파일·편집용 미리보기 변경이며 아직 Git 커밋·공개 배포하지 않았다.** 공개 홈페이지는 아래 11월 5일 r6 배포본이다.

- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261106r1#technology>. 포트 8000의 기존 `company-site` 서버를 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다. 중복 실행·다른 서비스 종료를 하지 않는다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 이번 변경은 미리보기에서 확인한다.
- **확대 속도**: 인정서·제품 선택 시 확대를 0.65초에서 2.2초로 늦췄다. 기존 부드러운 가감속, 확대 완료 후 시공 시작, 모션 축소 설정을 유지한다. 전체 보기 복귀·메뉴 미리보기·바닥 상하 시점 이동은 기존 1.2초다.
- **블랭킷**: 배관과 덕트 모두 기존 섬유색의 안쪽·끝단·단면을 은박 재질로 바꿨다. 외부 사진의 주름·격자·인쇄는 유지한다. 상부 단계 설명도 전체 은박 표현과 일치하도록 수정했다. 충전용 섬유재와 기존 그라스울 보온재를 블랭킷으로 바꾸지 않는다.
- **철사**: 완성된 원형 고리가 통째로 이동하던 표현을 제거했다. 철사 끝이 둘레를 따라 돌아가고, 감긴 부분이 길어지며, 남은 끝이 당겨진 뒤 두 가닥을 꼬아 고정한다. 철선 단계는 4.2초로 재생한다. 감기·완료·이전 단계로 되돌리기가 같은 시간표를 따른다.
- **고정 위치**: 실제 생성된 블랭킷 구간과 배관별 길이·두께를 기준으로 안쪽에 배치한다. 원문의 중앙 고정은 중앙, 일반적인 긴 구간은 끝에서 100mm 안쪽, 짧은 구간은 중앙으로 표현한다. 다발배관별 길이와 이어 붙인 블랭킷을 구분한다. 200/500mm 이하 간격이 명시된 철선은 그 간격에 맞춰 나눈다. 철선이 없는 테이프 마감 단계에는 은박 테이프를 표시한다. 철선이 명시된 FS-MP26-0507-15 덕트는 사각 둘레에 감으며, 앞서 생략한 덕트 보강대·찬넬·전산볼트는 추가하지 않는다.
- **검수·백업**: `concepts/wire-foil-review/`의 `geometry-checks.json`, 최종 파일 기준 `final-checks.json`, 화면 캡처와 완료 기록 참조. 60건의 은박 재질·철사 범위·감기/꼬임·역방향 단계 이동·카메라 범위 검사 통과. 실제 확대·철사 자동 재생과 1366/390/320px 배치를 확인했고 JS·사이트 HTTP 오류, 가로 넘침·설명 겹침이 없다. 수정 전 백업은 같은 폴더 `backup.json`에 기록했다. 원본 자료·인정서 PDF/데이터·제품 사진·셔터 영상·미커밋 `company-promo/`를 보존한다. 백업은 Git 커밋·배포와 별개다.

---

# 2026-11-05 — 3D 시공 동작·크기별 화면 거리 커밋·공개 배포 완료

**현재 최신 상태는 이 기록을 기준으로 한다.** 사용자가 지금까지의 홈페이지 작업 커밋·배포를 요청하여 r5·r6 변경을 `main`과 `gh-pages`에 반영했다. 공개 주소에서 배포 결과를 확인했다. 아래 ‘미리보기’, ‘배포 전’ 기록은 당시의 과거 상태다. **모델 상부의 단계별 시방 설명은 사용자의 최신 요청에 따라 유지한다.**

- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. [3D 기술 소개](https://jay-source-2026.github.io/Jay-s-Repository/company-site/#technology).
- **배포 내용**: 빠른 시공 시작, 상부 시방 요약·원문 링크, 두 조각 보드 부착·실란트 카트리지 도포·실제 사진의 블랭킷 표면, 크기/길이별 작업 구도, 바닥 작업 칸 절개, 덕트 미시공 시작·분할 보드·보강대 생략, 기존 무인쇄 은박 보온재, 자켓 벌림·닫힘·고리 체결을 포함한다. 기존 제품 메뉴·셔터 사진 4종·작동 영상·자료실과 회사소개를 유지한다. 시방 근거와 표현 범위는 `SYSTEM-SOURCES.md`를 따른다.
- **커밋·배포**: 홈페이지 소스 `a620c16f764788346524476d6be834c8576630eb`, 공개 배포 `1941dd3635af3e4eba0ff8929dd90d17ca4c4b85`. GitHub Pages가 `2026-11-05T08:42:28Z`에 `built`로 완료됐다. 공개 `release.json`의 소스 커밋이 일치한다. 이 확인 기록을 저장하는 후속 커밋은 실행 파일을 바꾸지 않는다.
- **배포 범위**: 게시 파일 13개 추가·변경, 패키지의 다른 281개 파일은 동일하다. 기존 인정서 PDF 61개·이미지 144개와 Pages 루트/기존 concept 페이지를 보존했다. 원본 자료·비공개 카탈로그/PPT·로컬 백업·`company-promo/`는 이번 커밋/배포에 포함하지 않았다.
- **공개 검수**: `concepts/model-fit-deployment-review/`의 `package-checks.json`, `build.json`, `live-files.json`, `live-browser-checks.json` 및 PC·모바일 캡처. 일반 공개 URL의 변경 파일 13개가 게시용 파일과 바이트 단위로 일치한다. 인정서 60건, 상부 시방 설명과 실제 PDF 링크, 실란트 통, 큰 배관 구도, 덕트 초기 상태·분할 보드, 기존 보온재, 자켓 열림/체결, 자료 문의 연결, 모바일 바닥 작업 절개와 화면 겹침/넘침 없음을 확인했다. JS·사이트 HTTP 오류 없음.
- **캐시·미리보기**: 화면/3D 모듈 r6, 인정서 데이터 r3, 사진 메뉴 r1·철재 PNG r2. [편집용 미리보기](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261105r6#technology)는 포트 8000을 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행하며 중복 서버나 다른 서비스 종료를 하지 않는다.
- **백업**: 배포 파일·기록 `.local-backups/doenc-model-fit-publication-20261105T084619Z/`. 이전 r5·r6 변경 전후 백업은 각 검수 폴더의 `backup.json`·`completion.json`을 따른다. 원본 자료와 기존 미커밋 작업을 보존했다. 백업·Git 커밋·공개 배포는 별개다.

---

# 2026-11-05 — 크기별 작업 구도·덕트 초기/분할 상태·기존 은박 보온·자켓 체결 (미리보기)

**최신 편집 상태는 이 기록을 기준으로 한다.** 사용자가 큰 배관의 작업 전체가 보이는 화면 거리, 덕트 미시공 시작·분할 보드·상하 보강대 삭제, 기존 은박 보온재가 연속 시공된 배관, 자켓 벌림·체결을 요청했다. 기존 r5 편집을 이어 수정했으며 **아직 Git 커밋·공개 배포하지 않았다.**

- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261105r6#technology>. 기존 포트 8000 서버를 사용하며 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 다시 실행한다. 중복 서버·다른 서비스 종료를 하지 않는다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 현재 공개본은 r4이며 이번 r6·직전 r5 미리보기 변경과 구분한다.
- **화면 거리**: 단계별 부재 이동·실란트 도구·완성 보온 구간의 경계를 계산해 가로/세로 화면비에 맞춘다. 소구경·짧은 벽체 배관의 기존 가까운 구도를 유지한다. 큰 배관과 긴 시공 구간은 뒤로 물러나 작업 전체를 담는다. 기존 2.26m 표현 제한을 없애고 시방의 긴 보온 구간에 맞춰 배관 표시 길이도 확보한다. 바닥 관통부는 선택한 칸의 주변 건물 바닥을 절개해 다른 층이 작업을 가리지 않게 하고, 시공 대상 바닥 및 다른 칸은 유지한다.
- **덕트**: 전체 보기·메뉴 미리보기·시공 시작 시 보드와 내화재가 없는 덕트에서 시작한다. 모션 축소 설정에서도 초기 상태를 표시하고 단계 버튼으로 확인할 수 있다. 보드가 있는 인정서는 한 면 10개·양면 20개 조각으로 위·아래·양옆에 나누어 부착한다. 기존 상·하부 보강대, 고정 찬넬/볼트, 층간 덕트 보강 프레임은 모형에서 제거했다. 원문의 고정 조건과 시방 내용은 유지한다.
- **보온배관**: 시방에 그라스울 은박포장 보온재의 전체 연속 시공이 명시된 8건은 처음부터 배관 전체에 무인쇄 은박 보온재가 감겨 있다. 해당 재료의 신규 설치 동작은 제거하고 ‘기존 은박 보온재 확인’ 단계로 바꿨다. 기존 보온재를 회사의 SFI 제품처럼 표시하지 않는다. 별도의 ‘중공부보온’ 인정서에 명시된 SFI 제품 시공은 해당 원문에 따라 유지한다.
- **비금속 자켓**: 열린 자켓이 배관에 접근→배관 둘레로 닫힘→체결 고리 잠금 순서로 움직인다. 실제 제품 사진의 금속 외피·검은 내피·접힌 가장자리·체결부를 참고했다. 별도 브라켓 단계가 없는 구조는 닫힌 뒤 고정부를 표시한다.
- **최종 확인**: 60건의 형상·카메라 범위·자켓 잠금 및 초기 보온 상태 검사 통과. 대형 벽체/바닥 배관, 덕트 초기/미리보기 0단계·20개 보드 조각, 자켓 실제 자동 재생, 1366/390/320px 배치를 확인했다. JS·사이트 HTTP 오류, 가로 넘침, 설명/모델 겹침 없음.
- **검수·백업**: `concepts/model-fit-review/`의 `geometry-checks.json`, `checks.json`, 화면 캡처와 완료 기록 참조. 수정 전 백업 경로는 같은 폴더 `backup.json`에 있다. r5의 제품 사진·상부 시방 설명·실란트 도포와 원본 자료, 미커밋 `company-promo/`를 보존한다. 파일 백업은 Git 커밋·공개 배포와 별개다.

---

# 2026-11-05 — 빠른 시공 재생·상부 시방 설명·보드 분할·실란트 도포 (미리보기)

**현재 최신 편집 상태는 이 기록을 기준으로 한다.** 사용자가 인정서 선택 후 더 빠른 시공 시작, 모델 상부의 잘 보이는 시방 설명, 내화보드 두 조각 부착, 실제 형태의 실란트 통 도포, 사진에 가까운 세라믹섬유블랭킷을 요청했다. **이번 요청에 따라 상부 시방 설명을 새로 제공한다. 아래의 ‘상단 문구를 다시 추가하지 않는다’는 이전 지침은 이번 명시적 요청으로 변경되었다.** 현재 파일·편집용 미리보기 변경이며 아직 Git 커밋·공개 배포하지 않았다.

- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261105r5#technology>. 기존 포트 8000 서버를 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 현재 공개본은 아래의 r4 배포 상태이며 이번 r5 편집과 구분한다.
- **시작 시간**: 선택 확대 1.8초→0.65초, 개구부·관통재 확인 각 3초→0.65초. 일반적인 두 초기 확인 단계 구조는 선택 후 약 1.95초의 재생 시간에 첫 부재 동작을 시작한다(기존 약 7.8초). 보드 3.6초·실란트 5.2초·블랭킷 3.4초로 작업 동작은 읽을 수 있게 유지한다. 시간표를 메뉴·설명·모형·바닥 상하 시점에서 공유한다.
- **상부 시방 설명**: 현재 단계·시방 요약·선택한 인정번호와 해당 PDF 쪽수 링크를 모델 위 별도 영역에 표시한다. 모바일에서도 모델 위에 배치하여 겹치지 않는다. 상세 원문은 기존 ‘시방 상세’에서 계속 제공한다. 단계 버튼으로 선택하면 해당 단계 중간 상태와 설명을 함께 표시한다.
- **내화보드**: 각 관통부의 상·하 두 조각이 서로 다른 방향과 시점으로 접근하고 맞댄 뒤 고정한다. 조각 이음선이 남고 이후 실란트로 마감한다. 덕트는 상·하 절개 부재, 다발배관은 각 관통부의 두 조각 구성이다. 작은 구조는 가까운 구도로 보여준다. 공동구 내화벽체의 인정된 판재 배열은 유지한다.
- **실란트**: 실제 제품 사진을 참고한 흰 카트리지·파란 DOENC / SFS-100 라벨·노즐과 도포건을 표현했다. 노즐이 테두리·관통재 접점·보드 이음매를 따라 이동하면 같은 경로에 실란트 선이 점진적으로 남는다. 바닥 방향 및 공동구의 이음매 도포에도 연결했다. 완료 후 도구는 사라지고 도포선이 남는다.
- **블랭킷**: 기존 `assets/images/products/blanket.webp`를 표면에 적용하여 실제 은박 주름·격자·파란 인쇄를 사용한다. 금속 반사, 작은 표면 굴곡, 겹침선·접힌 끝단과 무광 섬유 단면을 표현한다. 원본 사진·PDF·시방 데이터는 수정하지 않았다.
- **최종 확인**: 인정서 60건 형상·시간표 검사, 실제 자동 재생, 두 조각 분리/결합, 도포 진행·완료 시 도구 숨김, 바닥 하부 시점, 키보드 선택, 1440/1366/1024/390/320px 배치, 긴 덕트 시방의 320px 표시를 확인했다. 모델과 상부 설명 겹침·가로 넘침·JS/사이트 HTTP 오류 없음.
- **검수·백업**: `concepts/installation-detail-review/`의 `geometry-checks.json`, `checks.json`, 화면 캡처 및 완료 기록 참조. 수정 전 백업은 같은 폴더 `backup.json`에 기록되어 있다. 원본 자료와 미커밋 `company-promo/` 작업을 보존한다. 파일 백업은 Git 커밋·공개 배포와 별개다.

---

# 2026-11-05 — 셔터 사진·인정서별 3D 모형 커밋·공개 배포 완료

**현재 최신 상태는 이 기록을 기준으로 한다.** 사용자가 여기까지 커밋·배포하도록 요청하여 현재 홈페이지를 `main`과 `gh-pages`에 반영하고 공개 주소 검수를 완료했다. 아래 ‘미리보기’, ‘배포 전’ 기록은 당시의 과거 상태다. **3D 모형 위의 자동 설명 문구는 제거된 상태를 유지하며 다시 추가하지 않는다.**

- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. [3D 기술 소개](https://jay-source-2026.github.io/Jay-s-Repository/company-site/#technology).
- **배포 내용**: 메인 셔터 사진 4종·회전 메뉴·새 철재 PNG와 작동 영상 전환, 금속배관/비금속배관/금속덕트/다발배관 인정서 60건의 시방·시공 모형 연결, 공동구 겹친 면 수정과 부드러운 확대를 포함한다. 3D 셔터·불꽃·댐퍼를 제거하고 다발배관·덕트 표시용 덮개·항상 유지되는 배관·개선된 차열재를 반영했다. 자동 상단 문구를 삭제하고 모형을 위로, 단계 버튼을 아래로 배치했다. 모형 표현 범위와 원문 근거는 `SYSTEM-SOURCES.md`를 따른다.
- **커밋·빌드**: 홈페이지 소스 `53507a3526e1d51cbd2d6f5b265d1738978d14a5`, 공개 배포 `a83400cc427a0d95d768ef994832b023767b9330`. GitHub Pages가 `2026-11-05T02:17:41Z`에 `built`로 완료됐다. 공개 `release.json`의 소스 커밋이 일치한다. 이 확인 기록을 저장하는 후속 커밋은 실행 파일을 바꾸지 않는다.
- **배포 범위**: 공개 실행 파일 17개가 추가·변경됐고 패키지의 다른 273개 파일은 동일하다. 기존 자료실 PDF 61개·이미지 122장, 회사소개, Pages 루트의 다른 프로젝트와 기존 concept 페이지를 보존했다. 원본 자료 폴더·비공개 카탈로그·PPT·로컬 백업·`company-promo/`는 공개 배포에서 제외한다. 배포 도구가 새 철재 PNG를 포함하고 변경된 문서 링크 함수에도 기존 문의 연결을 적용하도록 갱신했다.
- **공개 검수**: `concepts/installation-deployment-review/`의 `build.json`, `package-checks.json`, `live-files.json`, `live-browser-checks.json` 및 PC·모바일 화면. 일반 공개 URL의 변경 파일 17개가 게시용 패키지와 바이트 단위로 일치한다. 사진 4종·새 철재 사진, 일반 셔터 영상 재생/사진 복귀 시 정지, 인정서 60건 분류와 다발배관 시방 선택·단계 이동, 3D 상단 문구 없음, 실제 인정서 링크 및 비공개 자료 문의 연결을 확인했다. 1440/1366/390/320px에서 가로 넘침·모형 상단 빈 설명 공간 없음. JS·사이트 HTTP 오류 없음.
- **캐시·미리보기**: 화면 CSS/JS `20261105r4`, 3D 모듈·데이터 r3, 사진 메뉴 r1, 철재 PNG r2. [편집용 미리보기](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261105r4#technology)는 기존 포트 8000을 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 재실행하고 중복 서버·다른 서비스 종료를 하지 않는다.
- **백업**: 배포 변경 파일·기록 `.local-backups/doenc-installation-publication-20261105T022051Z/`. 앞선 수정별 백업은 아래 각 기록과 검수 폴더의 `completion.json`에 있다. 원본 자료는 기존 로컬 위치에 보존했다. 백업·Git 커밋·공개 배포를 구분한다.

---

# 2026-11-05 — 3D 상단 문구 제거·모형 위로 이동 (미리보기)

**현재 최신 편집 상태는 이 기록을 기준으로 한다.** 사용자 요청으로 모형 위에 반복해서 나타나던 단계 번호·인정번호·제목·설명 문구를 HTML과 갱신 코드에서 제거했다. **이 상단 문구는 후속 작업에서 다시 추가하지 않는다.**

- **배치**: 상단 설명 공간을 없애고 3D 표시 영역을 PC 176px, 모바일 195px 위로 옮겼다. 실제 캔버스 높이와 모형 구도는 유지한다. 단계 선택 버튼·진행 막대는 모형 아래에 두며, 인정서 목록·시방 상세·전체 보기·재생 기능을 유지한다.
- **편집용 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261105r4#technology>. 기존 포트 8000 서버를 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 재실행한다. 중복 서버를 실행하지 않는다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 이번 변경과 아래 3D·사진 작업은 아직 Git 커밋·공개 배포 전이다.
- **수정 범위**: `index.html`, `assets/css/home.css`, `assets/js/explorer.js`. CSS·화면 제어 JS 캐시는 `20261105r4`; 모형·시방 데이터·사진 파일은 유지한다. 원본과 기존 미커밋 변경을 보존한다.
- **검수·백업**: `concepts/model-caption-removal-review/`의 화면·검수 결과와 `completion.json` 참조. 수정 전 경로는 `backup.json`에 기록했다. 백업은 Git 커밋·공개 배포와 별개다.

---

# 2026-11-05 — 인정서별 3D 시공 모형 개편 (미리보기)

**현재 최신 편집 상태는 이 기록을 기준으로 한다.** 사용자 요청으로 기술 소개를 화재 상황이 아닌 **시공 방법** 모형으로 개편했다. 이번 3D 변경과 앞선 방화셔터 사진 변경은 현재 파일·편집용 미리보기에 반영했으며, **아직 Git 커밋·공개 배포 전**이다. 공개 홈페이지는 아래 11월 4일 노트북 높이 조정 배포본이다.

- **편집용 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261105r3#technology>. 기존 포트 8000의 `company-site` 서버를 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다. 다른 서비스는 종료하지 않고 중복 서버도 실행하지 않는다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 이번 편집과 공개 배포를 구분한다.
- **3D 메뉴**: `금속배관 / 비금속배관 / 금속덕트 / 다발배관`. 오른쪽 화살표로 같은 자료실 분류의 인정서 목록을 열고 실제 인정서 이름을 눌러 모형을 바꾼다. 각각 31/19/3/7건, 총 60건이다. 지하 공동구 내화벽체 메뉴는 유지한다. 3D의 방화셔터 메뉴·모형은 제거하고 해당 위치에 다발배관을 배치했다.
- **시방 연결**: 원문 PDF에서 443개 시공 단계를 추출했다. 선택한 인정서의 벽체/바닥 방향, 배관 재질·대표 외경, 개구부, 보드·자켓·충전재·보온재와 단계가 연동된다. 번호 버튼으로 단계를 이동하고 `다시 재생`으로 반복한다. 모형 아래 `시방 상세`에 추출 본문과 실제 PDF 쪽수 링크가 있다. 대표 배관 배열·상대 크기의 절차 모형이며 세부 적용 조건은 원문을 따른다. 자료 근거는 `SYSTEM-SOURCES.md` 맨 위 참조.
- **시공 장면**: 불꽃·열 손상·비금속 배관 소실·댐퍼 모형을 없앴다. 배관은 모든 단계에 남으며 덕트 입구·반대편을 표시용 철판으로 가렸다. 철판은 인정 시방 부품을 대체하는 의미가 아니다. 차열재는 기존 제품 사진의 은색 주름·섬유 단면·겹침을 참고하고 인쇄 문구는 추가하지 않았다.
- **화면 전환**: 지반과 공동구 콘크리트의 겹친 면을 분리했다. 3D 캔버스 높이를 안정적으로 유지하고 건물·지반을 남긴 상태에서 카메라가 약 2초에 걸쳐 설비로 접근한다. 스크롤 때문에 메뉴가 고정된 마우스 아래에 들어왔을 때 불필요한 선택이 발생하지 않도록 했다. 모션 축소·키보드·터치를 지원한다. 하부 시공 전용 바닥 구조는 아래쪽을 보는 시점이다. 상·하부 작업이 섞인 구조는 하부 자켓 단계에서 아래를 보고 상부 보온 단계에서 위쪽으로 부드럽게 이동한다.
- **유지 사항**: 메인 셔터 사진 4종·회전 메뉴·영상 및 새 철재 PNG, 내화채움구조 제품 사진, 회사소개, 자료실 원문을 유지한다. 이번 변경은 3D 모듈·관련 HTML/CSS와 시방 데이터에 한정한다. 원본 자료 및 미커밋 `company-promo/` 등 다른 작업은 보존한다.
- **파일·캐시**: `index.html`, `assets/css/home.css`, `assets/js/{explorer,hero3d,assemblies,systems,factory,site-context}.js`, `assets/data/installation-certificates.json`. 3D 캐시 `20261105r3`; 메인 사진 메뉴 CSS·JS는 r1, 철재 PNG는 r2를 유지한다.
- **검수·백업**: `concepts/installation-models-review/`에 원문 출처·생성 도구·60건 기하 검사·브라우저 검사·캡처를 보관한다. 변경 전 `.local-backups/doenc-pre-installation-models-20261105T005809Z/`; 최종 백업 위치와 검수 결과는 같은 검수 폴더의 `completion.json`을 따른다. 파일 백업은 Git 커밋·공개 배포와 별개다.

---

# 2026-11-05 — 철재 방화셔터 새 사진 교체 (미리보기)

**현재 최신 편집 상태는 이 기록을 기준으로 한다.** 사용자가 다시 업로드한 `assets/자료/방화셔터 자료/철재 방화셔터 사진.PNG`(652×506)를 메인 철재 방화셔터 사진으로 교체했다. 원본과 동일한 사본 `assets/media/hero/shutter-steel-photo.png`를 사용하며 이미지 URL 캐시는 `20261105r2`다. 사진 전체를 표시하고 기존 회전 동작·다른 셔터 사진·영상은 유지한다.

- **편집용 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261105r2>. 방화셔터의 `철재 방화셔터` 메뉴에서 확인한다. 기존 포트 8000 서버를 사용한다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 이번 사진 교체와 아래 네 종류 메뉴는 아직 Git 커밋·공개 배포 전이다.
- **출처·백업**: `concepts/shutter-photo-review/source-manifest.json`의 철재 항목을 새 PNG로 갱신했고 이전 JPG 기록은 replacements에 보존했다. 변경 전 파일은 `.local-backups/doenc-pre-steel-photo-20261105T004036Z/`에 보관했다. 사용자 원본 및 기존 미커밋 작업을 보존한다.

---

# 2026-11-05 — 방화셔터 4종 사진·회전 메뉴 (미리보기)

**현재 최신 편집 상태는 이 기록을 기준으로 한다.** 사용자 요청으로 메인 방화셔터를 네 종류의 사진 선택 메뉴로 변경했다. 현재 파일·편집용 미리보기에 반영했고 브라우저 검수를 완료했다. **이번 변경은 아직 Git 커밋·공개 배포하지 않았다.** 공개 홈페이지는 아래 11월 4일 노트북 높이 조정 배포본이다.

- **메뉴·사진**: `일반 방화셔터 / 대형 방화셔터 / 와이어 권취형 방화셔터 / 철재 방화셔터`. `assets/자료/방화셔터 자료/`의 해당 JPG 네 장을 확인하고 `assets/media/hero/shutter-{standard,large,wire,steel}-photo.jpg`로 그대로 복사했다. 원본과 SHA-256이 동일하며 크롭·합성 없이 사진 전체를 표시한다. 출처 기록은 `concepts/shutter-photo-review/source-manifest.json` 및 `SYSTEM-SOURCES.md` 맨 위 참조.
- **동작**: 메뉴 클릭·터치·Enter/Space로 해당 사진이 원형 경로·깊이·좌우 회전을 거쳐 가운데로 나온다. 방화셔터 제목을 누르면 일반형 또는 마지막 선택 사진을 표시한다. 빠른 연속 클릭은 마지막 선택으로 이어지며 자동 회전은 없다. 뒤쪽 사진은 키보드·화면 낭독기에서 제외한다. 모션 축소 설정은 즉시 전환한다. 내화채움구조는 기존 첫 화면 보드·자켓 두 제품 및 다섯 제품 개별 선택을 유지한다.
- **영상**: 일반형·와이어형 사진 아래 `작동 영상 보기`, 영상 아래 `사진으로 돌아가기` 버튼을 제공한다. 사진이나 내화채움구조 선택 시 영상을 정지한다. 영상 파일은 변경하지 않았다. 대형·철재 메뉴에는 영상 버튼을 표시하지 않는다.
- **화면 배치**: 가로 900px 이상에서 방화셔터 메뉴는 두 열·두 줄, 그보다 좁은 화면에서는 한 열이다. 사진·영상·제품 전환 시 영역 높이와 메뉴 위치가 유지된다. 노트북의 첫 화면 높이 대응을 유지한다.
- **검수**: `concepts/shutter-photo-review/checks.json`과 PC·노트북·모바일 캡처. 1920×1080, 1440×900, 1366×650, 1280×600, 1093×614, 1024×600, 960×540, 820×1180, 390×844, 320×640에서 사진 4종·제품 5종 전환, 글자 잘림·가로 넘침 없음, 노트북 첫 화면 높이를 확인했다. 회전 중간 모습·연속 선택·키보드·모션 축소·모바일 터치, 두 영상 재생·사진 복귀 시 포커스·제품 복귀 시 정지, 3D 기술 소개 금속배관 선택을 확인했다. JS·로컬 HTTP 오류 없음.
- **수정 파일·캐시**: `index.html`, `assets/css/signature.css`, `assets/js/signature.js`, 사진 JPG 네 장. CSS·JS 캐시 `20261105r1`. 회사소개·자료실·기존 3D 모형은 수정하지 않았다. 미커밋 `company-promo/` 등 다른 프로젝트와 원본 자료를 보존한다.
- **편집용 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261105r1>. 기존 포트 8000에서 `company-site`를 서비스한다. 서버가 꺼진 경우에만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 이번 사진 메뉴 변경은 아직 미배포다.
- **백업**: 수정 전 파일·기록 `.local-backups/doenc-pre-shutter-photos-20261105T002848Z/`. 수정 후 파일 사본은 `concepts/shutter-photo-review/completion.json`의 경로 참조. 원본 포함 전체 백업은 기존 `.local-backups/LATEST.json` 참조. 파일 백업은 Git 커밋·공개 배포와 별개다.

---

# 2026-11-04 — 노트북 첫 화면 높이 조정 커밋·공개 배포 완료

**현재 최신 상태는 이 기록을 기준으로 한다.** 사용자가 여기까지 커밋하고 배포하도록 요청하여 노트북 첫 화면 높이 조정을 `main`에 커밋·push하고 기존 `gh-pages`에 공개 배포했다. 아래 ‘미리보기’, ‘아직 미배포’ 설명은 당시의 과거 상태다.

- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 새 첫 화면 CSS는 `20261104r8`이다. 공개 주소에서 1366×650·1280×600·1024×600·960×540에 제품 메뉴와 하단 안내까지 들어옴을 확인했다. 큰 모니터·모바일은 기존 배치를 유지한다.
- **커밋·배포**: 홈페이지 소스 `4e7d07e385f114416751d4955a06e93045a8ddf5`, 배포 `22bda48b89d9f56ee4ada52e7c464e9e3623bff7`. GitHub Pages 빌드는 2026-11-04 08:02:18 UTC에 `built`로 완료됐다. 공개 `release.json`의 소스 커밋이 일치한다. 이 확인 기록을 저장하는 후속 커밋은 홈페이지 실행 파일을 바꾸지 않는다.
- **배포 범위**: 직전 공개본과 비교해 `index.html`, `assets/css/signature.css`, `release.json`만 달라졌다. 나머지 패키지 파일 280개와 기존 Pages 루트·옛 concept 페이지를 보존했다. CEO 인사말, 인정서 61건·이미지 122장, 제품 사진·셔터 영상·기존 3D 기술 소개는 유지한다. 다른 프로젝트·원본 자료·로컬 백업은 포함하지 않았다.
- **공개 검수**: `concepts/laptop-deployment-review/package-checks.json`, `live-checks.json`, PC·모바일·영상 화면. 일반 공개 URL의 HTML·CSS·JS·자료실 JSON·배포 정보 7개가 패키지와 바이트 단위로 일치한다. 6개 화면 크기의 배치·가로 넘침 없음, 제품 선택·셔터 영상 재생·제품 복귀 시 정지, 기술 소개 진입·메뉴 로딩을 확인했다. JS·사이트 HTTP 오류 없음. 세부 사전 검수는 아래 `concepts/laptop-height-review/` 기록이다.
- **편집용 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261104r8>. 포트 8000의 기존 `company-site`를 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 재실행한다.
- **백업**: 이번 변경 파일·사전 검수 사본 `.local-backups/doenc-laptop-height-20261104T075910Z/`, 수정 전 `.local-backups/doenc-pre-laptop-height-20261104T074137Z/`. 원본 자료 포함 전체 백업은 기존 `.local-backups/LATEST.json` 참조. 백업·Git 커밋·공개 배포를 구분한다.

---

# 2026-11-04 — 노트북 첫 화면 높이 조정 (미리보기)

**현재 편집 상태는 이 기록을 기준으로 한다.** 사용자가 큰 모니터와 달리 노트북에서 화면 아래가 잘린다고 알리고 조정 완료 여부를 확인했다. 첫 화면의 높이 대응을 수정하고 브라우저 검수를 완료했다. **현재 파일·편집용 미리보기에 반영했으며 이번 수정은 아직 Git 커밋·공개 배포하지 않았다.** 아래 CEO 인사말 배포본이 현재 공개 홈페이지다.

- **문제·수정**: 기존 첫 화면은 최소 높이와 화면 너비에 따른 제품 영역 높이 때문에 1366×650에서 892px, 1280×600에서 861px로 길어졌다. 가로 900px 이상·세로 950px 이하에서는 헤더·하단 안내·여백을 제외한 높이를 제품 영역과 메뉴가 나눠 쓰도록 변경했다. 메뉴의 실제 높이를 먼저 확보하고 제품 이미지·영상 영역이 남은 높이를 사용한다. 900~1180px에서는 내화채움구조 제품 메뉴를 두 열로 배치한다. 제품명·버튼 크기·원본 사진·영상·제품 전환 동작은 유지한다.
- **결과·범위**: 1440×900, 1536×730, 1366×650, 1280×600, 1093×614, 1024×600, 960×540, 900×600에서 첫 화면 전체가 브라우저 표시 영역에 들어온다. 1920×1080·820×1180·390×844·320×640의 배치 수치는 수정 전과 동일하다. 매우 낮은 1280×400 창에서는 내용을 자르지 않고 페이지 스크롤과 키보드 이동으로 메뉴에 접근한다. 모바일은 기존 세로 스크롤 구성을 유지한다.
- **검수**: `concepts/laptop-height-review/before.json`, `after.json`, `interactions.json`과 전후 화면. 13개 화면 크기에서 가로 넘침·버튼 글자 잘림 없음. 노트북 3개 크기에서 제품 5종과 두 셔터 영상 전환 후 높이·메뉴 위치 유지, 이미지 표시 범위, 영상 재생·제품 복귀 시 정지, 짧은 창에서 키보드 스크롤, 기존 3D 기술 소개 링크·금속배관 선택을 확인했다. JS·사이트 HTTP 오류 없음.
- **변경 파일**: `assets/css/signature.css`, `index.html`의 CSS 캐시 `20261104r8`. 회사소개·자료실·3D 모듈은 수정하지 않았다.
- **편집용 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/?v=20261104r8>. 포트 8000에서 기존 `company-site`를 서비스한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 다시 실행한다.
- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. 이번 높이 조정은 아직 미배포이며 공개본은 아래 CEO 인사말 배포 상태를 유지한다.
- **백업**: 수정 전 `.local-backups/doenc-pre-laptop-height-20261104T074137Z/`. 원본 포함 전체 백업은 `.local-backups/LATEST.json`에 기록된 기존 백업이며 이번 수정의 커밋·배포와 무관하다.

---

# 2026-11-04 — CEO 인사말 커밋·공개 배포 완료

**현재 최신 상태는 이 기록을 기준으로 한다.** 사용자가 여기까지 커밋하고 배포하도록 요청하여 CEO 인사말 재디자인과 새 문구를 `main`에 커밋·push하고 기존 `gh-pages`로 배포했다. 아래 인사말의 ‘미리보기’, ‘공개 배포 전’ 설명은 당시의 과거 기록이다.

- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. [최신 CEO 인사말](https://jay-source-2026.github.io/Jay-s-Repository/company-site/about.html?v=20261104r7#ceo).
- **반영 내용**: 큰 `DOENC` 제목, 건축 이미지와 좁은 본문 영역, 사용자 제공 핵심 문구와 본문 5개 문단, 하단 대표이사 표기. PC는 이미지/본문 두 열, 모바일은 이미지 아래로 본문이 이어진다. 앞서 등록한 분야별 자료실·인정서 61건·이미지 122장·검색·미리보기·다운로드는 유지한다. 메인 제품 메뉴·사진·셔터 영상·기존 3D 기술 소개도 그대로다.
- **커밋·빌드**: 홈페이지 소스 `b308869a60d245487fbb4eed80000bc52edd1647`, 배포 `cc0c712789afa12098f39c042304f8b69c63b0a8`. GitHub Pages 빌드는 2026-11-04 02:42:05 UTC에 `built`로 완료됐다. 공개 `release.json`의 소스 커밋과 배포본을 대조했다. 이 확인 기록을 저장하는 후속 커밋은 홈페이지 실행 파일을 바꾸지 않는다.
- **배포 범위 검증**: 직전 배포본과 비교해 `about.html`, 새 `assets/css/about.css`, `release.json`만 달라졌다. 나머지 패키지 파일 280개는 바이트 단위로 동일하다. 다른 프로젝트와 원본 자료·로컬 백업은 포함하지 않았다. 기존 Pages 루트와 옛 concept 페이지도 보존했다.
- **공개 검수**: `concepts/ceo-deployment-review/package-checks.json`, `live-checks.json`, PC·모바일 화면. 일반 공개 URL의 회사소개 HTML·전용 CSS·건축 이미지·자료실 JSON·메인 HTML 5개가 패키지와 일치한다. 1440/390/320px에서 이미지 로드, 사용자 문구 그대로 표시, 적절한 열 전환, 가로 넘침 없음, 고정 헤더에 제목이 가려지지 않음을 확인했다. JS/사이트 HTTP 오류 없음. 배포 전 7개 폭 검수는 `concepts/ceo-reference-review/checks.json`.
- **편집용 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/about.html?v=20261104r7#ceo>. 포트 8000의 기존 `company-site`를 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 재실행한다.
- **백업**: 인사말 변경 파일 사본 `.local-backups/doenc-ceo-reference-20261104T022850Z/`, 원본 자료 포함 전체 백업은 `.local-backups/LATEST.json`. 백업·Git 커밋·공개 배포를 구분한다.

---

# 2026-11-04 — 참고 사이트 기반 CEO 인사말 재디자인 (미리보기)

**최신 디자인은 이 기록을 기준으로 한다.** 사용자가 직전 인사말 디자인을 다시 수정하고 [아이캡코리아 CEO 페이지](https://www.eyecapkorea.com/ko/company/ceo-message)를 참고하도록 요청했다. **현재 파일·미리보기에 반영했으며 이번 변경은 아직 커밋·공개 배포하지 않았다.** 아래 흰 카드 형태의 인사말은 이전 시안이다. 공개 홈페이지는 자료실 배포 완료본을 유지한다.

- **상단 구성**: 흰 배경, 작은 `CEO MESSAGE`, 큰 `DOENC` 제목, 우측 `CEO 인사말`, 얇은 가로선으로 정리했다. 참고 페이지의 큰 제목·이미지·본문 위계를 참고했다. 회색 바탕의 인사말 카드와 그 테두리·그림자는 제거했다.
- **이미지와 본문**: 최대 1120px 컨테이너, PC 실제 내용 폭 1056px에서 기존 건축 이미지 약 356px / 간격 52px / 본문 약 648px로 구성한다. 초기의 1365px 두 열 배치보다 폭과 열 간격을 줄였다. 이미지에는 둥근 모서리와 작은 `DOENC / SINCE 1999` 캡션을 적용하고 핵심 문구·본문·대표이사 표기는 우측에서 이어진다.
- **원문 유지**: 사용자가 제공한 핵심 문구와 5개 본문 문단을 정확하게 유지한다. 기존 대표이사 이름 `원 철 희`도 그대로다. 다른 회사소개 구역·메인·자료실·제품·영상·3D는 바꾸지 않았다.
- **모바일**: 680px 이하에서는 제목→가로형 건축 이미지→핵심 문구→본문→서명 순서다. 본문이 좁아지지 않도록 안쪽 카드 여백을 두지 않는다. 320px 화면에서도 큰 영문 제목과 한글 표제가 겹치지 않는다.
- **이미지 출처**: 기존 `assets/images/hero-tower.jpg`를 원본 변경 없이 재사용했다. 건축물을 표현하는 시각 자료이며 실제 디오이엔씨 사옥·대표이사 사진으로 표기하지 않는다. 참고 사이트의 인물 사진·서명·로고·배경 파일·문구는 사용하지 않았다. 출처·참고 구성은 `concepts/ceo-reference-review/reference.json`.
- **검수**: `concepts/ceo-reference-review/checks.json`과 PC·모바일 캡처. 320/390/680/820/1024/1440/1920px에서 제목·본문·이미지·서명 잘림과 가로 넘침 없음, 인사말 제목이 고정 헤더에 가려지지 않음, 원문과 다른 구역 HTML 보존, JS/로컬 HTTP 오류 없음을 확인했다.
- **파일·캐시**: `about.html`, `assets/css/about.css?v=20261104r7`. 자료실 캐시는 r5 유지. [최신 인사말 미리보기](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/about.html?v=20261104r7#ceo). 기존 포트 8000 서버 사용. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 재실행한다.
- **백업**: 수정 전 `.local-backups/doenc-pre-ceo-reference-20261104T022641Z/`, 수정 후 이번 변경 파일·검수 기록 `.local-backups/doenc-ceo-reference-20261104T022850Z/`. 원본 포함 전체 백업은 `.local-backups/LATEST.json` 참조. 파일 백업은 Git 커밋·공개 배포와 별개다.

---

# 2026-11-04 — CEO 인사말 폭·간격 정리 및 문구 교체 (미리보기)

**최신 편집은 이 기록을 기준으로 한다.** 사용자가 CEO 인사말의 넓은 가로 배치와 간격을 줄이고 디자인을 다듬으며, 직접 제공한 새 문구로 교체하도록 요청했다. **이번 인사말 수정은 현재 파일·편집용 미리보기에 반영했고 아직 커밋·공개 배포하지 않았다.** 공개 홈페이지는 바로 아래 자료실 배포 완료본이다.

- **한 열 구성**: 기존 제목/본문의 두 열과 큰 열 간격을 없애고, 가운데 정렬된 최대 920px 컨테이너에 인사말을 모았다. 1440px 화면에서 배치 폭은 약 1365px에서 872px로 줄었다. 본문은 왼쪽 정렬, 문단 간격 16px·줄 높이 1.85로 읽는 흐름을 정리했다.
- **디자인**: 작은 `CEO 인사말 / CEO MESSAGE` 표제, 옅은 배경과 흰 인사말 영역, 얇은 파란 상단 선, 2행 핵심 문구, 하단 대표이사 서명으로 구성했다. 모바일에서는 바깥 테두리·그림자·안쪽 여백을 덜어 본문 폭을 확보한다. 기존 대표이사 이름 `원 철 희`는 유지한다.
- **문구**: `기술로 안전을 지키고, 신뢰로 미래를 이어갑니다.`와 사용자가 보낸 본문 5개 문단을 그대로 반영했다. `내화충전구조`, `스크린방화셔터`, `설계 소프트웨어` 등 요청한 표기를 유지했다. 이전 DO 설명 및 옛 인사말은 제거했다. 다른 회사소개 구역의 문구·구조는 그대로다.
- **파일·캐시**: `about.html`, 새 전용 `assets/css/about.css?v=20261104r6`. 공유 CSS·자료실·메인·제품·영상·3D는 수정하지 않았다. 자료실의 버전은 기존 r5다.
- **검수**: `concepts/ceo-review/checks.json` 및 수정 전/후 PC·모바일 화면. 제목과 본문 5개 문단을 제공 문구와 정확히 대조했고, CEO 구역 및 전용 CSS 연결 이외의 HTML이 수정 전과 동일함을 확인했다. 320/390/680/820/1440/1920px에서 글자 잘림·가로 넘침 없음, PC와 모바일의 직접 `#ceo` 진입 시 고정 헤더에 제목이 가려지지 않음, JS/로컬 HTTP 오류 없음.
- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/about.html?v=20261104r6#ceo>. 기존 포트 8000에서 `company-site`를 서비스한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 재실행한다.
- **백업**: 수정 전 `.local-backups/doenc-pre-ceo-20261104T021313Z/`, 수정 후 이번 변경 파일·검수 기록 사본 `.local-backups/doenc-ceo-update-20261104T021618Z/`. 원본 자료를 포함하는 전체 백업은 아래 배포 기록의 `.local-backups/LATEST.json` 참조. 이번 파일 백업은 커밋·공개 배포와 별개다.

---

# 2026-11-04 — 자료실·인정서 61건 커밋 및 공개 배포 완료

**현재 최신 상태는 이 기록을 기준으로 한다.** 사용자가 여기까지 커밋하고 배포하도록 요청했다. 아래 자료실 변경을 `main`에 커밋·push하고 기존 `gh-pages`로 공개 배포했다. 아래의 ‘미리보기만 반영’, ‘공개 배포 전’ 문구는 당시의 과거 상태다.

- **공개 홈페이지**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. [내화채움구조 인정서](https://jay-source-2026.github.io/Jay-s-Repository/company-site/archive.html?v=20261104r5#firestop/recognition) / [내화구조 인정서](https://jay-source-2026.github.io/Jay-s-Repository/company-site/archive.html?v=20261104r5#fireproof/recognition).
- **공개된 변경**: 분야별 11개 게시판, 간격 축소·검색·10개씩 페이지 구분, 폴더별 내화채움구조 인정서 60건, 내화구조 벽체 인정서 1건, 1·3페이지 이미지 122장과 확대 보기. 중복 설명·별도 인정번호 문장과 제목/첨부명 괄호 설명을 정리했으며 첨부파일과 PDF 열기·내려받기 버튼은 제목 바로 아래다. 내화채움구조 홍보자료는 비워두었다.
- **유지된 홈페이지**: 내화보드·내화자켓 첫 화면, 선택 제품 단독 보기, 나머지 제품 사진·코드·메뉴, 두 셔터 영상, 기존 2층 공장·지하 공동구 3D 기술 소개를 유지한다. 3D의 기존 금속배관·비금속배관·금속덕트 자료 링크는 이번 게시용 인정서로 연결된다.
- **커밋·빌드**: 홈페이지 소스 `fb85f120d2f58f05115a9554b6aaff06274d849d`, 배포 `d8286a5ee99cc035b8db624632b08ca5adb817e2`. GitHub Pages가 2026-11-04 01:35:50 UTC에 `built`로 완료됐다. 공개 `release.json`에 소스 커밋·내화채움구조 60건·내화구조 1건이 기록돼 있다. 이 배포 기록만 담는 후속 커밋은 실행 파일을 바꾸지 않는다.
- **공개 검수**: `concepts/archive-deployment-review/package-checks.json`, `live-checks.json`, PC·모바일 화면. 일반 공개 URL의 HTML/JS/CSS/JSON 10개가 배포 패키지와 바이트 단위로 일치한다. 61개 PDF와 122장 이미지의 공개 주소가 모두 HTTP 200이고, 네 내화채움구조 분류 및 내화구조의 대표 PDF 5개가 원본과 같은 바이트다. 검색·페이지 구분·첨부 위치·괄호 정리·두 종류 인정서 PDF 새 창 열기/정리된 이름 다운로드·페이지 확대·모바일 가로 넘침 없음·메인 제품 선택·3D 초기화를 확인했다. JS/사이트 HTTP 오류 없음.
- **배포 범위**: `company-site/`와 인정서 게시 범위를 기록한 루트 `.gitignore`만 소스 커밋에 포함했다. 사용자 승인된 PDF 61개 사본과 이미지 122장을 공개하며 `assets/자료/` 원본 폴더·기타 원본 PDF·로컬 백업·`company-promo/`는 제외했다. 기존 gh-pages 루트의 다른 프로젝트 `index.html`과 기존 concept 페이지 6개는 그대로다.
- **편집용 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/>. 포트 8000의 기존 `company-site`를 사용하며 서버가 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다. 공개 링크는 작업공간 실행 여부와 관계없이 이용한다.
- **원본 포함 백업**: `.local-backups/doenc-homepage-20261104T012922Z.tar` (572개 파일, SHA-256 검증 완료), 상세는 `.local-backups/LATEST.json`. 이 백업은 커밋 직전 작업 파일과 원본을 보관한 것으로, 커밋·공개 배포 이력과 구분한다.

---

# 2026-11-04 — 인정서 설명·괄호 표기 정리, 첨부 상향, 내화구조 인정서 추가

**최신 작업은 이 기록을 기준으로 한다.** 사용자가 인정서 상세의 중복 설명과 인정번호 문장을 지우고 첨부파일을 제목 바로 아래로 올리며, 괄호 설명을 정리하고 내화구조 인정서를 등록하도록 요청했다. **현재 파일과 미리보기에 반영했으며 Git 커밋·공개 배포는 아직 하지 않았다.** 공개 홈페이지는 기존 배포본이다.

- **중복 문장 삭제**: 기존 내화채움구조 인정서 60건의 `금속배관 내화채움구조 인정서입니다.` 등 분류별 안내 문장과 `인정번호: ...` 본문을 삭제했다. 식별에 필요한 제목의 인정번호와 원문 PDF·미리보기 이미지는 유지한다.
- **제목 정리**: 25건의 제목에서 `(차열)`, `(차염)`, `(내화자켓)`, `(보드+자켓)`, `(내화보드 타입)`, `(보드X 타입)` 괄호 설명을 제거했다. 60건 모두 첨부 표시 이름·다운로드 이름을 `정리된 제목.pdf`로 맞추고 파일 앞 순번도 제거했다. 원본 파일명·게시용 PDF 경로·내용은 바꾸지 않았다. 이전/이후 이름은 `concepts/certificate-detail-review/title-changes.json`.
- **첨부 위치·버튼**: 제목·등록일 다음에 첨부파일 이름·용량·쪽수와 `PDF 열기` / `내려받기`를 배치했다. 버튼 높이는 46px 이상이며 열기는 파란 테두리, 내려받기는 파란 배경이다. 모바일에서도 파일명 아래 두 버튼이 나란히 보인다. 미리보기는 첨부파일 아래에 둔다.
- **내화구조 인정서 1건**: `assets/자료/내화구조 인정서/내화구조 벽체 인정서(FR-WS26-0102-1) - (주)디오이엔씨.pdf`를 `내화구조 인정서` 게시판에 등록했다. 제목은 `FR-WS26-0102-1 내화구조 벽체 인정서`. 원본과 동일한 22쪽·3,177,258 bytes 사본을 `assets/downloads/fireproof-certificates/FR-WS26-0102-1.pdf`에 두었다. 1·3페이지를 가로 1600px 무손실 WebP로 렌더링해 동일한 확대 기능을 연결했다. 총 인정서 61건·페이지 이미지 122장이다.
- **보존·게시 범위**: 내화채움구조 60건의 분류·순서·PDF·120장 이미지, 기존 기타 게시글 8건, 비운 내화채움구조 홍보자료를 유지한다. 메인·제품·영상·3D는 이번에 바꾸지 않았다. 이번 사용자 요청으로 내화구조 인정서 1건의 게시용 사본만 추가 승인된 범위이며 원본 자료 폴더 제외 규칙은 그대로다. 배포 도구에 내화구조 사본 개수 메타데이터를 추가했다.
- **캐시**: 자료실 이동 링크·archive.css·공유 pages.js·archive.json 버전은 `20261104r5`. 3D 모듈은 이전 버전 유지.
- **검수**: `concepts/certificate-detail-review/checks.json`과 PC·모바일 화면. 61건의 본문·제목·첨부명·첨부 위치·이미지 연결을 확인했다. 기존 차열 표기 금속배관 인정서와 새 내화구조 인정서의 PDF 새 창 열기, 정리된 한글 이름 다운로드, 내려받은 바이트 일치를 확인했다. 새 인정서의 번호 검색(하이픈·공백·소문자), 1·3페이지 확대·원본 크기·키보드 이동, 기존 검색·목록 복귀, 320/390/680/820/1180/1440/1920px 가로 넘침 없음을 확인했다. JS/로컬 HTTP 오류 없음. 새 PDF와 원본 SHA-256 일치, 2장 미리보기는 원문 렌더링 픽셀과 일치한다.
- **미리보기**: [내화채움구조 인정서](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/archive.html?v=20261104r5#firestop/recognition), [내화구조 인정서](https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/archive.html?v=20261104r5#fireproof/recognition). 포트 8000의 기존 `company-site` 서버를 사용한다. 꺼진 경우만 저장소 루트에서 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 재실행한다.
- **백업**: 수정 전 `.local-backups/doenc-pre-certificate-detail-20261104T012337Z/`; 수정 후 원본 포함 전체 로컬 백업은 `.local-backups/LATEST.json`. 백업은 Git 커밋·공개 배포와 별개다.

---

# 2026-11-04 — 자료실 간격 축소·검색·페이지 구분·인정서 1/3페이지 미리보기

**최신 작업은 이 기록을 기준으로 한다.** 사용자가 자료실을 작고 읽기 쉽게 정리하고 검색을 추가하며, 인정서의 1페이지와 도면이 있는 3페이지를 상세 화면에서 이미지로 보도록 요청했다. [아이캡코리아 자료실](https://www.eyecapkorea.com/ko/support/resources)의 간결한 목록·검색·분류 배치를 참고했다. **현재 파일과 미리보기에 반영했으며 Git 커밋·공개 배포는 아직 하지 않았다.**

- **작아진 게시판**: 본문 컨테이너 최대 폭 1240px(1440px 화면의 실제 표 너비 1184px), 행 높이 약 61px, 글자 15.5px로 정리했다. 제목 영역·탭·분류·행의 상하 여백을 줄였다. 목록은 10개씩 표시하고 전체 인정서 60건은 6페이지다. 기존 네 분류와 11개 게시판은 유지한다.
- **검색**: 자료실 각 게시판에서 제목·인정번호·분류·파일명·본문을 검색한다. `250A`, `벽체 250A`, `FS-MP24-0617-15` 등으로 찾을 수 있다. 영문 대소문자, 인정번호의 하이픈·공백 차이를 처리한다. 검색 버튼/Enter, 결과 건수·검색어 표시, 초기화·검색 결과 없음 안내를 제공한다. 인정서 분류를 바꾸면 검색어는 유지하고 첫 페이지로 돌아간다. 다른 게시판이나 분야로 이동하면 검색어를 초기화한다.
- **주소·목록 유지**: 해시 뒤 `?q=...&page=2`로 검색·페이지 상태를 기록한다. 상세 열기→목록으로, 새로고침, 브라우저 뒤로/앞으로가기도 검색어·분류·페이지를 유지한다. 예: `archive.html?v=20261104r4#firestop/recognition?q=벽체&page=2`. 범위를 벗어난 페이지는 유효 범위로 보정한다.
- **인정서 이미지 120장**: 등록된 60개 PDF에서 물리적인 1·3페이지를 직접 렌더링했다. 가로 1600px, 페이지 전체 비율·내용을 유지한 무손실 WebP다. `assets/images/certificates/분류/인정번호-page-1.webp` 및 `-page-3.webp`. 원본 PDF·게시용 PDF·페이지 내용은 변경하지 않았다. 상세의 `인정서 · 1페이지 / 구조설명도 · 3페이지` 두 이미지는 PC에서 나란히, 모바일에서 세로로 보인다.
- **이미지 확대**: 이미지를 누르면 페이지 전체를 보는 확대창이 열린다. `원본 크기`로 작은 글씨·도면을 확대하고 스크롤할 수 있으며 `화면에 맞추기`로 복귀한다. 이전/다음·방향키·Escape·Tab 포커스 이동을 지원한다. 기존 PDF 새 창 열기·원래 한글 파일명 다운로드를 유지했다.
- **보존**: 내화채움구조 홍보자료는 계속 0건이다. 인정서 60건, 다른 분야 8건, 네 분류, PDF와 원본 파일을 보존했다. 홈페이지 제품·영상·3D 모델은 이번에 수정하지 않았다.
- **파일**: `assets/css/archive.css`, `assets/js/pages.js`, `archive.html`, `assets/data/archive.json`, 페이지 이미지 120장. 네 페이지의 자료실 이동 링크·자료실 자산/JSON·공유 pages.js 캐시 버전은 `20261104r4`다. 3D 모듈 버전은 이전 `20261104r3`를 유지한다.
- **검수**: `concepts/archive-compact-review/checks.json`, `preview-manifest.json`과 PC·모바일·확대 화면. 60개 상세와 120개 이미지 링크/HTTP 해시, 렌더링 픽셀과 저장 이미지 일치, 검색·여러 단어·인정번호 표기 차이·빈 결과·초기화, 6페이지의 60건 중복/누락 없음, 상세 복귀·새로고침·뒤로/앞으로, PDF 다운로드·확대창·모바일 터치를 확인했다. 320/390/680/820/1180/1440/1920px 가로 넘침 없음, 처리되지 않은 JS/로컬 HTTP 오류 없음. 참고 사이트는 화면 구성만 참조했고 로고·문구·자료는 복사하지 않았다.
- **최신 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/archive.html?v=20261104r4#firestop/recognition>. 기존 `company-site` 포트 8000 서버 사용. 꺼졌을 때만 기존 명령으로 재실행한다.
- **백업**: 수정 전 `.local-backups/doenc-pre-archive-search-20261104T010016Z/`. 수정 후 전체 로컬 백업은 `.local-backups/LATEST.json`. 백업은 Git 커밋·공개 배포와 별개다.

---

# 2026-11-04 — 내화채움구조 홍보자료 삭제·폴더별 인정서 60건 등록

**현재 최신 작업은 이 기록을 기준으로 한다.** 사용자가 내화채움구조 홍보자료를 모두 지우고 `자료` 폴더의 인정서를 기존 폴더 구분대로 게시해 달라고 요청했다. 이번 인정서 60개는 게시용 사본을 만들도록 승인된 자료다. **게시판과 PDF는 미리보기에 반영했으며 아직 Git 커밋·공개 배포하지 않았다.** 다른 분야의 원본 자료를 공개하도록 승인한 것은 아니다.

- **홍보자료 비우기**: 내화채움구조 홍보자료의 기존 제품소개·카탈로그 게시글 2건을 제거했다. 게시판은 새 자료를 넣을 수 있게 빈 상태로 유지한다. 원본 이미지·자료 파일은 보존했다. 제거된 게시물 데이터는 `concepts/certificate-upload-review/removed-promo-posts.json`에 보관했다.
- **인정서 분류**: `assets/자료/내화채움구조 인정서/`의 하위 폴더명 그대로 `금속배관 31건 / 비금속배관 19건 / 금속덕트 3건 / 다발배관 7건`을 만들었다. 전체 60건 보기와 분야별 목록을 지원하며 파일 앞 번호 1–60 순서로 표시한다. 다른 분야의 기존 게시글 8건은 변하지 않았다.
- **게시물·첨부**: 각 PDF마다 게시글 하나를 만들고 파일명 기준 제목·인정번호·폴더 분류·등록일·실제 크기·페이지 수를 넣었다. 게시판 등록일은 `2026-11-04`이며 인정서 발급일·유효기간을 뜻하지 않는다. 상세의 `PDF 열기`는 새 창, `내려받기`는 원래 한글 파일명으로 다운로드한다. 목록으로·브라우저 뒤로/앞으로·새로고침에서도 분류를 유지한다.
- **게시용 파일**: `assets/downloads/firestop-certificates/{metal-pipes,nonmetal-pipes,metal-ducts,bundled-pipes}/인정번호.pdf`. 60개·총 214,077,963 bytes·1,559쪽. 원본과 바이트·SHA-256이 같은 사본이며 압축·페이지 삭제·내용 편집을 하지 않았다. `assets/자료/`와 기타 기존 원본 제외 규칙은 유지한다. `.gitignore`에 이번 60개 게시용 사본에 대한 예외 승인 설명을 추가했다.
- **분류 주소**: `#firestop/recognition`, `#firestop/recognition/metal-pipes` 등. 상세는 분류 뒤에 `certificate-fs-...` ID가 붙는다. 기존 일반 게시판 주소는 계속 작동한다. 인정서 외 게시판에는 하위 분류가 나오지 않는다.
- **기존 자료 링크 복구**: 폴더 정리로 끊어진 3D 소개의 금속배관 FS-MP23-1103-3 / 비금속배관 FS-NP24-0617-5 / 금속덕트 FS-MP25-0224-06 링크를 이번 게시용 사본으로 연결했다. 3D 모델·치수·시공 단계는 수정하지 않았다. 해당 모듈과 자료실 이동 링크·CSS/JS/JSON 캐시는 `20261104r3`이다.
- **배포 준비**: `tools/prepare-pages.py`는 게시용 사본을 assets 파일로 포함하고 공개 패키지 메타데이터에 인정서 개수를 기록한다. 원본 자료 폴더와 카탈로그·PPT 등은 계속 제외한다. 이번 작업에서 커밋·push·배포 명령은 실행하지 않았다.
- **검수**: `concepts/certificate-upload-review/`의 `source-manifest.json`, `checks.json`, PC·모바일 화면. 60개 PDF를 열어 페이지 수·암호 없음·파일명과 표지 인정번호 일치를 확인했다. 실제 HTTP로 받은 60개 PDF 모두 원본 SHA-256과 일치한다. 네 분류의 PDF 새 창 열기·원래 파일명 다운로드, 60개 글 상세, 삭제 후 빈 홍보 게시판, 분류 유지·키보드 포커스, 다른 분야 자료 보존을 확인했다. 320/390/680/820/1180/1440/1920px 가로 넘침 없음. 처리되지 않은 JS 오류·로컬 HTTP 오류 없음.
- **최신 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/archive.html?v=20261104r3#firestop/recognition>. 포트 8000 서버는 기존 `company-site` 폴더를 서비스한다. 종료되었을 때만 기존 실행 명령으로 재시작한다.
- **백업**: 수정 직전 파일 `.local-backups/doenc-pre-certificate-upload-20261104T004752Z/`. 인정서 원본까지 포함하는 수정 후 전체 로컬 백업은 `.local-backups/LATEST.json` 참조. 백업은 Git 커밋·공개 배포와 별개다.

---

# 2026-11-04 — 분야별 자료실·11개 게시판 개편 (미리보기 반영)

**최신 작업 기준은 이 기록이다.** 아래 11월 3일 공개 배포본의 메인 제품·셔터 영상·3D 기술 소개를 유지하고 자료실만 개편했다. **이번 변경은 로컬 작업 파일과 미리보기에 반영했으며, 아직 Git 커밋·공개 배포하지 않았다.** 공개 주소는 기존 배포본이다.

- **분야별 화면**: 상단 자료실 메뉴에서 내화채움구조·내화구조·방화셔터·설계소프트웨어 중 하나를 선택하면 해당 분야 제목·게시판만 표시한다. 본문에서 네 분야를 한꺼번에 나열하던 탭은 제거했다. 다른 분야로는 기존 PC·모바일 상단 메뉴로 이동한다.
- **11개 게시판**: 내화채움구조·내화구조·방화셔터는 각각 `인정서 / 홍보자료 / 기타자료`, 설계소프트웨어는 `홍보자료 / 기타자료`만 제공한다. 실제 메뉴 이름은 `내화채움구조 인정서`처럼 분야명을 포함한다. 분야 진입 시 첫 게시판을 선택하며, 소프트웨어에는 인정서 메뉴가 없다.
- **목록·상세**: 번호·제목·첨부 종류·등록일·총 건수로 구성한 게시판이다. 제목을 누르면 상세 본문·사진 확대·영상 재생·첨부 상태를 볼 수 있고 `목록으로`로 돌아간다. 등록된 글이 없는 게시판도 표 머리글과 빈 목록 안내를 표시한다. 모바일에서는 제목·등록일 중심으로 간결하게 표시한다.
- **자료 보존·분류**: 기존 등록 자료 10건의 제목·본문·등록일·사진·영상·첨부 정보를 모두 보존했다. 내화채움구조의 제품소개·카탈로그 2건은 홍보자료, 내화구조 목업은 기타자료, 셔터 구동 영상은 홍보자료·기존 시공 자료 4건은 기타자료, DESkey 카탈로그는 홍보자료·사용설명서는 기타자료다. 기존 게시물 데이터에 인정서가 없어 세 인정서 게시판은 빈 목록이다. 원본 인정서 파일을 새로 공개하거나 임의의 게시물을 만들지 않았다. 기존 미연결 첨부는 계속 `파일 준비중`이다.
- **주소·조작**: 기존 `archive.html#firestop` 등의 링크를 유지하고 `#firestop/recognition`, `#firestop/promo`, `#firestop/other`처럼 세부 게시판 주소를 사용한다. 글 상세도 고유 주소가 있어 새로고침·브라우저 뒤로/앞으로가기를 지원한다. 방향키·Home/End로 탭 포커스 이동, Enter/Space로 선택, 사진 확대 내 Tab 이동 제한·Escape 닫기·포커스 복귀를 확인했다.
- **수정 파일**: `archive.html`, `assets/js/pages.js`, `assets/data/archive.json`, 새 `assets/css/archive.css`. 자료실 HTML 이동 링크·CSS/JS·JSON 캐시 버전 `20261104r2`. 고객지원 게시판·회사 인증서 확대 기능, 메인 HTML·제품·영상·3D 코드·원본 자료는 유지했다.
- **검수**: `concepts/archive-boards-review/checks.json` 및 PC·모바일 화면. 11개 게시판·10개 글의 상세/사진/영상·목록 복귀, 기존 페이지에서의 자료실 링크, 모바일 터치, 새로고침·브라우저 뒤로/앞으로가기, 잘못된 주소·자료 로드 실패 안내를 확인했다. 320/390/680/761/820/1180/1440/1920px에서 가로 넘침·탭 잘림 없으며 빈 게시판 표 너비도 확인했다. 처리되지 않은 JS 오류·로컬 HTTP 오류 없음. 외부 분석 스크립트는 검수에서 차단했다.
- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/archive.html?v=20261104r2#firestop/promo>. 포트 8000의 기존 `company-site` 서버를 사용한다. 꺼졌을 때만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다.
- **백업**: 편집 전 파일과 해시 `.local-backups/doenc-pre-archive-boards-20261104T003131Z/`. 수정 후 전체 로컬 백업은 `.local-backups/LATEST.json` 참조. 백업은 커밋·공개 배포와 별개다.

- **미리보기 갱신 보완**: 사용자가 이전 화면이 보인다고 하여 포트 8000의 HTML·JS 응답을 수정 파일과 대조했다. 서버는 수정본을 제공했으며 외부 포워딩 주소의 비로그인 요청은 GitHub 로그인으로 리다이렉트되어 사용자 화면의 직접 원인은 확정하지 않았다. 네 페이지의 자료실 이동 링크에 `?v=20261104r2`를 붙이고 자료실 CSS/JS/JSON 주소도 갱신했다. 새 주소에서 3개 게시판과 홍보자료 2건, 분야별 3/3/3/2개 메뉴·다른 페이지에서의 이동을 브라우저로 확인했다. 검수 `concepts/archive-boards-review/refresh-checks.json`, 화면 `latest-preview-desktop.png` / `latest-preview-mobile.png`. 이 후속 수정은 `.local-backups/doenc-archive-refresh-20261104T004444Z/`에 따로 보관하며 아래 기존 전체 백업 이후에 적용한다. 공개 배포는 여전히 미완료다.

---

# 2026-11-03 — 커밋·GitHub Pages 배포 완료

**다음 작업 재개 요청**: 사용자가 “홈페이지 작업 다시 하자”라고 하면 [공개 홈페이지](https://jay-source-2026.github.io/Jay-s-Repository/company-site/) 링크부터 보여주고, 이 기록과 실제 파일을 확인해 아래 완성본에서 이어간다. 편집용 미리보기도 확인하되 단순 재개 요청만으로 디자인을 변경하지 않는다. 이 지침은 다음 날과 이후 대화에도 적용한다.

**아래 제품 단독 보기 완성본을 기존 공개 주소에 커밋·배포했고 실제 공개 동작까지 확인했다.** 사용자가 현재 상태의 커밋·배포를 명시적으로 요청했다.

- **공개 주소**: <https://jay-source-2026.github.io/Jay-s-Repository/company-site/>. GitHub Pages는 `gh-pages` 브랜치의 루트를 서비스한다. `main`에는 소스·생성 이미지·검수 기록을 저장하고, 배포 브랜치에는 홈페이지 실행 파일을 반영한다.
- **게시 확인**: 홈페이지 소스 커밋 `18ba12d11107638cb54ce2456641407c176a40de`, 배포 커밋 `053bcc84776f27ef1264187118b40f9fa7f1efb2`. GitHub Pages 빌드가 2026-11-03 08:41:29 UTC에 `built`로 완료됐다. 공개 `release.json`의 소스 커밋과 핵심 6개 파일을 대조했고, 쿼리 없는 일반 주소의 메인 HTML도 배포본과 바이트 단위로 일치한다.
- **현재 기능**: 첫 화면 보드·자켓, 클릭 시 한 제품만 회전하여 중앙 표시, 축소한 실란트와 위로 올린 내화채움재, 네 제품 코드, 상시 메뉴, 고정 높이의 두 셔터 영상, 기존 2층 공장·지하 공동구 3D 소개다.
- **배포 패키지**: `python3 company-site/tools/prepare-pages.py --output /tmp/새로운-빈-경로`가 지정 커밋(기본 HEAD)의 공개 실행 파일만 준비한다. 배포본 `company-site/release.json`에 소스 커밋을 기록한다. 기존 `gh-pages` 루트의 다른 프로젝트 `index.html`은 유지한다.
- **원본 자료**: `.gitignore`의 공개 제외 규칙을 유지한다. PDF/PPT 원본과 전체 카탈로그는 업로드하지 않는다. 공개본에서는 관련 링크를 기존 문의 영역으로 연결하며, 하단 셔터 영상은 이미 공개된 동일 47.29초 웹용 영상으로 연결한다. 작업공간 미리보기의 원본 열람 링크와 자료 파일은 보존한다.
- **커밋 범위**: `company-site/`의 홈페이지 작업과 재개 지침 `AGENTS.md`. `company-promo/`, 다른 프로젝트·로컬 백업·원본 자료는 포함하지 않는다.
- **검수**: 제품·영상·3D 완성본의 검수는 `concepts/single-product-review/`와 아래 각 기록 참조. 공개용 패키지의 233개 내부 파일 참조, 원본 제외·문의 연결·전체 47.29초 영상과 모바일 표시를 추가 확인했다. 실제 공개 주소에서 첫 두 제품·클릭 후 단독 표시·와이어 영상의 높이 유지·3D 초기화를 확인했고 JS/HTTP 오류가 없다. `concepts/deployment-review/package-checks.json` 및 `live-checks.json`에 결과를 보관한다.
- **로컬 미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/>. 포트 8000 서버가 꺼진 경우만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 재실행한다.
- **전체 로컬 백업**: `.local-backups/doenc-homepage-20261103T084358Z.tar` (282개 파일, 해시 검증 완료). 더 최신 백업은 `.local-backups/LATEST.json`을 확인한다. 원본 자료 복구는 전체 백업을 사용한다. 로컬 백업은 Git 커밋·공개 배포 상태와 구분한다.

---

# 2026-11-03 — 제품 클릭 시 단독 보기·영상 높이 고정·제품 코드

**현재 홈페이지는 이 기록을 최우선 기준으로 한다.** 아래 다섯 제품 회전 보기의 이미지를 유지하고, 선택 방식과 사진·영상 배치를 정리했다.

- **첫 화면 / 선택 후**: 처음 접속하면 내화보드와 내화자켓을 기존 크기로 나란히 표시한다. 제품명을 클릭·터치하거나 키보드 Enter/Space로 선택하면 해당 제품 하나만 가운데 표시한다. 선택할 때 기존 회전 경로를 유지하며 다른 제품은 뒤로 사라진다. 메뉴에 마우스를 올리거나 방향키로 포커스만 옮겨서는 선택을 변경하지 않는다. 새로 접속하면 다시 처음의 두 제품으로 시작한다.
- **사진 조정**: 기존 다섯 투명 이미지 파일은 그대로다. 실란트는 높이 상한을 제품 공간의 88%로 낮추고, 단독 보기에서는 기존 12% 강조 확대를 적용하지 않아 이전 선택 상태보다 약 21% 작아졌다. 내화채움재는 사진 너비의 16%만큼 위로 올렸다(1440px 화면에서 약 58px).
- **영상 높이 고정**: 제품·일반 셔터·와이어 권취형 셔터에 같은 높이의 표시 공간을 사용한다. 와이어 영상 선택 시 화면이 세로로 늘어나 아래 메뉴와 페이지가 밀리던 원인을 제거했다. 실제 영상은 원래 비율을 유지하고 전체 화면·재생 조작도 유지한다. 원본 영상 파일은 수정하지 않았다.
- **메뉴 코드**: `내화보드(SFB-100F)`, `내화자켓(SFBA-200)`, `내화실리콘실란트(SFS-100)`, `세라믹섬유블랭킷(SFI-100)`. 내화채움재에는 코드를 붙이지 않았다. 제품명은 계속 항상 표시하며 좁은 화면에서는 한 열로 배치한다.
- **키보드·접근성**: 방향키·Home/End는 제품명 간 포커스를 옮기고 Enter/Space로 선택한다. Escape는 카테고리 제목으로 복귀한다. 단독 보기의 나머지 네 사진은 키보드·화면 낭독기에서 제외한다. 모션 축소 설정에서는 즉시 선택된다. 셔터에서 제품으로 돌아오면 영상을 정지한다.
- **수정 파일**: `index.html`, `assets/css/signature.css`, `assets/js/signature.js` (캐시 `20261103r7`). 기존 3D 모델·문구 정리·메뉴 크기는 유지한다.
- **검수**: `concepts/single-product-review/`의 첫 화면, 다섯 제품 단독 화면, PC·모바일 영상 화면과 `checks.json`. 320/390/761/820/1180/1440/1920px에서 세 장면의 높이·메뉴 위치가 같고 글자 잘림·가로 넘침이 없다. 초기 두 제품, 다섯 제품 단독 선택·중앙 정렬, 빠른 연속 클릭·키보드·터치·모션 축소와 두 영상 재생을 확인했다. JS 오류·로컬 HTTP 오류 없음. 이미지·영상·3D 파일 보존 확인은 같은 폴더 `preserved-files.json`.
- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/>. 기존 포트 8000 서버를 유지한다. 꺼진 경우만 저장소 루트에서 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다.
- **백업**: 수정 전 전체 `.local-backups/doenc-homepage-20261103T081135Z.tar`; 편집 전 파일 사본 `.local-backups/doenc-pre-single-product/`. 수정 후 전체 로컬 백업은 `.local-backups/LATEST.json` 참조. **Git 커밋·원격 업로드·공개 배포와 별개**다.

---

# 2026-11-03 — 다섯 제품 회전 보기·상시 제품 메뉴

**현재 홈페이지는 이 기록과 바로 아래 3D 배치 정리 기록이 기준이다.** 승인된 네이비 배경·제품 크기·두 제품 배열을 유지하면서 메인의 제품 선택 방식을 바꿨다.

- **제품 5개**: 내화보드, 내화자켓, 내화실리콘실란트, 세라믹섬유블랭킷, 내화채움재. 추가 세 제품은 실제 카탈로그 사진을 참조해 기존 제품 이미지와 같은 조명·질감의 투명 연출 이미지로 준비했다. 기존 보드·자켓 이미지와 실제 제품 사진은 수정하지 않았다.
- **내화채움재 식별**: 현재 자료의 다섯 번째 제품인 파란 포장 SFBA-120 내화밴드를 기준으로 적용했다. 사용자에게 같은 제품인지 선택형 질문을 보냈으며 다른 제품이라는 답변이 오면 해당 항목만 교체한다. 자료 원본·아래 실제 제품 목록의 공식 명칭은 내화밴드로 유지한다.
- **회전 보기**: 제품명에 마우스를 올리면 원형 경로·깊이·좌우 회전으로 해당 제품이 뒤에서 왼쪽 앞으로 들어온다. 멈추면 선택 제품과 다음 제품, 두 개만 크게 표시한다. 뒤쪽 세 제품은 보이지 않으며 키보드 포커스에서도 제외한다. 기본 화면은 기존 보드 왼쪽·자켓 오른쪽이다. 제품명에서 마우스를 떼면 확대만 풀리고 선택한 배치는 유지한다. 자동 회전은 없다.
- **메뉴 상시 표시**: 내화채움구조 아래 다섯 제품명, 방화셔터 아래 일반·와이어 권취형 두 제품명을 항상 표시한다. 카테고리 열기/닫기 동작과 화살표는 제거했다. 두 카테고리 위의 제품명·영상 설명 문구는 시각적으로 제거하고 화면 낭독기용 캡션·이미지 대체 텍스트만 유지했다. 카테고리를 위로 올리되 사진 크기는 그대로 유지한다.
- **조작**: 제품명은 마우스·키보드 포커스·클릭·터치로 선택한다. 방향키·Home/End·Escape를 지원하며 모션 축소 설정에서는 즉시 바뀐다. 빠르게 여러 메뉴를 가리키면 진행 중인 위치에서 마지막 선택으로 이어진다. 셔터 영상은 명시적으로 누른 뒤 로드·재생하며 제품으로 돌아오면 정지한다.
- **파일**: `index.html`, `assets/css/signature.css`, `assets/js/signature.js` (캐시 `20261103r6`). 추가 자산은 `assets/media/hero/doenc-{sealant,blanket,band}-isolated-v1.png/.webp`. 프롬프트는 같은 폴더 `carousel-products-prompts.json`, 출처와 해시는 `concepts/product-carousel-review/image-provenance.json`.
- **검수**: `concepts/product-carousel-review/`의 PC·모바일 기본/제품/영상/회전 중 화면과 `checks.json` 참조. 320/390/761/820/1180/1440/1920px에서 기존 두 사진 크기 차이 0.02px 미만, 카테고리 상향 30–67px, 메뉴 상시 표시·글자 잘림·가로 넘침 없음을 확인했다. 다섯 제품 선택·빠른 연속 선택·키보드·모션 축소·모바일 터치·두 영상 재생을 통과했고 JS 오류·로컬 HTTP 오류가 없다. 기존 3D 코드·메뉴 크기·위치는 유지했다.
- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/>. 기존 포트 8000 서버를 사용한다. 꺼져 있는 경우만 저장소 루트에서 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다.
- **백업**: 수정 전 전체 `.local-backups/doenc-homepage-20261103T073322Z.tar`; 편집 전 파일 사본 `.local-backups/doenc-pre-product-carousel/`. 수정 후 전체 로컬 백업은 `.local-backups/LATEST.json` 참조. **Git 커밋·원격 업로드·공개 배포와 별개**다.

---

# 2026-11-03 — 3D 기본 안내 삭제·메뉴 제목 확대·모델 상향

**현재 홈페이지는 이 기록과 바로 아래 제품 분리 기록을 함께 기준으로 한다.** 메인 제품·영상 구성은 유지하고 3D 기술 소개의 문구와 배치를 정리했다.

- **문구 삭제**: 전체 보기의 `2F`, `DOENC · FIRE PROTECTION`, `2층 반도체 공장과 지하 공동구`와 관련 기본 설명을 제거했다. `설치 위치부터 시공 과정까지. / 제품을 선택해 공간 속 기술을 살펴보세요.` 문단도 삭제했다. 전체 보기로 돌아와도 기본 안내가 다시 나타나지 않는다.
- **메뉴 제목**: 내화채움구조·방화셔터·내화구조를 PC 19px/650 굵기, 모바일 16px로 키웠다. 제품별 선택 버튼과 메뉴 구성은 유지했다.
- **모델 위치**: 3D 섹션 위 여백을 PC 64→32px, 모바일 40→24px로 줄이고 제목 아래 간격도 줄였다. 전체 보기에서는 모델 위의 기존 자막 예약 공간(PC 170px/모바일 187px)을 없애 모델을 위쪽에서 표시한다. 전체 보기 영역 자체도 PC 490–650px, 모바일 250–420px로 줄여 특히 좁은 화면의 메뉴와 모델 사이 빈 공간을 줄였다.
- **시공 안내 유지**: 시스템을 선택하면 해당 미리보기·시공 단계 설명을 표시한다. 자막 표시로 캔버스 높이가 바뀌어도 진행 중인 확대가 즉시 완료되지 않도록 카메라 크기 갱신을 보완했다. 2층 공장·지하 공동구 모델 및 기술 근거는 바꾸지 않았다.
- **수정 파일**: `index.html`, `assets/css/home.css`, `assets/css/signature.css`, `assets/js/explorer.js`, `assets/js/hero3d.js`. 수정된 CSS와 탐색기·모델 모듈의 캐시 버전은 `20261103r5`다.
- **검수 자료**: `concepts/explorer-layout-review/`의 PC·모바일 전체 보기/시공 화면과 `checks.json`. 기본 안내 삭제·전체 보기 복귀, 다섯 시스템 설명, 점진적 확대 후 시공 시작을 확인했다. 320/390/761/820/1180/1440/1920px에서 메뉴 크기·모델 상부 위치가 정상이며 가로 넘침과 처리되지 않은 JS 오류가 없다.
- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/#technology>. 기존 포트 8000 서버를 유지한다. 서버가 종료된 경우만 저장소 루트에서 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다.
- **백업**: 수정 전 전체 `.local-backups/doenc-homepage-20261103T071734Z.tar`; 편집 전 파일 사본 `.local-backups/doenc-pre-explorer-layout-cleanup/`. 수정 후 전체 로컬 백업은 `.local-backups/LATEST.json` 참조. **Git 커밋·원격 업로드·공개 배포와 별개**다.

---

# 2026-11-03 — 내화보드·내화자켓 개별 이미지와 비겹침 배치

**현재 메인은 이 기록이 기준이다.** 사용자가 두 제품의 겹침 때문에 확대 표현이 이상하다고 지적하여, 기존 네이비 분위기를 유지한 채 제품을 완전한 개별 이미지로 준비하고 나란히 배치했다.

- **제품 구성**: 내화보드는 왼쪽, 내화자켓은 오른쪽이다. 두 제품 사이에 여백을 두며, 보드의 네 모서리·관통구·분할선과 자켓의 열린 내부가 각각 온전히 보인다. 흰 카드 배경·테두리는 사용하지 않는다.
- **이미지**: 기존 연출 이미지와 실제 `board.webp`, `jacket.webp`를 참조해 내장 Imagegen으로 제품별 투명 이미지를 만들었다. 원본 PNG와 알파를 유지한 웹용 WebP를 함께 저장했다. 기존 겹친 연출 이미지와 실제 제품 사진은 그대로 보존했다. 화면에는 계속 `실제 제품 기반 연출 이미지`라고 표시한다.
- **확대 효과**: 메뉴 또는 제품에 마우스를 올리면 해당 제품만 약 12% 확대되고 위쪽으로 이동한다. 두 독립 이미지 사이의 기본 간격을 8%로 두어 선택 변경 중에도 서로 겹치지 않게 한다. 이전의 겹친 사진을 SVG로 잘라 움직이던 방식은 메인에서 제거했다.
- **조작**: 마우스를 떼면 원래 배치로 돌아온다. 제품 자체도 키보드로 선택할 수 있으며, 하위 메뉴 방향키·Escape·터치·모션 축소를 지원한다. 모바일 제품 장면은 두 제품 비율에 맞게 높이를 조정했다. 영상 장면의 크기는 유지한다.
- **유지한 구성**: `내화채움구조 / 방화셔터` 두 카테고리, 일반·와이어 권취형 영상, 메인 문구, 아래 2층 반도체 공장과 지하 공동구의 다섯 3D 시스템.
- **파일**: `index.html`, `assets/css/signature.css`, `assets/js/signature.js` (`20261103r4`). 새 자산은 `assets/media/hero/doenc-board-isolated-v1.png/.webp`, `doenc-jacket-isolated-v1.png/.webp`. 생성 프롬프트와 입력 참조는 같은 폴더 `separated-products-prompts.json`에 보관했다.
- **검수**: `concepts/separated-products-review/checks.json` 및 PC·모바일 기본/확대 화면 참조. 320/390/761/820/1180/1440/1920px의 기본 상태와 반복 확대 전환에서 겹침·잘림·가로 넘침 없음(측정한 최소 이미지 간격 14px 이상). 이미지 투명도, 메뉴·터치·키보드, 두 영상과 기존 기술 소개를 확인했다. JS 오류·로컬 자산 HTTP 오류·접근성 참조 누락 없음. 출처·해시는 같은 폴더 `image-provenance.json`에 있다.
- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/>. 기존 포트 8000 서버를 사용한다. 종료된 경우만 저장소 루트에서 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 다시 실행한다.
- **백업**: 수정 전 전체 `.local-backups/doenc-homepage-20261103T064714Z.tar`; 편집 파일 직전 사본 `.local-backups/doenc-pre-separated-products/`. 최신 전체 로컬 백업은 `.local-backups/LATEST.json` 참조. 원본과 미커밋 변경을 보존하며 **Git 커밋·원격 업로드·공개 배포와는 별개**다.

---

# 2026-11-03 — 기존 네이비 제품 이미지 복원·제품별 확대

**현재 메인은 이 기록이 기준이다.** 하얀 카드 배경이 보기 좋지 않다는 사용자 의견을 반영해, 이전 네이비 제품 연출 이미지로 복원했다. 아래의 흰 제품 카드 적용 기록보다 우선한다.

- **기본 화면**: 기존 `assets/media/hero/doenc-product-campaign-v1.webp`를 그대로 표시한다. 흰 카드·제품 코드·카드 테두리는 제거했다. 사진 파일을 새로 생성하거나 편집하지 않았다. 캡션은 `실제 제품 기반 연출 이미지`로 복원했다.
- **마우스 효과**: `내화보드 / 내화자켓` 하위 메뉴 또는 사진 속 해당 제품에 마우스를 올리면 그 제품 영역이 앞으로 확대된다. 기존 이미지의 픽셀을 SVG 윤곽으로 나누고 CSS로 확대하며, 가려진 제품 부분을 새로 생성하지 않는다. 제품 간 기존 겹침 관계를 유지한다.
- **복귀**: 마우스를 떼면 원본 이미지의 기본 구도로 돌아간다. 키보드 포커스·방향키로도 확대할 수 있고 Escape로 복귀한다. 터치에서는 제품 메뉴를 눌러 선택하고 영역 밖을 누르면 기본 구도로 돌아간다. 모션 축소 시 전환 애니메이션을 생략한다.
- **유지한 구성**: 메인의 `내화채움구조 / 방화셔터` 두 카테고리, 일반·와이어 권취형 셔터 선택, 확대된 영상 화면과 아래 2층 반도체 공장 3D 소개를 유지한다.
- **수정 파일**: `index.html`, `assets/css/signature.css`, `assets/js/signature.js`. CSS/JS 캐시 버전은 `20261103r3`이다. 원본 이미지·두 셔터 영상 파일은 그대로 보존했다.
- **검수 자료**: `concepts/original-product-motion-review/`의 PC·모바일 원본/확대 화면 및 `checks.json` 참조. 현재 이미지 출처·해시는 같은 폴더 `image-provenance.json`에 기록했다.
- **미리보기**: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/>. 서버는 포트 8000이며, 종료된 경우만 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 다시 실행한다. 작업 중 서버 세션 종료가 있어 재실행한 뒤 검수를 이어갔다.
- **백업**: 수정 전 전체 `.local-backups/doenc-homepage-20261103T062552Z.tar.gz`; 이번 편집 파일 사본 `.local-backups/doenc-pre-original-product-motion/`. 수정 후 전체 로컬 백업은 `.local-backups/LATEST.json` 참조. **로컬 백업이며 Git 커밋·공개 배포와 별개다.**

---

# 2026-11-03 — 메인 제품 카테고리·개별 제품 강조·두 셔터 영상 적용

현재 메인 화면은 이 기록이 기준이다. 아래 2층 공장과 3D 기술 소개를 유지하면서 메인 제품·영상 선택 영역을 정리했다.

## 현재 화면과 조작

- **메인 카테고리 2개**: `내화채움구조`, `방화셔터`. 기존 `대표 제품 / 셔터 작동 영상` 선택 버튼과 자동 전환을 대신한다. 선택한 화면은 사용자가 다른 메뉴를 선택할 때까지 유지된다.
- **내화채움구조**: 카테고리에 마우스를 올리면 `내화보드 / 내화자켓` 하위 메뉴가 나타난다. 각 메뉴에 마우스를 올리면 해당 실제 제품 사진이 확대되며 앞쪽으로 이동하고 다른 제품은 뒤로 물러난다. 하나로 합쳐진 연출 이미지 대신 기존 원본 제품 사진 두 개를 독립 배치했다. 이전 연출 이미지와 원본 파일도 보관한다.
- **방화셔터**: 카테고리에 마우스를 올리면 `일반 방화셔터 / 와이어 권취형 방화셔터`가 나타난다. 클릭하면 해당 실제 영상이 재생된다. 일반은 기존 메인 12초 영상, 와이어 권취형은 자료 폴더의 `권취형 셔터.mp4` 전체 약 140초 웹용 사본이다. 영상은 메뉴를 명시적으로 선택한 뒤에만 로드한다.
- **영상 크기**: 오른쪽 미디어 영역을 넓혔고, 세로 촬영된 권취형 영상은 더 높은 화면으로 원래 전체 구도를 유지한다. 재생·일시정지·탐색·전체화면 기본 조작을 제공한다. 자동 제품/영상 전환은 없다.
- **모바일·키보드**: 모바일은 카테고리 터치 후 하위 메뉴 터치로 선택한다. 키보드 포커스와 방향키로 탐색하고 Enter/Space로 영상을 재생한다. Escape 또는 영역 바깥 클릭으로 하위 메뉴를 닫는다. 모션 축소 시 이동 효과를 없애고, 화면 밖이나 비활성 탭에서는 영상을 정지한다.
- **아래 기술 소개**: 지상 2층 반도체 공장·지하 공동구와 다섯 3D 시스템, 단계별 시방, 기존 회사소개·자료실은 그대로 이어진다. 이번 두 카테고리는 메인 제품·영상 영역의 분류다.

## 파일·검수·미리보기

- 현재 메인: `index.html`, `assets/css/signature.css`, `assets/js/signature.js`. CSS/JS URL은 `20261103r2`로 갱신했다.
- 새 웹용 영상: `assets/media/hero/wire-shutter-operation.mp4` (720×1280, 140.033초), 포스터 `wire-shutter-poster.jpg`. 원본은 보존했으며 재생 속도·방향·전체 구도를 바꾸지 않았다. 음성을 제거하고 H.264로 압축했다. 영상의 작업자·장비를 제거한 합성본은 아니다.
- 검수: 320/390/761/820/1180/1440/1920px 가로 넘침·제품/메뉴 겹침 없음. 두 하위 메뉴, 제품별 전면 이동, 두 영상의 실제 재생·일시정지·화면 밖 정지, 자동 전환 없음, 키보드·터치·모션 축소, 영상 실패 후 복구, 기존 3D 선택을 확인했다. JS 구문·로컬 자산 경로·접근성 ID 참조 정상, 처리되지 않은 JS 오류·로컬 HTTP 오류 없음.
- 검수 화면·결과: `concepts/hero-categories-review/`, 상세 `checks.json`, 영상 출처 `media-provenance.json`.
- 미리보기: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/>. 기존 포트 8000 서버를 유지한다. 종료되었을 때만 저장소 루트에서 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 실행한다.
- 수정 전 전체 기준 백업: `.local-backups/doenc-homepage-20261103T044628Z.tar.gz`. 이번에 편집한 다섯 파일의 직전 사본은 `.local-backups/doenc-pre-hero-categories-files/`에 별도로 보관한다. 중단된 추가 백업은 `.partial`로 표시해 복원본으로 사용하지 않는다.
- 수정 후 전체 로컬 백업과 검증 결과는 `.local-backups/LATEST.json` 참조. 원본 자료·이전 미커밋 작업을 함께 보관하며 **Git 커밋·원격 업로드·공개 배포와는 별개**다.

---

# 2026-11-03 — 2층 반도체 공장 개편·상부 시방 안내·셔터 영상 검토

현재 홈페이지는 아래 수정본이 기준이다. 이전 4층 건물이나 11월 2일 디자인으로 되돌리지 않는다.

## 현재 화면과 이번 수정

- **메인 배경**: 제품 이미지의 실제 가장자리를 공통 네이비 `#071321`로 이어 붙였다. `object-fit: contain`의 빈 영역에 마스크가 적용되며 생기던 경계를 없애 PC·모바일에서 자연스럽게 연결한다. 기존 대표 이미지·문구·원본 제품 사진은 유지한다.
- **공장 외형**: `assets/자료/image.png`를 참고한 긴 **지상 2층 반도체 공장**이다. 은색 외장 패널·청색 유리 코너·수직 색상 패널·옥상 공조기를 배치하고, 앞면을 열어 설비가 보이도록 했다.
- **설비 연결**: 금속배관·비금속배관·금속덕트가 각각 **1층 벽 → 층간 슬래브 → 2층 벽**으로 연결된다. 슬래브에는 실제 모델 개구부를 뚫었다. 스크린셔터 한 조는 1층에, 기존 내화벽체와 케이블 선반·중앙 출입문은 지하 공동구에 유지한다.
- **확대와 시공**: 메뉴에 마우스를 올리면 약 2.4초 동안 전체 설비 경로를 확대한다. 클릭하면 약 1.8초 동안 1층 벽체 시공 부위로 이동한 뒤 시공을 시작한다. 가까운 시공 화면에서는 수직 설비와 2층 슬래브를 숨겨 부재 설치가 가려지지 않도록 한다. 전체 보기와 미리보기에서는 연결 경로 전체가 보인다.
- **시방 표시**: 3D 화면 위에 큰 단계 번호, 현재 단계/전체 단계 수, 작업명, 구체적인 시방 설명과 번호 줄·진행률을 표시한다. 기존 아래쪽 재생 안내를 대신하며, 상세 인정자료·제품 사진은 아래에서 계속 제공한다.
- **셔터 영상 검토**: 기존 영상은 사람이 계속 보이고 일부 하강한 상태에서 시작한다. 새 `권취형 셔터.mp4`는 작업자·고소작업대가 있는 상승 영상이다. 두 원본 모두 사람이 없는 최상단부터 바닥까지의 전체 하강 장면이 없어 **메인 실제 영상은 교체하지 않았다.** 완전한 장면은 새 촬영 또는 별도 영상 합성·복원이 필요하다. 오른쪽 스크린만 크롭하는 방법은 가능하지만 전체 구도·최상단 시작을 만족하지 못한다.
- **표현 근거**: 제공 인정서는 벽체 관통부용이다. 슬래브는 연결 경로를 보여주며 임의의 바닥 인정 상세·등급을 추가하지 않았다. 시스템별 시방과 공장 참고 근거, 영상 검토 결과는 `SYSTEM-SOURCES.md`에 기록했다.

## 파일·미리보기·저장

- 미리보기: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/>
- 현재 메인은 `company-site/index.html`이다. 미리보기 서버는 포트 8000을 사용한다. 먼저 `http://127.0.0.1:8000/`을 확인하고, 서버만 꺼져 있으면 저장소 루트에서 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 재실행한다. 실행 중인 서버를 중복 실행하거나 다른 서비스를 종료하지 않는다.
- 새 공장·슬래브·배관 경로 모듈: `assets/js/factory.js`. 기존 `hero3d.js`, `site-context.js`, `explorer.js`, `systems.js`, `assets/css/home.css`, `signature.css`, `index.html`과 연결한다.
- 검수 완료: 320/390/761/820/1180/1440/1920px 가로 넘침 없음, 다섯 시스템의 모든 시방 단계 동기화, 느린 확대와 확대 후 재생, 앞면 분할 시공, 전체 보기·키보드·터치·모션 축소·WebGL 대체 안내, 기존 실제 영상 재생·정지, JS 구문·내부 경로·접근성 참조를 확인했다. 브라우저/서버 세션이 중간에 종료된 검수는 새 세션에서 남은 항목을 완료했다.
- 검수 화면과 결과: `concepts/factory-review/`. 영상 검토 기록은 같은 폴더의 `video-review.json`이다.
- 수정 전 전체 복원본: `.local-backups/doenc-pre-factory-20261103T043014Z.tar.gz`.
- 수정 후 전체 로컬 백업은 저장소 루트 `.local-backups/LATEST.json`에 기록한다. 원본 자료와 기존 미커밋 변경을 포함하며, **Git 커밋·원격 업로드·공개 배포와는 별개**다.
- 이후 수정은 이 버전에서 이어간다. 메인 실제 셔터 영상의 사람 제거·전체 하강 교체는 새 소스 또는 별도 합성 작업이 필요하다는 검토 결과를 함께 안내한다.

---

# 2026-11-02 — 작업 종료 및 다음 작업 재개 기록

사용자가 오늘까지의 홈페이지 작업을 기준으로 다음 날 이어가기로 했다. **“현재까지 진행한 홈페이지 작업 확인해서 거기부터 다시 시작하자”**라고 하면 먼저 아래 내용을 현재 파일과 대조해 설명하고, 작동하는 홈페이지 미리보기 링크를 함께 제공한다. 자동 일정이나 추가 디자인 변경을 요청한 것은 아니다.

## 다시 시작할 때 알려드릴 현재 상태

- **첫 화면**: 짙은 네이비 배경, 흰색 DOENC 로고. 실제 내화자켓·내화보드 사진을 바탕으로 제품을 크게 연출한 대표 이미지를 적용했다. 화면에 `실제 제품 기반 연출 이미지`라고 표시하며, 일반 제품 소개에는 원본 사진을 유지한다.
- **메인 문구**: `우리는 기술을 만들고 / 기술은 안전을 만듭니다.`. 아래에 회사의 화재차단 기술 설명과 `화재차단 기술 보기`, `회사소개` 링크가 있다.
- **두 번째 장면**: 사용자가 제공한 실제 스크린셔터 하강 영상이다. 대표 제품 8초 / 셔터 동작 12초로 전환하며, 일시정지·직접 선택·모션 축소를 지원한다. 셔터 설치 과정이나 지하 공동구는 첫 화면에 넣지 않았다.
- **아래 기술 소개**: `디오이엔씨의 화재차단 기술` 제목 아래 3D 건물과 나무·잔디·지면, 땅속 공동구가 있다. 메뉴는 내화채움구조(금속배관·비금속배관·금속덕트), 방화셔터(스크린셔터), 내화구조(내화벽체)로 구성된다.
- **3D 조작·시공**: 메뉴에 마우스를 올리면 해당 부위를 확대하고 클릭하면 시공을 재생한다. 벽의 앞쪽 한 면 시공과 상·하 분할 내화보드 설치를 표현했다. 내화벽체는 제공 인정서와 공동구 기술자료를 참조했다.
- **검수·저장**: PC·태블릿·모바일의 320~1920px 7개 폭, 영상 전환과 조작, 모바일 메뉴, 기술 소개 연결을 확인했다. 제품 대표 이미지와 제작 프롬프트, 검수 화면, 전체 홈페이지 로컬 백업이 저장되어 있다. Git 커밋·원격 업로드·공개 배포와는 별개다.
- **별도 완료 자료**: 한 장짜리 회사 홍보자료는 `company-promo/디오이엔씨_한장_홍보자료.pdf`와 같은 이름의 PNG에 보관되어 있다.

## 홈페이지 링크 및 재실행

- 현재 미리보기: <https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/>
- 작업 폴더: `/workspaces/Jay-s-Repository/company-site`. 최신 메인은 `index.html`이며, `concepts/`의 예전 시안이 아니다.
- 먼저 로컬 `http://127.0.0.1:8000/` 응답과 현재 메인 콘텐츠를 확인한다. 서버가 이미 실행 중이면 그대로 사용한다.
- 서버만 종료되었으면 저장소 루트에서 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`로 재실행한다. Codespace가 바뀌면 현재 포트 전달 주소를 확인해 링크를 갱신한다. 작업공간 자체가 꺼져 접근할 수 없는 경우에는 확인한 것처럼 말하지 않고 Codespace 재시작이 필요함을 안내한다.
- 재개 시에는 현재 상태 요약과 링크부터 제공하고, 이 버전에서 사용자의 다음 수정 사항을 반영한다. 이전 밝은 첫 화면이나 3D가 맨 위였던 버전으로 되돌리지 않는다.

## 파일과 백업

- 현재 메인: `index.html`, `assets/css/signature.css`, `assets/js/signature.js`.
- 대표 이미지: `assets/media/hero/doenc-product-campaign-v1.webp` 및 PNG 원본, `product-campaign-prompt.json`.
- 기술 모델: `assets/js/explorer.js`, `hero3d.js`, `systems.js`, `site-context.js`. 기술 근거는 `SYSTEM-SOURCES.md`.
- 최종 검수: `concepts/hero-signature/applied/product-campaign/`.
- 검증 완료된 전체 홈페이지 백업: 저장소 루트 `.local-backups/doenc-homepage-20261102T080935Z.tar.gz` (183개 파일). 현재 백업 안내는 `.local-backups/LATEST.json`을 확인한다. 원본 자료도 로컬 백업에 포함되어 있으며 원본 비공개 보관 규칙은 유지한다.
- 재개 안내는 저장소 루트 `AGENTS.md`에서도 이 기록으로 연결한다.

---

# 2026-11-02 — 제품을 브랜드 대표 이미지로 연출

현재 메인 화면 기준. 실제 제품을 브랜드의 대표 이미지처럼 연출해 달라는 후속 요청을 반영했다. 아래 밝은 사진 중심 첫 화면 기록보다 우선한다.

- 첫 화면을 짙은 네이비와 흰색 로고로 통일하고, 내화자켓을 크게 배치한 대표 이미지가 화면을 넓게 채우도록 했다. 뒤쪽 내화보드의 중앙 관통구와 두 장의 분할선을 보여준다. 기존 A 문구와 두 개의 링크는 같은 위치에 유지된다.
- `assets/images/products/jacket.webp`, `board.webp`를 참조해 내장 `image_gen`으로 배경·조명·배치를 연출했다. 실제 촬영 원본 또는 시공 사진으로 표시하지 않고 `실제 제품 기반 연출 이미지` 캡션과 대체 텍스트를 제공한다. 아래 제품 소개에는 기존 원본 사진을 유지한다.
- 원본 결과 `assets/media/hero/doenc-product-campaign-v1.png`와 웹용 `doenc-product-campaign-v1.webp`를 함께 저장했다. 둘 다 1672 × 941이며 WebP는 83,996 bytes다. 최종 프롬프트와 입력 경로는 같은 폴더의 `product-campaign-prompt.json`에 보관한다.
- 모바일에서는 문구 아래 제품 이미지를 배치하며, 태블릿은 문구가 흰 보드와 겹치지 않게 이미지 위치와 설명 폭을 조정했다. 원형 자켓과 보드의 형태를 찌그러뜨리지 않고 화면 비율에 맞춘다.
- 기존 제품 8초 / 실제 셔터 동작 12초 전환, 명시적 재생·일시정지와 모션 축소 설정을 유지한다. 지하 공동구와 설치 장면은 아래 3D 기술 소개 영역에 유지한다.
- 검수: 320/390/761/820/1180/1440/1920px에서 가로 넘침 없이 표시되며, 실제 영상 재생·일시정지, 자동 전환 한 주기, hover 정지·복귀, 키보드 선택, 모션 축소, 모바일 메뉴와 기술 보기 링크를 확인했다. 로컬 자산 오류·처리되지 않은 JS 오류가 없고, JS 구문·중복 ID·페이지 앵커·접근성 참조 검사를 통과했다.
- 변경 전 복원본: `.local-backups/doenc-pre-product-campaign-20261102T075411Z.tar.gz`. 최종 미리보기와 검수 결과는 `concepts/hero-signature/applied/product-campaign/`, 전체 로컬 백업은 `.local-backups/LATEST.json` 참조.

---

# 2026-11-02 — 대표 제품 사진·셔터 작동 영상 메인 적용

현재 메인 화면 기준. 사용자가 선택한 A 문구와 B의 실제 제품 사진 구성을 적용했으며, 아래의 3D 중심 첫 화면 기록보다 우선한다.

- `#home`: 밝은 회백색과 회사 블루, 고정 문구 `우리는 기술을 만들고 / 기술은 안전을 만듭니다.`. 왼쪽 문구와 링크는 유지하고 오른쪽 사진·영상만 전환한다.
- 첫 장면은 실제 내화보드·내화자켓 제품 사진, 두 번째 장면은 사용자가 올린 셔터 영상에서 발췌한 실제 하강 동작이다. 지하 공동구와 내화벽체 사진은 첫 화면에 넣지 않았다.
- 제품 8초 / 작동 영상 12초, 부드러운 전환. 두 개의 이름 있는 선택 버튼, 재생·일시정지, 마우스 올리기 및 키보드 탐색 시 일시정지, 화면 밖·비활성 탭 정지, 모션 축소·데이터 절약 설정을 지원한다. 영상 자동 재생이 거부되면 직접 재생 버튼을 제공한다.
- 새 `assets/css/signature.css`, `assets/js/signature.js`. 글꼴은 로컬 Pretendard Variable과 라이선스를 `assets/fonts/`에 보관한다.
- 메인 영상 `assets/media/hero/shutter-operation.mp4`: 원본 `assets/자료/셔터 영상.mp4`의 24–36초, 원래 속도·구도·848×480 유지, 소리 제거, H.264, 947,993 bytes. 같은 시작 시점의 프레임을 포스터로 추출했다. 전체 47초 영상은 아래 기존 셔터 영역에 남기되 클릭 전에는 다운로드하지 않는다.
- `#technology`: 바로 다음 섹션으로 기존 3D 건물·지하 공동구·3개 카테고리·5개 제품 메뉴를 이동했다. `디오이엔씨의 화재차단 기술` 제목은 모델과 메뉴 위에 배치했다. 관통부 확대, 한쪽 면 시공, 상하 분할 보드 애니메이션을 유지한다.
- 첫 사진 화면에 Three.js를 선로딩하지 않고, 3D 영역에 접근할 때 동적으로 불러온다. 내부 기술 보기 링크와 셔터 시스템 링크도 새 위치를 가리킨다.
- 검수: PC 자동 전환·영상 재생·정지·재개·hover 정지, 320/390/820px 가로 넘침 없음·모션 축소·명시적 영상 재생·모바일 메뉴를 확인했다. 아래 3D hover 확대·click 시공·뒷면 미표시와 공동구 유지, JS 구문·중복 ID·로컬 링크·접근성 참조·로컬 자산 HTTP 정상도 확인했다.
- 변경 전 복원본은 `.local-backups/doenc-pre-signature-20261102T070712Z.tar.gz`. 적용 화면과 검수 기록은 `concepts/hero-signature/applied/`, 전체 작업 복원본은 `.local-backups/LATEST.json` 참조. 기존 3안 제안은 `concepts/hero-signature/index.html`에 보관한다.
- 로컬 미리보기는 포트 8000이며, 메인 변경은 `company-site/index.html`에 반영되어 있다.

---

# 2026-11-02 — 지상·지하 구성, 내화벽체 및 시공 조작 개편

현재 작업 기준. 사용자의 후속 요청 7개를 반영했으며 아래 과거 상단 간결화 기록보다 우선한다.

- 상단 문구를 `우리는 기술을 만들고 / 기술은 안전을 만듭니다.`로 복원하고 메뉴 위에 `디오이엔씨의 화재차단 기술`을 배치했다.
- 메뉴: 내화채움구조(금속배관·비금속배관·금속덕트), 방화셔터(스크린셔터), 내화구조(내화벽체). 총 다섯 제품군이다. 모바일은 세 카테고리를 두 줄로 배치한다.
- 지면·잔디·나무·포장과 흙 단면을 추가하고, 그 아래 실제 시공 사진을 참고한 콘크리트 공동구·케이블 선반·중앙 출입문을 구성했다. 지상 4층과 지하 공동구는 한 장면에 표시한다.
- 새 `site-context.js`가 조경·공동구·내화벽체를 구성한다. 내화벽체는 FR-WS26-0102-1 / DO-FW09SB-1H 인정서의 SFB-100E, 런너·스터드·보강대, 위쪽 코너부터 보드를 붙이는 순서를 반영했다. 출처와 표현 범위는 `SYSTEM-SOURCES.md` 참조.
- 마우스를 올리면 완성 상태 확대만 하고, 클릭하면 시공을 시작한다. 메뉴를 벗어나면 직전 선택·재생 시점으로 돌아간다. 방향키는 미리보기 이동, Enter/Space는 재생, Escape는 미리보기 해제다. 터치는 한 번 눌러 시공을 시작한다.
- 시공 중 벽은 불투명하고 앞면 부재만 나타난다. 완료·전체 보기에는 양면 구성으로 복귀한다. 금속배관의 위·아래 반원형 보드는 서로 다른 시간과 방향으로 설치되며, 덕트 보드도 위·아래·옆 부재가 각각 들어온다.
- 내화벽체 상세에 새 인정서와 공동구 PPTX, 원본에서 추출한 실제 사진·도면을 연결했다. 자료 원본은 기존 비공개 보관 규칙에 따라 Git에서 제외한다.
- 검수: 다섯 시스템과 메뉴 계층, hover 시 재생 없음·click 시 재생·이전 시점 복귀, 방향키 미리보기·Enter 재생, 320/390/768/1024/1440/1920px 가로 넘침을 확인했다. 터치 전용 브라우저에서 내화벽체 재생·전체 보기·모바일 메뉴·WebGL 오류 대체 설명을 확인했다. 새 자료 링크 HTTP 200, JS 구문·중복 ID·접근성 참조·로컬 자산 경로 정상.
- 3D 상태 검수: 기존 금속배관 보드 4장·덕트 보드 20장 유지, 내화벽체 보드 62장(한 면 31장), 스터드 22개. 금속배관 상부 보드 이동 중 하부 보드 미설치, 이어서 하부 보드 이동, 시공 중 뒷면 미표시와 벽 불투명 상태를 확인했다.
- 최신 검수 이미지는 `concepts/model-studies/previews/underground-*.png`이며, 이전 `architecture-*`는 지하 공동구 추가 전 상태다.
- 현재 수정본의 코드·새 인정서·공동구 원본 자료·검수 이미지까지 포함한 전체 로컬 백업은 `.local-backups/LATEST.json`에서 찾을 수 있다. Git 커밋과 별도로 작업 파일 상태를 보관하며, 아카이브와 파일별 SHA-256을 검증한다.
- 로컬 미리보기는 기존 포트 8000을 사용한다.

---

# 2026-11-02 — 상단 간결화 및 건물 외관 개선

사용자의 후속 요청을 반영한 현재 메인 화면이다. B의 네이비 배경과 C의 세로 메뉴를 유지한다.

- 제목을 `디오이엔씨의 화재차단 기술`로 교체하고 상단 영문·보조 설명을 정리했다.
- `내화채움구조 종류별 시스템`과 영문 메뉴 제목을 삭제하고 네 개의 시스템 선택 버튼만 남겼다. 메뉴 그룹에는 보조기기용 이름을 유지한다.
- 상단 여백을 줄이고 3D 뷰어의 폭·높이를 확대했다. 전체 건물의 경계와 화면 비율로 카메라 거리를 계산해 작은 화면에서도 전체가 들어오도록 한다.
- 뷰어의 캡션·하단 표기, 건물 DOENC 간판, 층별 벽면 표기와 제품 인쇄 문구를 제거했다. 선택 시스템의 설명과 도면 링크는 뷰어 아래에서 제공한다.
- 콘크리트 기둥·보, 외장 패널과 이음새, 창틀·유리·창턱, 타일 바닥, 매입 조명, 옥상 난간·금속 마감·환기 설비를 추가했다. 광원과 접지 그림자를 조정했다.
- 건물 외관은 설명용 건축 모델이며 실제 현장 복제가 아니다. 시스템 규격·부재 수·시공 순서는 유지했다.
- 검수: PC에서 네 시스템의 선택·재생·완료 상태, 전체 보기, 방향키 선택을 확인했다. 320/390/768/1024/1440/1920px 가로 넘침, 모션 축소, 모바일 메뉴, WebGL 오류 시 제품 사진·설명 대체 동작을 확인했다. JS 구문·중복 ID·접근성 참조·로컬 파일 경로 이상 없음. 검수 중 처리되지 않은 JS 오류와 로컬 HTTP 오류 없음.
- 최종 화면은 `concepts/model-studies/previews/architecture-desktop.png`, `architecture-mobile.png`, `architecture-mobile-320.png`, `architecture-shutter-mobile.png`에 저장했다. 이전 `combined-*`·`refined-*` 이미지는 과거 상태다.
- 수정 파일은 기존 `company-site`에 저장되며 포트 8000의 미리보기에 반영된다.

---

# 2026-11-02 — B의 색감 + C의 구성 적용

사용자가 디자인 시안 B의 딥 네이비 색상과 C의 건축 갤러리 구성을 선택했다. 현재 메인 홈페이지는 이 조합을 기준으로 한다.

- 상단 큰 문구, 왼쪽 세로형 층 선택, 오른쪽 4층 건물 모형으로 재배치했다. 모바일에서는 층 선택을 모형 위 가로 메뉴로 제공한다.
- 배경 `#101c2a`, 밝은 청색 강조, 흰색 로고와 절제된 선을 사용한다. 건물의 건축 마감·조명은 B, 전체 보기 카메라는 C를 반영했다.
- 제품·셔터 영상·사업영역·인정자료·문의·푸터까지 네이비 톤으로 연결했다. 실제 제품 사진과 도면에는 밝은 바탕을 사용한다.
- 층 선택 시 모형이 이미 보이면 스크롤 위치를 유지한다. 모바일과 아래쪽 바로가기에서는 선택 메뉴/모형을 보이게 이동하며, 키보드 위·아래 방향키도 지원한다.
- 4개 시스템 선택·재생·전체 보기, 인정구조 부재 수, PC·모바일 메뉴, 모션 축소, WebGL 미지원 대체 안내를 확인했다. 320/390/768/1024/1440/1920px 폭에서 가로 넘침을 점검했다.
- 원본 PDF 5개와 셔터 영상 경로의 HTTP 200, 문의 분야별 수신 사업부 표시, JS 구문·중복 ID·페이지 내부 링크를 확인했다. 실제 문의 발송은 하지 않았다.
- PC 첫 화면·모바일·제품·문의 구간 검수 이미지는 `concepts/model-studies/previews/combined-*.png`에 저장했다. A/B/C 비교 시안은 `concepts/model-studies/comparison.html`에 남아 있다.
- 수정본은 작업공간의 메인 파일에 적용되어 포트 8000에서 확인할 수 있다. 이번 작업은 원격 업로드나 GitHub Pages 공개 배포를 포함하지 않는다.

---

# 2026-10-23 — 작업 종료 및 다음 작업 재개

사용자가 내일 추가 수정하기 위해 현재 작업을 저장해 달라고 요청했다. 현재 개편본이 다음 작업의 기준이며, 아래 과거 디자인으로 되돌리지 않는다.

- 완료 상태: 4층 건물과 층별 확대·시공 애니메이션, 회사 블루와 로고, 실제 자재 사진, 셔터 원본 영상, 도면·시방서 연결. PC·모바일 검수 결과는 `SYSTEM-SOURCES.md` 참조.
- 다음 작업: 사용자의 추가 수정 요청을 받아 현재 버전에서 이어서 진행. 셔터 별도 인정서·시방서는 아직 확인되지 않았으며 현재 셔터는 제공 영상 기준이다.
- 실행: 저장소 루트에서 `python3 -m http.server 8000 --bind 0.0.0.0 --directory company-site`. 별도 빌드가 필요하지 않다. 미리보기 서버 종료와 작업 파일 저장은 별개다.
- 코드·추출 제품 이미지·작업 기록은 로컬 Git 커밋으로 저장한다. 원본 자료 비공개 보관 규칙에 따라 `assets/자료/`와 전체 내용이 담긴 `assets/docs/*.pdf`는 Git에서 제외한다.
- 원본 자료와 웹 열람용 PDF까지 포함한 전체 홈페이지 사본은 저장소 루트의 `.local-backups/`에 보관한다. 각 백업의 SHA-256 및 파일 목록으로 무결성을 확인할 수 있다.
- Git만 새로 복제하면 제외된 자료가 없으므로, 이 작업공간의 원본 폴더 또는 전체 백업에서 복원해야 PDF·영상 링크까지 사용할 수 있다. 원격 업로드나 공개 배포는 이번 저장 작업에 포함하지 않는다.
- 이전에 요청받은 루트 `index.html`의 강아지·고양이상 테스트 삭제도 유지한다.

---

# 2026-10-23 — 제공 인정자료 기반 4층 건물 개편

메인 화면을 회사 시그니처 블루 `#2D5682`와 실제 로고 중심으로 재구성했다. 아래 기존 작업 기록보다 이 내용이 우선한다.

- 넓어진 부분 뷰어에 4층 건물을 배치: 1F 금속배관 / 2F 비금속배관 / 3F 금속덕트 / 4F 스크린셔터.
- 층별 선택 시 확대하고 인정서 시방서에 따른 부재 설치 및 작동 원리를 재생한다.
- 카탈로그 원본 제품 사진, 인정도면 미리보기와 원문 링크, 셔터 원본 구동 영상을 홈페이지에 배치했다.
- `assets/js/systems.js`에서 시스템별 명칭·시공 단계·출처를 관리한다. 모델과 UI가 동일 데이터를 사용한다.
- 자료별 페이지, 규격, 표현 범위, 셔터 인정서 미확인 사항은 [SYSTEM-SOURCES.md](SYSTEM-SOURCES.md)에 기록했다.
- 헤더·푸터·공통 색상을 회사소개 / 자료실 / 고객지원에도 적용했다.

---

# 2026-10-23 — 설비 선택형 홈페이지 개편

현재 메인 화면은 전체 화면 자동 영상에서 **소개 문구 + 부분 3D 설비 뷰어**로 변경했다.
이 문서 아래의 이전 히어로·포스터 지침은 과거 작업 기록이다.

- 사람과 건물 전체를 순회하는 영상은 제거했다.
- 뷰어 아래에서 금속배관 / 비금속배관 / 덕트 / 스크린셔터를 선택하면 해당 모형으로 확대하여 한 번 재생한다.
- 금속배관·덕트: 내화채움재의 시공과 외곽 관통부 차단. 덕트 내부 방화댐퍼 동작과 구분한다.
- 비금속배관: 배관 연화와 팽창성 내화재의 개구부 폐쇄를 표현한다.
- 스크린셔터: 감지 후 가이드레일을 따라 스크린이 하강한다.
- 전체 보기 / 다시 재생 / 키보드 방향키 / 모션 축소 / WebGL 미지원 설명 대체를 제공한다.
- 실제 인정 사양이나 시험 결과를 재현하는 시뮬레이션이 아닌 작동 원리 개념도다.

주요 파일: `index.html`, `assets/css/home.css`, `assets/js/explorer.js`, `assets/js/hero3d.js`.
3D는 저장소의 Three.js를 사용하며 별도 빌드 과정이 없다. `company-site`에서 `python3 -m http.server 8000`으로 확인한다.
`tools/make-posters.mjs`는 새 뷰어의 검수 이미지 생성기로 변경했다. 기존 `hero-poster-*.jpg`는 메인 화면에서 사용하지 않는다.

---

# DOENC 회사 홈페이지 계획

## 목표
디자인 · 구성 · 내용 전면 개편 → GitHub Pages 배포

## 현황
- 1차 배포 완료: https://jay-source-2026.github.io/Jay-s-Repository/company-site/
- **2차 전면 리디자인 진행 중** (2026-07-21) — 1차 디자인이 촌스럽다는 피드백

---

# 2차 리디자인 (참고: www.kchglobal.com)

## 참고 사이트에서 가져올 디자인 언어
| 요소 | KCH | 1차 DOENC(폐기) |
|---|---|---|
| 베이스 | 거의 검정 모노톤 `#101013` | 네이비 + 파랑 그라데이션 |
| 포인트 컬러 | 하늘색 1종만 절제 사용 | 파랑을 넓은 면적에 남용 |
| 버튼 | `VIEW MORE +` 텍스트 링크 | 둥근 알약 + 그림자 |
| 카드 | 각진 모서리, 테두리·그림자 없음 | radius 14px + 박스 그림자 |
| 아이콘 | 없음 / 라인 그래픽 | 이모지 🛡️🔧🌱 |
| 섹션 헤더 | 좌측 작은 라벨 + 우측 큰 제목 (2단) | 중앙 정렬 |
| 그리드 | 스태거드(어긋난) 배치 | 균일한 3열 |
| 폰트 | Pretendard | 시스템 폰트 |
| 그래픽 | 대형 아웃라인 텍스트 | 없음 |

## 새 정보구조 (IA)
1. **HERO** — 풀블리드 다크, 대형 헤드라인, `VIEW MORE +`
2. **BUSINESS 사업영역** — 스태거드 4카드 (내화채움구조/내화구조/셔터/설계SW), SVG 라인아트
3. **성과 지표 밴드** — 특허·인정·국산화·ONE-STOP 숫자형 배치
4. **제품 상세** — 내화채움구조 / 셔터 풀블리드 교차 배치
5. **TECHNOLOGY** — ONE-STOP 4단계 편집형 넘버링
6. **ABOUT 회사소개** — 스테이트먼트 + 회사정보 테이블
7. **아웃라인 마퀴** — `FIRE SAFETY SOLUTION · DOENC`
8. **CONTACT** — 사업부별 메일 라우팅 + 전화
9. **FOOTER** — 미니멀

→ 1차(7섹션 균질 나열)에서 편집 리듬이 있는 9블록으로 재구성

## 디자인 토큰
```
--bg        #101013   거의 검정
--surface   #17171b   섹션 대비
--surface-2 #1e1e23   카드
--line      rgba(255,255,255,.12)
--text      #f2f2f4
--muted     #9a9aa2
--accent    #69b6fa   포인트 (라벨·번호·호버에만)
--paper     #f4f4f6   라이트 섹션 (리듬용)
폰트        Pretendard Variable (jsDelivr CDN) + 시스템 폴백
radius      0 (각진 모서리)
그림자      없음
```

## 유지할 기능 (1차에서 검증 완료)
- 사업부별 mailto 라우팅 (내화채움구조 firestop@ / 셔터 firescreen@)
- 전화 안내 병행 + `tel:` 링크
- GA / Clarity 태그, canonical · OG · Organization JSON-LD
- 접근성: 스킵 링크, aria 상태 관리, prefers-reduced-motion, noscript 폴백
- 한글 줄바꿈 `word-break: keep-all`

---

## 사업부별 문의 라우팅
`assets/js/main.js` 상단 `TEAM_EMAIL`에서 관리.

| 문의 분야 | 수신 사업부 | 주소 |
|---|---|---|
| 내화채움구조 | 내화채움구조 사업부 | firestop@doenc.com |
| 내화구조 | 내화채움구조 사업부 | firestop@doenc.com |
| 셔터 (방화·스크린) | 셔터 사업부 | firescreen@doenc.com |
| 설계소프트웨어 | 내화채움구조 사업부 | firestop@doenc.com |
| 기타 문의 | 내화채움구조 사업부 (기본값) | firestop@doenc.com |

## 회사 정보
- 제품 4종: 내화채움구조 / 내화구조 / 셔터 / 설계소프트웨어
  (기존 사이트의 제연덕트는 현재 미취급 → 제외)
- 슬로건: creative doenc · 기술력을 바탕으로 고객과 함께하는 (주)디오이엔씨
- 핵심 강점: 자체기술 국산화 ONE-STOP SYSTEM (자재생산·설계·시공), 특허 다수
- 사업 범위: 건축물 **및 지하구**의 화재차단 장치 제조·시공
- 사업자번호 111-81-32572 / 경기 화성시 정남면 안념길 121-12 (내리)
- TEL 02-925-2992 / FAX 02-929-5927

---

# 3차 보정 (2026-07-21) — 여백 · 미디어 슬롯

## 1. 좌우 여백 축소
참고 사이트 실측: `.in { width: 184em }` ≈ **1840px**, 헤더는 `padding: 0 max(20px,3vw)` 풀블리드.
→ `--wrap` 1280px → **1840px**, `--pad` 40px → `clamp(24px, 2.6vw, 64px)`,
  헤더·히어로는 `--pad-edge`로 화면 전체 폭 사용.
→ 1920px 화면 기준 좌우 여백 320px → **90px**.
넓은 화면에서 늘어지지 않도록 본문에 가독폭 상한 지정
(`.ct-form` 720px, `.ct-side` 620px, `.info` 660px, `.detail-lead` 40em, `.about-lead` 30em,
 `.ct-grid` 1440px, `.about-grid` 1500px)

## 2. 사진 · 영상 자리
참고 사이트는 히어로가 `<video autoplay muted loop>` 풀스크린(`mtp_video.mp4`),
사업영역은 `bis_sect_slide1~4.jpg` 실사진. 우리는 그 자리가 비어 보였던 것이 문제.

**기존 doenc.com 확인 결과 쓸 수 있는 현장 사진 없음**
(280×320px 흰 배경 제품 렌더링 + AutoCAD 스크린샷뿐 → 흑백 편집형에 부적합)

→ 사진이 올 때까지 그 자리를 **대형 관통부 단면 기술 도면**으로 채움
   (히어로 1600×900 풀블리드 + 벽체 해칭 + 관통부 3개 + 실링 펄스 + 스윕 애니메이션,
    사업영역 카드 4장은 slice 방식 풀프레임 도면 + 대형 고스트 넘버)

### 사진/영상 교체 방법 (파일만 넣고 한 줄 추가)
| 위치 | 넣는 곳 | 넣을 태그 |
|---|---|---|
| 히어로 | `.hero-media` 안 `.hero-art` **앞** | `<video autoplay muted loop playsinline poster="...">` 또는 `<img>` |
| 사업영역 카드 | `.biz-media` 안 `<svg>` **앞** | `<img src="assets/images/biz-*.jpg" alt="">` |
| 제품 상세 | `.detail-visual` 안 `<svg>` **앞** | `<img src="assets/images/firestop.jpg" alt="">` |

CSS 형제 선택자(`> img ~ svg { display:none }`)로 **도면이 자동으로 감춰짐**.
사진은 `grayscale(1)` 필터가 걸려 컬러 사진을 넣어도 톤이 유지됨.
권장 규격: 히어로 1920×1080 이상(영상은 mp4, 10초 내외, 음성 없음),
카드 800×1000(4:5), 상세 1200×1200.

---

# 4차 (2026-07-22) — 메인 문구 · 히어로 사진 · 작동 원리 애니메이션

## 메인 문구
히어로 h1 = **"우리는 기술을 만들고 기술은 미래를 만듭니다"** (사용자 확정)
회사소개 섹션 제목이 같은 문장이라 "기술을 직접 만드는 회사입니다"로 변경 (중복 제거)

## 히어로 배경 사진
Wikimedia Commons **CC0**(퍼블릭 도메인 기증 — 출처 표기 의무 없음) 3안을
1920×1080 흑백 JPEG로 변환해 `assets/images/`에 보관.

| 파일 | 내용 | 상태 |
|---|---|---|
| `hero-city.jpg` | 올려다본 빌딩숲 (Toronto 금융가) | **현재 적용** |
| `hero-tower.jpg` | 단일 초고층 상승감 | 대기 |
| `hero-forest.jpg` | 안개 낀 침엽수림 | 대기 |

교체는 `.hero-media > img`의 src 한 줄. img를 지우면 도면(`.hero-art`)으로 복귀.
※ 스톡 사진은 임시. 실제 시공 현장 사진/영상 확보가 최선.

## 작동 원리 애니메이션 (경쟁사 magachem.com 참고 요청)
※ magachem.com은 WAF 봇 차단으로 직접 열람 실패 (headless·WebFetch 모두 차단).
   사용자가 말한 "기술 설명 영상"의 형식은 미확인 상태.

영상 파일(mp4) 대신 **SVG + CSS/JS 단계 애니메이션**으로 구현.
이유: 촬영·3D 렌더링 비용 없음 / 화질 무손실 / 문구·수치 수정 즉시 가능 /
용량 수 KB (영상은 수 MB) / 다크 톤 그래픽 언어와 일관.

- `#firestop` — 평상시 → 화재 발생 → 발포·팽창 → 차단 완료
- `#shutter` — 평상시 → 화재 감지 → 자동 폐쇄 → 구획 완성

구조: `.anim[data-step]` 안에 `.anim-stage`(SVG) + `.anim-steps`(4단계 버튼).
JS(`main.js`)가 4.2초마다 단계를 넘기고, `data-on="2,3"` 속성이 붙은 요소에
`.on` 클래스를 토글. 버튼 클릭 시 자동 재생 중단 후 해당 단계 고정.
IntersectionObserver로 화면 안에 있을 때만 재생, `prefers-reduced-motion`이면
자동 재생 없이 최종 단계 표시.

컬러: 기존 모노톤 + 파랑에 **화염 앰버 `#ff8a3c`** 추가 — 화염/열기류/탄화층에만 사용.

단계 수·문구를 바꾸려면 `index.html`의 `.anim-steps` 항목과
SVG 요소의 `data-on` 값만 맞추면 됨. 재생 간격은 `main.js`의 `STEP_MS`.

---

## 확정 대기 항목 (사용자 답변 필요)
- **사진 자료** — 참고 사이트는 흑백 실사진이 디자인의 핵심.
  현재 사진이 없어 SVG 기술 도면으로 대체. 제품/시공현장 사진 확보 시 완성도 크게 상승
  (교체는 위 표대로 한 줄 추가면 끝)
- `내화구조`·`설계소프트웨어`·`기타`의 담당 사업부 (현재 firestop으로 임시 배정)
- 회사연혁·조직도 실제 데이터
- 인정번호·특허번호 실제 값 (현재 "다수 보유"로만 표기)
- 영문(ENG) 페이지 필요 여부
- 커스텀 도메인 사용 여부 (사용 시 canonical/OG 주소 수정 필요)
