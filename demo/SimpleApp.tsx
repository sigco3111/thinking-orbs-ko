import { useEffect, useState } from 'react';
import { ThinkingOrb } from 'thinking-orbs';
import { ORB_STATES, ORB_STATE_IDS } from './orb-ko';

export function App() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  return (
    <main className="page">
      <header>
        <div>
          <a className="back" href="./">← 체험 화면으로</a>
          <h1>Thinking Orbs</h1>
          <p className="sub">애니메이션 9종을 두 가지 크기로 비교해 보세요.</p>
        </div>
        <button className="theme-btn" type="button" onClick={() => setDark((d) => !d)}>
          {dark ? '밝게 보기' : '어둡게 보기'}
        </button>
      </header>

      <section className="grid" aria-label="애니메이션 9종">
        {ORB_STATE_IDS.map((state) => (
          <article key={state} className="card">
            <div className="pair" aria-hidden="true">
              <ThinkingOrb state={state} size={64} />
              <ThinkingOrb state={state} size={20} />
            </div>
            <div className="text">
              <h2 className="title">{ORB_STATES[state].label}</h2>
              <p className="sub">{ORB_STATES[state].description}</p>
            </div>
          </article>
        ))}
      </section>

      <footer className="faint">
        <p>64px / 20px · 테마 자동 반영 · 시스템에서 모션 줄이기를 켜면 정지 화면으로 표시해요.</p>
        <p><a href="./LICENSE.txt">MIT 라이선스</a> · <a href="./OFL-Noto-Sans-KR.txt">글꼴 라이선스</a></p>
      </footer>
    </main>
  );
}
