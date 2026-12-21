# Thinking Orbs 한국어 데모

AI나 에이전트 화면에 넣을 수 있는 점 애니메이션 9종을 보여 줍니다. 메인 데모에서는 상태, 크기, 속도, 재생 여부와 밝기 테마를 바꿀 수 있습니다. 간단 데모에서는 9종을 두 가지 크기로 나란히 비교합니다. 데모는 정적 사이트로 동작하며, AI API나 마이크를 사용하지 않습니다.

[원본 저장소](https://github.com/Jakubantalik/thinking-orbs) · [영문 README](README.en.md) · [MIT 라이선스](LICENSE)

## 실행 화면

| 메인 데모 · 어두운 테마 | 애니메이션 체험 · 밝은 테마 |
| --- | --- |
| ![Thinking Orbs 한국어 메인 데모, 해결 중 및 생각 중 애니메이션](docs/screenshots/main-ko.png) | ![한국어 체험 화면, 모양 변환 중과 1.50배 속도 선택](docs/screenshots/playground-ko.png) |

| 9종 비교 화면 | 모바일 체험 화면 |
| --- | --- |
| ![애니메이션 9종을 64px와 20px로 비교하는 화면](docs/screenshots/simple-ko.png) | ![375px 너비에서 한국어 버튼과 크기, 속도, 코드 복사 기능을 표시하는 화면](docs/screenshots/mobile-ko.png) |

## 로컬에서 실행

Node.js 22를 사용합니다.

```bash
npm ci
npm run dev
```

- 메인 데모: `http://127.0.0.1:5177/`
- 9종 비교 화면: `http://127.0.0.1:5177/simple.html`
- 개발 서버는 로컬 확인용입니다. 배포할 때는 개발 서버를 외부에 열지 말고 `dist-demo/`의 정적 파일만 올리세요.

### 빌드와 GitHub Pages

```bash
npm run typecheck
npm run build:demo
```

`dist-demo/`에 `index.html`, `simple.html`, 글꼴과 정적 파일, 라이선스가 생성됩니다. Vite의 `base: './'` 설정으로 `/저장소명/` 아래에서 두 페이지와 파일 경로를 그대로 사용할 수 있습니다. `file://`로 HTML을 직접 열지 말고 로컬 HTTP 서버나 GitHub Pages로 확인하세요.

이 저장소에서 배포할 때는 GitHub의 **Settings → Pages → Source**를 **GitHub Actions**로 선택하고 **Actions → Deploy demo to GitHub Pages → Run workflow**를 실행합니다. 워크플로는 수동 실행용이며, 원본의 커스텀 도메인 설정과 npm 자동 게시 워크플로는 포함하지 않습니다.

## React 프로젝트에서 사용

아래 명령은 원본 npm 패키지를 설치합니다. 한국어 데모가 새 npm 패키지를 발행하는 것은 아닙니다.

```bash
npm install thinking-orbs
```

```tsx
import { ThinkingOrb } from 'thinking-orbs';

export function StatusIndicator() {
  return (
    <ThinkingOrb
      state="searching"
      size={64}
      speed={1.5}
      aria-label="검색 중"
    />
  );
}
```

| 상태 값 | 화면 표시 | 움직임 |
| --- | --- | --- |
| `working` | 작업 중 | 점들이 기울어진 궤도를 따라 돕니다. |
| `searching` | 검색 중 | 스캔 선이 구체를 훑습니다. |
| `solving` | 해결 중 | 여러 띠가 흩어졌다가 다시 맞춰집니다. |
| `listening` | 듣는 중 | 파형이 고리를 따라 퍼집니다. |
| `connecting` | 연결 중 | 점들이 별자리처럼 이어집니다. |
| `weaving` | 엮는 중 | 세 가닥이 구체를 감싸며 엮입니다. |
| `composing` | 작성 중 | 여러 띠가 물결처럼 일렁입니다. |
| `breathing` | 숨 고르는 중 | 고리 모양이 천천히 변합니다. |
| `shaping` | 모양 변환 중 | 원, 삼각형, 사각형으로 윤곽이 바뀝니다. |

- `size`: `64`는 상태 표시용, `20`은 텍스트 옆에 쓰기 좋습니다. 단순 확대·축소가 아니라 크기별 점 개수와 기본 속도가 다릅니다.
- `speed`: 기본 속도에 곱할 값입니다. 기본값은 `1`이며, 데모에서는 `0.25`배부터 `3`배까지 바꿀 수 있습니다.
- `paused`: `true`면 애니메이션 루프를 멈추고 정지 프레임을 표시합니다.
- `theme`: `dark` 또는 `light`를 지정할 수 있습니다. 기본값 `auto`는 상위 요소의 `data-theme` 또는 `.dark`/`.light` 설정을 먼저 보고, 없으면 시스템 색상 설정을 따릅니다.
- `aria-label`: 라이브러리의 기본 상태 설명은 영어입니다. 한국어 인터페이스에서는 예시처럼 `aria-label`을 지정할 수 있습니다.

## 소스 구성

| 경로 | 내용 |
| --- | --- |
| `demo/App.tsx`, `demo/SimpleApp.tsx` | 인터랙티브 데모와 두 가지 크기의 비교 화면 |
| `demo/orb-ko.ts` | 상태별 한국어 이름과 설명. `working` 같은 API 값은 변경하지 않았습니다. |
| `src/ThinkingOrb.tsx` | React Canvas 컴포넌트. 움직임 줄이기 설정이 켜져 있으면 정지 프레임을 표시합니다. |
| `src/presets.ts`, `src/engine/` | 크기별 애니메이션 프리셋과 Canvas 2D 렌더링 코드 |
| `vite.config.demo.ts` | 두 페이지의 진입점, 상대 경로 빌드, 라이선스 복사 |

그리기는 브라우저의 Canvas 2D에서 이루어지며 WebGL이 필요하지 않습니다. 원래 라이브러리는 탭이 숨겨지거나 캔버스가 화면 밖에 있으면 그리기를 건너뛰고, 화면 픽셀 비율은 최대 2로 제한합니다. 데모에는 한국어 화면만 추가했으며, 라이브러리와 React Native 포트의 동작은 바꾸지 않았습니다.

## 출처와 라이선스

- 원작: Jakub Antalik, Alex Brinza. 코드와 문서는 [MIT](LICENSE)이며 원본 저작권 고지를 유지합니다.
- 데모 상단 이미지와 파비콘은 새로 만든 점 그래픽을 사용합니다. 원본 PNG와 SVG 브랜드 아이콘은 사이트 빌드에 포함하지 않습니다.
- [Noto Sans KR](https://fontsource.org/fonts/noto-sans-kr)은 SIL Open Font License 1.1에 따라 배포합니다. 브라우저는 외부 글꼴 서버에 연결하지 않고 데모와 함께 제공되는 글꼴 파일을 읽습니다.
