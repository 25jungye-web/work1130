# Design System Specification — Playful Neo-Brutalism Presentation (`DESIGN.md`)

> 본 문서는 레퍼런스 프레젠테이션 이미지(6종 슬라이드 세트)에서 추출한 **색상, 타이포그래피, 테두리·그림자 규칙, 컴포넌트 규격, 6가지 슬라이드 레이아웃 아키타입**을 정의한 디자인 시스템 가이드입니다.

---

## 1. Design Philosophy & Visual Tone

- **스타일 정체성**: **Playful Neo-Brutalism (소프트 네오브루탈리즘 / 팝-파스텔 프레젠테이션)**
- **핵심 미학**:
  - 따뜻한 크림색 캔버스(`#FFFBF5`) 위에 선명한 원색(Coral, Yellow, Mint, Electric Blue, Purple)과 파스텔 틴트(Tint) 면을 조화롭게 배치합니다.
  - 모든 카드·배지·차트 트랙에 **두꺼운 다크 아웃라인(`#1D1B31`)**과 **블러 없는 솔리드 오프셋 그림자(Hard Drop Shadow)**를 적용해 스티커·인포그래픽 같은 입체감과 높은 시인성을 제공합니다.
  - 각 슬라이드는 **대표 포인트 컬러 1종**을 상단 키커 배지(Pill)와 우측 하단 페이지 번호 배지에 짝지어 통일감을 부여합니다.

---

## 2. Color Tokens (Exact Palette)

### 2.1 Base & Neutral Tokens
| Token Name | Hex | RGB | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FFFBF5` | `255, 251, 245` | 기본 콘텐츠 슬라이드 배경 (Warm Cream) |
| `--bg-surface` | `#FFFFFF` | `255, 255, 255` | 메인 카드, 차트 컨테이너, 알약형 내부 배지 |
| `--ink-primary` | `#1D1B31` | `29, 27, 49` | 메인 제목, 다크 테두리(Stroke), 하드 그림자(Shadow) |
| `--ink-black` | `#000000` | `0, 0, 0` | 슬라이드 외곽 프레임 보더 |
| `--ink-secondary` | `#39374B` | `57, 55, 75` | 본문 기본 텍스트 |
| `--ink-muted` | `#72707E` | `114, 112, 126` | 부제목, 설명문, 푸터 캡션 |

### 2.2 Pop Accent & Pastel Tint Pairs (5 Core Colors + Pink)
각 액센트 컬러는 **원색(Vivid)**과 **파스텔 배경(Tint)**을 쌍으로 사용합니다.

| Color Role | Vivid Hex | Pastel Tint Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Coral Red** | `#FF6B6B` | `#FFECEC` | 키커 배지, KPI 카드 1, 1번 카드/단계, 장식 원 |
| **Sunny Yellow** | `#FFD93D` | `#FFF9DB` | 키커 배지, KPI 카드 2, 2번 카드/단계, 장식 원 |
| **Mint Teal** | `#4ECDC4` | `#E6F9F7` | 키커 배지, 2×2 카드, 진행률 바, 연락처 배지, 장식 원 |
| **Electric Blue** | `#3A86FF` | `#E8F2FF` | 엔딩 슬라이드 풀 배경, 3번 카드/단계, 4단계 헤더 |
| **Vibrant Purple** | `#9B5DE5` | `#F3EAFF` | 표지 우측 플로팅 카드, 4번 카드/단계, 진행률 바 |
| **Pink Pop** *(보조)* | `#FF75B5` | `#FFECEC` | 표지 장식용 중첩 원형 그래픽 보조 포인트 |

### 2.3 Top / Bottom Rainbow Accent Bar
- **표지(Slide 1)** 상단 가장자리 및 **엔딩(Slide 6)** 상·하단 가장자리에 5등분 컬러 세그먼트 바를 배치합니다.
- **배열 순서 (좌 → 우, 각 20% 폭)**: `#FF6B6B` → `#FFD93D` → `#4ECDC4` → `#3A86FF` → `#9B5DE5` (높이 `6px~8px` / `0.08in`).

---

## 3. Borders, Radius & Hard Shadows (Neo-Brutalism Signature)

블러(Blur)가 들어간 부드러운 그림자를 사용하지 않고, 선명한 다크 테두리와 솔리드 오프셋 그림자를 사용합니다.

