# 내 HTML 뷰어 (HTML Viewer PWA)

내 iPhone·PC에서 **오프라인 단일 HTML 문서**를 이 기기에만 저장해 두고 여는 개인 뷰어 PWA입니다.
파일은 **서버로 전송되지 않고**(전송 0) 이 기기의 IndexedDB에만 저장됩니다. HTML 안의 JavaScript·`localStorage`·핀치 줌이 그대로 동작합니다.

## 파일 구성 (배포 대상 = 빈 앱 껍데기만)

| 파일 | 설명 |
|---|---|
| `index.html` | 서재 UI + 저장소(IndexedDB) + 뷰어 (전부 인라인, 외부 요청 0) |
| `manifest.json` | PWA 매니페스트 (`display: standalone`, 이름 `내 HTML 뷰어`) |
| `sw.js` | 오프라인용 서비스 워커 (앱 껍데기 캐시) |
| `icon-180.png`, `icon-512.png` | 홈 화면 아이콘 |
| `.nojekyll` | GitHub Pages(Jekyll) 비활성화 |
| `README.md` | 이 안내문 |

> ⚠️ `preview_*.png`(검증용 스크린샷)는 **배포 저장소에 올리지 마세요**. `.gitignore`에 들어 있습니다.
> 개인·업무 HTML 문서(코난 도감, 업무 대시보드 등)는 절대 이 폴더나 GitHub에 넣으면 안 됩니다 — 문서는 앱에서 **직접 추가**만 하세요.

## 1. GitHub Pages에 올리기 (한 번만)

1. GitHub에서 새 저장소 `j-html-viewer`를 **Public**, 초기화(README 등) 체크 없이 만듭니다. → `https://github.com/new`
2. 이 폴더의 배포 파일만 올립니다 (`index.html`, `manifest.json`, `sw.js`, `icon-180.png`, `icon-512.png`, `.nojekyll`).
   ```bash
   git init && git add index.html manifest.json sw.js icon-180.png icon-512.png .nojekyll README.md .gitignore
   git commit -m "내 HTML 뷰어 PWA"
   git branch -M main
   git remote add origin https://github.com/Ugi-po/j-html-viewer.git
   git push -u origin main
   ```
3. 저장소 **Settings → Pages** → *Build and deployment*에서 Source **Deploy from a branch**, Branch **main / (root)** → **Save**.
4. 잠시 뒤 `https://ugi-po.github.io/j-html-viewer/` 가 열립니다.

## 2. iPhone 홈 화면에 추가

1. iPhone **Safari**에서 `https://ugi-po.github.io/j-html-viewer/` 를 엽니다.
2. **공유(⬆️) → 홈 화면에 추가 → 추가**.
3. 홈 화면의 **HTML 뷰어** 아이콘으로 실행하면 독립 앱(standalone)처럼 열립니다.

## 3. 사용법

- **`+ 파일 추가`**: `.html` / `.htm` 파일을 여러 개 한 번에 선택 (PC에서는 드래그&드롭도 가능).
  `<title>`을 자동으로 읽어 제목으로 저장합니다. 같은 파일명이 이미 있으면 **새 버전으로 교체**(폴더·즐겨찾기·버전·메모 유지) / **별도 항목으로 추가** 중 선택합니다.
- **폴더**: 기본 `취미` · `업무` · `기타`가 있고, `＋ 폴더`에서 추가·이름 변경·삭제할 수 있습니다.
  칩(전체 / 즐겨찾기 / 미분류 / 폴더)으로 필터, 검색으로 제목·파일명·메모 검색, 정렬은 최근 본 순 / 최근 수정·추가순 / 이름순 / 용량 큰 순.
- **문서 카드**: 열기, ★ 즐겨찾기, ✎ 이름·버전·폴더·메모 수정(용량·추가일·수정일·마지막 열람일 표시), ⬇ 원본 다운로드, 🗑 삭제(카드 안 확인).
- **선택 모드**: 여러 문서를 골라 **폴더 이동** / **삭제**를 한 번에.
- **전체 삭제**: 서재 카드의 `전체 삭제` → 두 번 확인 후 삭제(폴더는 유지).
- **뷰어**: 문서를 열면 전체 화면 iframe으로 실행됩니다. 떠 있는 **`← 서재`** 약알약(pill)을 가장자리로 끌어 옮길 수 있고 위치가 기억됩니다. 옆의 **`↻`**는 새로고침(문서의 `localStorage` 저장값은 유지).
- **보기 방식**: 카드 그리드 ↔ 컴팩트 목록 전환, 다크 모드는 기기 설정을 따릅니다.

## 주의

- 저장한 문서는 **이 브라우저(이 기기)에만** 있습니다. 브라우저 데이터를 지우거나 사이트 데이터를 삭제하면 함께 사라지니 원본 파일은 따로 보관해 두세요.
- 기기 간 이동은 원본 HTML 파일을 각 기기에서 다시 `+ 파일 추가` 하면 됩니다.
- 뷰어 안 문서의 `localStorage` 값(예: 코난 체크리스트 체크·메모)은 이 뷰어 사이트의 출처(origin)에 저장되며, 다른 문서를 열어도 유지됩니다.
