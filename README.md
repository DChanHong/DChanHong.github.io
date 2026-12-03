# 성찬홍의 개발 기록

성찬홍의 개인 기술 블로그입니다. 홈에서는 네 분야의 역량 보드와 최근 공부 기록을 볼 수 있습니다. KBO Mate 개발기를 포함한 이전 기록은 /archive/에서 탐색합니다. Eleventy로 정적 HTML을 생성하며 DB를 사용하지 않습니다.

## 로컬 실행

Node.js 20 이상에서 실행합니다.

```sh
npm ci
npm run dev
```

http://localhost:8088 에서 확인합니다. 개발 모드에서는 `draft: true` 글도 미리 볼 수 있습니다.

## 글 작성

`src/posts/글주소.md`에 Markdown 파일을 추가합니다.

```yaml
---
title: "글 제목"
description: "글을 소개하는 한두 문장"
date: 2026-11-24
category: "설계 노트"
track: agent
keywords: ["AI Agent"]
draft: true
---
```

보드에 표시할 글에는 `track`을 지정합니다. 가능한 값은 `agent`, `backend`, `operations`, `certifications`입니다. 각 카드의 분야명과 설명은 `src/_data/tracks.json`에서 수정합니다. 홈 하단에는 최근 글 세 편이 보입니다. 원문 ID가 있는 이전 글도 분야를 지정하면 현재 기록으로 표시됩니다. `archived: true`는 분야 설정보다 우선합니다.

본문은 위 정보 아래에 작성합니다. `category`는 주제 필터에 사용합니다. `thumbnail`은 선택 사항이며 작은 목록용 이미지가 있다면 `preview`에 지정합니다. 글 주소는 `/posts/파일명/`입니다. 공개할 때만 `draft: false`로 변경하세요. 원문 이전 시 작성일을 보존하고, 필요하면 `updated`와 `originalUrl`을 추가합니다. 이미지는 `src/assets/images/`에 넣고 `/assets/images/파일명.png`로 참조합니다.

## 확인·빌드

```sh
npm run check
```

`_site/`에 공개 파일을 생성합니다. 작성안은 페이지·글 목록·사이트맵에서 제외합니다. `_site`는 매 빌드 전에 지워 오래된 작성안이 남지 않도록 합니다.

## 글 이전 기록

2026-12-01 포트폴리오의 공개 글 주소 103개를 원문 101편에 연결했습니다. 두 글은 각각 기존 주소가 두 개입니다. 원문 Markdown의 작성일·수정일, 태그, 원문 주소를 보관했습니다.

- `docs/migrations/writing.json`에 글별 이전 주소, 원문·변환 본문 해시, 이미지 주소와 해시가 있습니다.
- `docs/migrations/velog-selection/`에 전체 이전 뒤 보완·통합할 글의 검토 기록이 있습니다.
- 「OSI 7계층」은 원문에 임시 blob 주소만 남은 업로드 표시 1개를 제외했습니다.
- 「LLM Training & Fine tuning」은 표 안에서 보이지 않던 원문 이미지를 표 아래로 옮겼습니다.

## 주요 파일

- `src/index.njk`: 메인 화면
- `src/_includes/base.njk`: 공통 레이아웃
- `src/_includes/post.njk`: 글 상세
- `src/assets/style.css`: 디자인
- `src/_data/site.json`: 사이트 정보와 기본 주소

## GitHub Pages 배포

저장소 Settings → Pages의 Source는 **GitHub Actions**를 사용합니다.
`.github/workflows/deploy.yml`이 Node.js 22에서 `npm ci`, `npm run check`를 실행하고 검증한 `_site/`만 배포합니다. `draft: true` 글은 공개 사이트에서 제외되지만, 소스 저장소는 Public이므로 커밋한 Markdown 원문은 GitHub에서 열람할 수 있습니다. 비공개 메모·개인정보는 이 저장소에 커밋하지 마세요.

배포 상태는 저장소 Actions에서 확인하고, 수동 재배포는 해당 워크플로의 Run workflow를 사용합니다. 커스텀 도메인은 아직 설정하지 않았습니다.