| Element | Border | Border Radius | Offset Shadow |
| :--- | :--- | :--- | :--- |
| **메인 카드 / KPI / 차트 박스** | `2.5px~3px solid #1D1B31` | `16px~20px` | `4px 5px 0px #1D1B31` (Blur `0`) |
| **표지 / 엔딩 대형 카드** | `3px solid #1D1B31` | `20px~24px` | `6px 6px 0px #1D1B31` |
| **키커 / 스텝 / 페이지 배지 (Pill)** | `2px solid #1D1B31` | `999px` (완전한 캡슐형) | `2px 3px 0px #1D1B31` (또는 생략) |
| **진행률 바 트랙 (Progress Track)** | `2.5px solid #1D1B31` | `999px` | 없음 (`#FFFFFF` 트랙 배경) |
| **장식용 원형 도형 (Circles)** | `2.5px solid #1D1B31` | `50%` | 없음 (카드 뒤 레이어에 겹쳐 배치) |

> **PowerPoint(`.pptx`) 구현 팁**: PowerPoint에서는 도형을 복제해 우측 하단(`+0.05in ~ +0.07in`)에 `#1D1B31` 솔리드 채우기·테두리 없음으로 뒤로 보내기(`z-index - 1`) 하거나, `Shadow` 효과의 흐리게(`Blur`)를 `0pt`, 투명도 `0%`, 각도 `45°`, 거리 `4~6pt`, 색상 `#1D1B31`로 설정하면 동일한 네오브루탈리즘 효과를 구현할 수 있습니다.

---

## 4. Typography & Hierarchy

- **권장 폰트**: `Pretendard`, `Noto Sans KR`, `Gmarket Sans` (제목용 디스플레이), 또는 Windows/PowerPoint 범용 `맑은 고딕 (Malgun Gothic)`
- **텍스트 대비 규칙**:
  - 밝은 면(`#FFFFFF`, `#FFFBF5`, `#FFD93D`, 파스텔 틴트) 위 텍스트 → `#1D1B31` / `#39374B`
  - 진한 원색(`#FF6B6B`, `#9B5DE5`, `#3A86FF`, `#4ECDC4` 일부) 위 강조 텍스트 → `#FFFFFF` (단, `#FFD93D` 노란 배경 위에는 가독성을 위해 반드시 `#1D1B31` 사용)

| Role | Size (1280×720px / 16:9) | Weight | Color |
| :--- | :--- | :--- | :--- |
| **표지·엔딩 메인 타이틀** | `42px ~ 48px` (`32~36pt`) | ExtraBold (`800`) | `#1D1B31` |
| **콘텐츠 슬라이드 제목** | `30px ~ 34px` (`23~26pt`) | ExtraBold (`800`) | `#1D1B31` |
| **KPI 대형 수치 (`+185%`, `98.4점`)** | `44px ~ 52px` (`34~40pt`) | Black (`900`) | `#FFFFFF` (Coral) / `#1D1B31` (Yellow) |
| **카드 제목 (Card Header)** | `18px ~ 20px` (`14~16pt`) | Bold (`700`) | `#1D1B31` 또는 `#FFFFFF` |
| **본문 / 설명 (Body)** | `14px ~ 15.5px` (`11~12pt`) | Regular/Medium | `#39374B` / `#72707E` |
| **키커 / 스텝 / 페이지 배지** | `11px ~ 12.5px` (`9~10pt`) | Bold (`700`) | 대문자 영문(`STEP 1`, `POINT 01`) 권장 |

---

## 5. Core UI Components

1. **슬라이드 헤더 (Standard Slide Header)**
   - 좌측 상단: 컬러 알약형 키커 배지(`2px solid #1D1B31`, 배경은 슬라이드 테마 컬러 1종)
   - 바로 아래: 굵은 슬라이드 제목 (`#1D1B31`)
2. **슬라이드 푸터 (Standard Slide Footer)**
   - 좌측 하단: 아주 얇고 간결한 발표 제목/날짜 캡션 (`#72707E`, `11px`)
   - 우측 하단: 상단 키커 배지와 **동일 컬러**의 미니 알약형 페이지 번호 배지(`02`~`05`, `2px solid #1D1B31`)
3. **인포그래픽 바 차트 (Capsule Progress Bars)**
   - 라운드 캡슐형 흰색 트랙(`border: 2.5px solid #1D1B31`) 내부에 좌측부터 채워지는 컬러 바 + 바 끝부분 내부에 흰색 또는 진한 수치 라벨(`68%`, `85%`, `92%`, `96%`) 배치.
4. **장식용 기하학 원형 레이어 (Layered Pop Circles)**
   - 표지 우측 카드 뒤 또는 엔딩 중앙 카드 모서리 뒤쪽에 `#FFD93D`, `#4ECDC4`, `#FF6B6B`, `#FF75B5` 원형(`2.5px solid #1D1B31`)을 부분 겹침으로 배치해 생동감을 줍니다.

