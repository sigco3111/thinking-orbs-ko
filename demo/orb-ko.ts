import type { OrbState } from '../src';

export const ORB_STATES = {
  working: { label: '작업 중', description: '점들이 기울어진 궤도를 따라 돌아요.' },
  searching: { label: '검색 중', description: '스캔 선이 점으로 된 구체를 훑어요.' },
  solving: { label: '해결 중', description: '점으로 된 띠가 흐트러졌다가 다시 맞춰져요.' },
  listening: { label: '듣는 중', description: '파형이 여러 고리를 따라 퍼져요.' },
  connecting: { label: '연결 중', description: '별자리처럼 점들이 서로 이어져요.' },
  weaving: { label: '엮는 중', description: '세 가닥이 구체를 감으며 서로 엮여요.' },
  composing: { label: '작성 중', description: '여러 띠가 물결처럼 일렁여요.' },
  breathing: { label: '숨 고르는 중', description: '고리의 형태가 천천히 바뀌어요.' },
  shaping: { label: '모양 변환 중', description: '점의 윤곽이 원, 삼각형, 사각형으로 바뀌어요.' },
} satisfies Record<OrbState, { label: string; description: string }>;

export const ORB_STATE_IDS = Object.keys(ORB_STATES) as OrbState[];