---

## 6. Six Slide Layout Archetypes (레퍼런스 6종 구성)

| Slide # | Archetype | Layout Structure | Color Theme |
| :---: | :--- | :--- | :--- |
| **1** | **Cover (표지)** | 상단 5색 레인보우 바 + 좌측 대형 화이트 타이틀 카드(60%) + 우측 플로팅 퍼플 카드(35%) & 배후 팝 원형 장식 3개 + 하단 메타 알약 버튼 2개 | Coral + Purple + 5색 장식 |
| **2** | **Agenda / 2×2 Grid** | 좌상단 옐로우 키커 + 2×2 파스텔 틴트 카드 그리드(카드별 `01~04` 비비드 미니 배지) | 4색 파스텔 (`#FFECEC`, `#E6F9F7`, `#E8F2FF`, `#F3EAFF`) |
| **3** | **3-Column Feature Cards** | 좌상단 민트 키커 + 3열 화이트 외곽 카드. 각 카드 내부 상단은 원색 컬러 블록(`#FF6B6B`, `#FFD93D`, `#3A86FF` + 화이트 `POINT` 배지), 하단은 파스텔 틴트 본문 영역 | Coral / Yellow / Blue |
| **4** | **KPI & Chart Dashboard** | 좌상단 핑크/코랄 키커 + 좌측 2단 스태킹 KPI 카드(코랄 `+185%`, 옐로우 `98.4점`) + 우측 65% 화이트 차트 카드(4분기 캡슐 진행률 바) | Coral + Yellow + Mint + Purple |
| **5** | **4-Step Roadmap** | 좌상단 퍼플 키커 + 4열 타임라인. 각 열 상단에 분리된 원색 단계 알약 헤더(4색) + 아래 대형 파스텔 틴트 카드(`STEP 1~4` 화이트 배지 포함) | 4색 순차 컬러 |
| **6** | **Closing / Thank You** | 풀 블리드 `#3A86FF` 블루 배경 + 상·하단 5색 레인보우 바 + 4개 모서리 장식 원형 + 중앙 대형 화이트 카드(옐로우 `THANK YOU` 배지 + 감사 메시지 + 민트 연락처 캡슐 바) | Electric Blue 배경 + Pop 장식 |

---

## 7. Ready-to-Use CSS Tokens Snippet

```css
:root {
  /* Neutrals */
  --bg-canvas: #FFFBF5;
  --bg-surface: #FFFFFF;
  --ink-primary: #1D1B31;
  --ink-secondary: #39374B;
  --ink-muted: #72707E;

  /* Pop Accents & Tints */
  --coral: #FF6B6B;       --coral-tint: #FFECEC;
  --yellow: #FFD93D;      --yellow-tint: #FFF9DB;
  --mint: #4ECDC4;        --mint-tint: #E6F9F7;
  --blue: #3A86FF;        --blue-tint: #E8F2FF;
  --purple: #9B5DE5;      --purple-tint: #F3EAFF;
  --pink: #FF75B5;

  /* Neo-Brutalism Borders & Shadows */
  --border-thick: 2.5px solid #1D1B31;
  --border-pill: 2px solid #1D1B31;
  --shadow-card: 4px 5px 0px #1D1B31;
  --shadow-hero: 6px 6px 0px #1D1B31;
  --radius-card: 18px;
  --radius-pill: 999px;
}
```

---

## 8. Do's & Don'ts
- **Do**: 슬라이드당 한 가지 핵심 컬러 테마를 유지하고, 배경(`#FFFBF5`)과 카드(`#FFFFFF`/파스텔 틴트) 사이의 여백을 충분히 남겨 두꺼운 테두리가 답답해 보이지 않게 합니다.
- **Do**: 옐로우(`#FFD93D`) 배경의 배지·KPI 카드 위에는 항상 진한 네이비 잉크(`#1D1B31`) 텍스트를 사용해 명도 대비를 확보합니다.
- **Don't**: 블러 처리된 드롭 섀도우(`box-shadow: 0 4px 12px rgba(...)`)나 그라데이션을 섞지 마세요. 순수 플랫 컬러와 각진 오프셋 그림자가 이 디자인 시스템의 핵심입니다.
- **Don't**: 한 카드 안에 원색과 또 다른 원색을 겹쳐 넣지 마세요. 원색 헤더 아래에는 반드시 같은 계열의 파스텔 틴트 또는 흰색 배경을 배치합니다.
